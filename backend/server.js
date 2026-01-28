import express from 'express'
import multer from 'multer'
import dotenv from 'dotenv'
import fetch from 'node-fetch'
import FormData from 'form-data'

dotenv.config()

const app = express()
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } })

function validateImage(file) {
  if (!file) return { ok: false, code: 400, msg: 'No file provided' }
  if (!file.mimetype.startsWith('image/')) return { ok: false, code: 400, msg: 'Invalid file type' }
  return { ok: true }
}

async function listGeminiModel(apiKey) {
  const url = 'https://generativelanguage.googleapis.com/v1/models'
  const res = await fetch(url, { headers: { 'X-goog-api-key': apiKey } })
  const raw = await res.text()
  if (!res.ok) throw new Error(`Gemini ListModels ${res.status} ${raw}`)
  const data = JSON.parse(raw)
  const names = (data.models || [])
    .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
    .map((m) => (m.name || '').replace('models/', ''))
  if (!names.length) throw new Error('No Gemini models available')
  return names[0]
}

async function geminiVisionPlantName(apiKey, model, file) {
  const endpoint = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent`
  const b64 = file.buffer.toString('base64')
  const prompt = 'Return ONLY JSON: {"plant_name":"string"}'
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-goog-api-key': apiKey },
    body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }, { inline_data: { mime_type: file.mimetype, data: b64 } }] }] })
  })
  const raw = await res.text()
  if (!res.ok) return null
  try {
    const data = JSON.parse(raw)
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
    const match = text.match(/\{[\s\S]*\}/)
    if (!match) return null
    const obj = JSON.parse(match[0])
    const name = typeof obj.plant_name === 'string' ? obj.plant_name.trim() : ''
    return name || null
  } catch {
    return null
  }
}

async function plantIdFallback(apiKey, file) {
  const fd = new FormData()
  fd.append('images', new Blob([file.buffer], { type: file.mimetype }), file.originalname)
  fd.append('api_key', apiKey)
  const res = await fetch('https://api.plant.id/v2/identify', { method: 'POST', body: fd })
  const raw = await res.text()
  if (!res.ok) return null
  try {
    const data = JSON.parse(raw)
    const s = data.suggestions?.[0]
    if (!s) return null
    const scientific = s.plant_details?.scientific_name || s.plant_name || ''
    const common = Array.isArray(s.plant_details?.common_names) ? s.plant_details.common_names : []
    const origin = s.plant_details?.distributions?.[0] || ''
    const confidence = typeof s.probability === 'number' ? Math.round(s.probability * 100) : undefined
    return { scientific, common, origin, confidence }
  } catch {
    return null
  }
}

async function geminiTextDetails(apiKey, model, name, confidence) {
  const endpoint = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent`
  const prompt = `Return ONLY JSON with keys: recognition_confidence, taxonomy {kingdom, division, class, order, family, genus}, medicinal_properties[{property,description}], diseases_and_therapeutic_applications[{disease,description}], active_phytochemical_compounds[], geographical_distribution[], location{primary_native_habitat, cultivation_regions, typical_habitat}. Use medical terms. Descriptions 1-3 words. Use "unknown" if not certain. recognition_confidence is ${confidence || 'unknown'}%. Plant: ${name}.`
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-goog-api-key': apiKey },
    body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] })
  })
  const raw = await res.text()
  if (!res.ok) throw new Error(`Gemini text ${res.status} ${raw}`)
  const data = JSON.parse(raw)
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
  const match = text.match(/\{[\s\S]*\}/)
  if (!match) throw new Error('Invalid JSON from Gemini')
  const obj = JSON.parse(match[0])
  return obj
}

function formatResponse(name, details) {
  return {
    scientificName: name || 'unknown',
    commonName: name || 'unknown',
    confidence: typeof details?.recognition_confidence === 'string' ? parseFloat(details.recognition_confidence) : undefined,
    details: {
      taxonomy: {
        family: details?.taxonomy?.family || 'unknown',
        genus: details?.taxonomy?.genus || 'unknown',
        species: 'unknown'
      },
      medicinalProperties: Array.isArray(details?.medicinal_properties) ? details.medicinal_properties.map((x) => x.property || 'unknown') : [],
      diseasesTreated: Array.isArray(details?.diseases_and_therapeutic_applications) ? details.diseases_and_therapeutic_applications.map((x) => x.disease || 'unknown') : [],
      phytochemicalCompounds: Array.isArray(details?.active_phytochemical_compounds) ? details.active_phytochemical_compounds : [],
      geographicalDistribution: Array.isArray(details?.geographical_distribution) ? details.geographical_distribution : []
    }
  }
}

async function identifyHandler(req, res) {
  try {
    const file = req.file
    const nameInBody = typeof req.body?.name === 'string' ? req.body.name.trim() : ''
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY || ''
    const PLANT_ID_API_KEY = process.env.PLANT_ID_API_KEY || ''
    let model = null
    try { if (GEMINI_API_KEY) model = await listGeminiModel(GEMINI_API_KEY) } catch {}
    let plantName = null
    if (nameInBody && !file) {
      plantName = nameInBody
    } else {
      const v = validateImage(file)
      if (!v.ok) return res.status(v.code).json({ error: v.msg })
      if (GEMINI_API_KEY && model) {
      plantName = await geminiVisionPlantName(GEMINI_API_KEY, model, file)
      }
      let confidence = null
      if (!plantName && PLANT_ID_API_KEY) {
        const p = await plantIdFallback(PLANT_ID_API_KEY, file)
        plantName = p?.scientific || null
        confidence = p?.confidence || null
        if (!confidence) confidence = 80
      }
      if (!plantName) return res.status(502).json({ error: 'Identification failed' })
      if (!req.confidence) req.confidence = confidence
    }
    const effConfidence = nameInBody && !file ? 100 : (req.confidence || 80)
    if (!GEMINI_API_KEY || !model) return res.status(200).json(formatResponse(plantName, { recognition_confidence: `${effConfidence}` }))
    const details = await geminiTextDetails(GEMINI_API_KEY, model, plantName, effConfidence)
    return res.json(formatResponse(plantName, details))
  } catch (e) {
    return res.status(500).json({ error: String(e) })
  }
}

app.post('/api/identify-plant', upload.single('image'), identifyHandler)
app.post('/api/identify', upload.single('image'), identifyHandler)

const port = process.env.PORT ? Number(process.env.PORT) : 4000
app.listen(port, () => {})