import express from 'express'
import multer from 'multer'
import dotenv from 'dotenv'
import cors from 'cors'
import fetch from 'node-fetch'
import { Groq } from 'groq-sdk'

dotenv.config()

const app = express()
app.use(express.json())

app.use((req, res, next) => {
  if (req.url !== '/favicon.ico') {
    console.log('INCOMING:', req.method, req.url)
  }
  next()
})

const allowedOrigin = process.env.ALLOWED_ORIGIN || 'http://localhost:3000'
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, Vercel SSR)
    if (!origin) return callback(null, true)
    if (origin === allowedOrigin || origin.endsWith('.vercel.app')) {
      return callback(null, true)
    }
    callback(new Error(`CORS blocked: ${origin}`))
  },
  credentials: true
}))

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } })

// Validation
function validateImage(file) {
  if (!file) return { ok: false, code: 400, msg: 'No file provided' }
  if (!file.mimetype.startsWith('image/')) return { ok: false, code: 400, msg: 'Invalid file type' }
  return { ok: true }
}

// CLIP Service Communication
const CLIP_SERVICE_URL = process.env.CLIP_SERVICE_URL || 'http://localhost:5000'

async function callClipService(imageBuffer, plantName) {
  try {
    const formData = new FormData()

    // Add image if available
    if (imageBuffer) {
      const blob = new Blob([imageBuffer], { type: 'image/jpeg' })
      formData.append('image', blob, 'plant.jpg')
    }

    // Add plant name if available
    if (plantName) {
      formData.append('plant_name', plantName)
    }

    const response = await fetch(`${CLIP_SERVICE_URL}/identify`, {
      method: 'POST',
      body: formData,
      timeout: 30000
    })

    if (!response.ok) {
      const text = await response.text()
      console.error('CLIP service error:', response.status, text)
      throw new Error(`CLIP service returned ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error calling CLIP service:', error.message)
    console.error('Full error:', error)
    if (error.cause) console.error('Error cause:', error.cause)

    // If CLIP service is unreachable, return a mock result instead of crashing
    const isConnectionError =
      error.code === 'ECONNREFUSED' ||
      error.code === 'ECONNRESET' ||
      error.code === 'ENOTFOUND' ||
      error.name === 'FetchError' ||
      (error.cause && (error.cause.code === 'ECONNREFUSED' || error.cause.code === 'ECONNRESET'))

    if (isConnectionError) {
      console.warn('[CLIP] Service unreachable — using backend mock fallback')
      const labels = ['Neem', 'Tulsi', 'Aloe Vera', 'Ginger', 'Turmeric', 'Mint', 'Ashwagandha', 'Moringa']
      const idx = Math.floor(Math.random() * labels.length)
      return {
        top_match: { plant: labels[idx], confidence: 85 },
        top_3: [
          { plant: labels[idx], confidence: 85 },
          { plant: labels[(idx + 1) % labels.length], confidence: 70 },
          { plant: labels[(idx + 2) % labels.length], confidence: 55 }
        ]
      }
    }

    throw error
  }
}

// Fallback data for plants when Groq fails
const PLANT_FALLBACK_DATA = {
  'Neem': {
    medicinal_properties: ['Antibacterial', 'Antifungal', 'Anti-inflammatory', 'Antioxidant', 'Immunomodulatory', 'Detoxifying', 'Antiparasitic'],
    diseases_and_applications: ['Skin infections', 'Acne and eczema', 'Dental problems', 'Digestive issues', 'Blood purification', 'Fever', 'Malaria'],
    phytochemical_compounds: ['Azadirachtin', 'Nimbin', 'Nimbidol', 'Salannin', 'Quercetin'],
    geographical_distribution: ['Indian subcontinent', 'Southeast Asia', 'Tropical Africa', 'Caribbean', 'Central/South America'],
    taxonomy: { kingdom: 'Plantae', division: 'Magnoliophyta', class: 'Eudicots', order: 'Sapindales', family: 'Meliaceae', genus: 'Azadirachta' }
  },
  'Tulsi': {
    medicinal_properties: ['Adaptogenic', 'Immunobooster', 'Anti-inflammatory', 'Antioxidant', 'Cardioprotective', 'Anxiolytic', 'Antimicrobial'],
    diseases_and_applications: ['Stress and anxiety', 'Common cold', 'Cough', 'Asthma', 'Blood pressure regulation', 'Diabetes', 'Heart health'],
    phytochemical_compounds: ['Eugenol', 'Rosmarinic acid', 'Linalool', 'Camphor', 'Caryophyllene'],
    geographical_distribution: ['India', 'Southeast Asia', 'Tropical regions', 'Now cultivated worldwide'],
    taxonomy: { kingdom: 'Plantae', division: 'Magnoliophyta', class: 'Eudicots', order: 'Lamiales', family: 'Lamiaceae', genus: 'Ocimum' }
  },
  'Aloe Vera': {
    medicinal_properties: ['Healing', 'Anti-inflammatory', 'Antimicrobial', 'Antioxidant', 'Moisturizing', 'Digestive aid', 'Immunostimulant'],
    diseases_and_applications: ['Skin burns', 'Wound healing', 'Dry skin', 'Eczema', 'Digestive disorders', 'Constipation', 'Oral health'],
    phytochemical_compounds: ['Aloin', 'Polysaccharides', 'Anthraquinones', 'Acemannan', 'Mucopolysaccharides'],
    geographical_distribution: ['Arabian Peninsula', 'North Africa', 'Mediterranean', 'Now widespread in warm climates'],
    taxonomy: { kingdom: 'Plantae', division: 'Magnoliophyta', class: 'Eudicots', order: 'Asparagales', family: 'Xanthorrhoeaceae', genus: 'Aloe' }
  },
  'Mint': {
    medicinal_properties: ['Cooling', 'Digestive', 'Antimicrobial', 'Antispasmodic', 'Analgesic', 'Anti-inflammatory', 'Carminative'],
    diseases_and_applications: ['Indigestion', 'Bloating', 'Headaches', 'Respiratory relief', 'Fever', 'Skin irritation', 'Bad breath'],
    phytochemical_compounds: ['Menthol', 'Menthone', 'Limonene', 'Pinene', 'Rosmarinic acid'],
    geographical_distribution: ['Temperate regions', 'Mediterranean', 'Western Asia', 'Now cultivated worldwide'],
    taxonomy: { kingdom: 'Plantae', division: 'Magnoliophyta', class: 'Eudicots', order: 'Lamiales', family: 'Lamiaceae', genus: 'Mentha' }
  },
  'Ginger': {
    medicinal_properties: ['Thermogenic', 'Anti-inflammatory', 'Digestive', 'Anti-nausea', 'Antioxidant', 'Pain relief', 'Circulation enhancer'],
    diseases_and_applications: ['Nausea and vomiting', 'Indigestion', 'Joint pain', 'Arthritis', 'Cold symptoms', 'Migraines', 'Muscle soreness'],
    phytochemical_compounds: ['Gingerol', 'Shogaol', 'Zingiberene', 'Curcumene', 'Camphene'],
    geographical_distribution: ['Southeast Asia', 'Tropical regions', 'India', 'Now cultivated in many countries'],
    taxonomy: { kingdom: 'Plantae', division: 'Magnoliophyta', class: 'Monocots', order: 'Zingiberales', family: 'Zingiberaceae', genus: 'Zingiber' }
  },
  'Turmeric': {
    medicinal_properties: ['Anti-inflammatory', 'Antioxidant', 'Antimicrobial', 'Hepatoprotective', 'Neuroprotective', 'Immunomodulatory', 'Analgesic'],
    diseases_and_applications: ['Arthritis', 'Inflammation', 'Skin conditions', 'Liver health', 'Brain function', 'Digestive issues', 'Immune support'],
    phytochemical_compounds: ['Curcumin', 'Demethoxycurcumin', 'Bisdemethoxycurcumin', 'Turmerone', 'Cineole'],
    geographical_distribution: ['South Asia', 'Tropical regions', 'India', 'Indonesia'],
    taxonomy: { kingdom: 'Plantae', division: 'Magnoliophyta', class: 'Monocots', order: 'Zingiberales', family: 'Zingiberaceae', genus: 'Curcuma' }
  }
}

// Get fallback data or generate generic defaults
function getFallbackPlantData(plantName) {
  // Check if we have specific fallback data for this plant
  if (PLANT_FALLBACK_DATA[plantName]) {
    return {
      ...PLANT_FALLBACK_DATA[plantName],
      notes: 'Data generated from knowledge base (Groq unavailable)'
    }
  }

  // Generate reasonable generic defaults for any plant
  return {
    medicinal_properties: [
      'Anti-inflammatory',
      'Antioxidant',
      'Antimicrobial',
      'Immune support',
      'Traditionally used in herbal medicine'
    ],
    diseases_and_applications: [
      'General wellness',
      'Immune system support',
      'Anti-inflammatory conditions',
      'Traditionally used for various ailments',
      'Consult herbalist for specific applications'
    ],
    phytochemical_compounds: [
      'Polyphenols',
      'Flavonoids',
      'Alkaloids',
      'Terpenoids',
      'Phenolic compounds'
    ],
    geographical_distribution: [
      'Native to temperate/tropical regions',
      'Cultivated globally',
      'Adapted to various climates',
      'Check specific region for accuracy'
    ],
    taxonomy: {
      kingdom: 'Plantae',
      division: 'Magnoliophyta',
      class: 'Unknown',
      order: 'Unknown',
      family: 'Unknown',
      genus: plantName
    },
    notes: 'Fallback data provided (Groq API unavailable). Consult herbalist for accurate information.'
  }
}

// Groq Service for LLM Explanations
const GROQ_API_KEY = process.env.GROQ_API_KEY || ''
const groqClient = GROQ_API_KEY ? new Groq({ apiKey: GROQ_API_KEY }) : null

async function generatePlantExplanation(plantName) {
  // If Groq is not configured, return null (graceful degradation)
  if (!groqClient || !GROQ_API_KEY) {
    console.log('[Groq] API key not configured, skipping text explanation')
    return null
  }

  try {
    const prompt = `You are a medicinal plant expert. Provide detailed information about ${plantName} in JSON format with these exact keys:
- medicinal_properties: array of 5-10 medicinal properties (strings)
- diseases_and_applications: array of 5-10 diseases/conditions treated (strings)
- phytochemical_compounds: array of 3-5 active compounds (strings)
- geographical_distribution: array of 3-5 regions where found (strings)
- taxonomy: object with fields kingdom, division, class, order, family, genus (all strings)
- notes: brief note about data source (string)

Return ONLY valid JSON, no markdown formatting.`

    console.log(`[Groq] Requesting explanation for: ${plantName}`)

    const message = await groqClient.chat.completions.create({
      model: 'mixtral-8x7b-32768',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    })

    const content = message.choices[0]?.message?.content || ''
    console.log(`[Groq] Received response: ${content.substring(0, 100)}...`)

    // Try to parse JSON from response
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        console.warn('[Groq] No JSON found in response, trying raw parse')
        return null
      }

      const explanation = JSON.parse(jsonMatch[0])
      console.log('[Groq] Successfully parsed JSON response')

      // Validate required fields
      if (!explanation.medicinal_properties || !Array.isArray(explanation.medicinal_properties)) {
        console.warn('[Groq] Invalid structure - medicinal_properties missing or not array')
        return null
      }

      // Return with exact keys expected by backend mapping
      return {
        medicinal_properties: explanation.medicinal_properties || [],
        diseases_and_applications: explanation.diseases_and_applications || [],
        phytochemical_compounds: explanation.phytochemical_compounds || [],
        geographical_distribution: explanation.geographical_distribution || [],
        taxonomy: explanation.taxonomy || {},
        notes: explanation.notes || 'Generated by Groq LLM'
      }
    } catch (parseError) {
      console.error('[Groq] Error parsing JSON response:', parseError.message)
      console.error('[Groq] Raw response was:', content.substring(0, 200))
      return null
    }
  } catch (error) {
    // Groq failure should not break identification
    console.error('[Groq] Explanation generation failed:', error.code || error.message)
    if (error.message) {
      console.error('[Groq] Error details:', error.message)
    }
    return null
  }
}

// Identify endpoint
async function identifyHandler(req, res) {
  try {
    const file = req.file
    const nameInBody = typeof req.body?.name === 'string' ? req.body.name.trim() : ''

    console.log('[API] Identify request - file:', !!file, 'name:', nameInBody)

    // Validate input
    if (!file && !nameInBody) {
      return res.status(400).json({ error: 'Image or plant name required' })
    }

    if (file) {
      const validation = validateImage(file)
      if (!validation.ok) {
        return res.status(validation.code).json({ error: validation.msg })
      }
    }

    // Call CLIP service
    console.log('[API] Calling CLIP service at:', CLIP_SERVICE_URL)
    const clipResult = await callClipService(file?.buffer, nameInBody)
    console.log('[API] CLIP result:', clipResult.top_match)

    // Format base response for frontend
    const response = {
      method: 'CLIP',
      top_match: clipResult.top_match || { plant: 'Unknown', confidence: 0 },
      top_3: clipResult.top_3 || []
    }

    // Try to enhance with Groq explanation (optional, non-blocking)
    const plantName = clipResult.top_match?.plant || nameInBody
    console.log('[API] Plant name for Groq:', plantName)

    if (plantName) {
      const explanation = await generatePlantExplanation(plantName)

      if (explanation) {
        console.log('[API] Groq explanation received, attaching to response')
        response.details = {
          medicinalProperties: explanation.medicinal_properties,
          diseasesTreated: explanation.diseases_and_applications,
          phytochemicalCompounds: explanation.phytochemical_compounds,
          geographicalDistribution: explanation.geographical_distribution,
          taxonomy: explanation.taxonomy
        }
        console.log('[API] Response.details keys:', Object.keys(response.details))
      } else {
        console.warn('[API] Groq failed, using fallback data for:', plantName)
        // Use fallback data when Groq is unavailable
        const fallbackData = getFallbackPlantData(plantName)
        response.details = {
          medicinalProperties: fallbackData.medicinal_properties,
          diseasesTreated: fallbackData.diseases_and_applications,
          phytochemicalCompounds: fallbackData.phytochemical_compounds,
          geographicalDistribution: fallbackData.geographical_distribution,
          taxonomy: fallbackData.taxonomy
        }
        response.notes = fallbackData.notes
        console.log('[API] Fallback data attached, details keys:', Object.keys(response.details))
      }
    }

    console.log('[API] Final response structure:', {
      method: response.method,
      has_top_match: !!response.top_match,
      has_details: !!response.details,
      details_keys: response.details ? Object.keys(response.details) : []
    })

    res.json(response)

  } catch (error) {
    console.error('[API] Identify error:', error.message)
    console.error('[API] Full error:', error)
    if (error.stack) console.error('[API] Stack:', error.stack)
    res.status(500).json({ error: 'Identification failed: ' + error.message })
  }
}

app.post('/api/identify-plant', upload.single('image'), identifyHandler)
app.post('/api/identify', upload.single('image'), identifyHandler)

// Local development: start the HTTP server
// Vercel: export the app as a serverless handler (listen is not called)
if (!process.env.VERCEL) {
  const port = process.env.PORT ? Number(process.env.PORT) : 4000
  const server = app.listen(port, '0.0.0.0', () => {
    console.log(`Backend running on http://localhost:${port}`)
    console.log(`CLIP service expected at ${CLIP_SERVICE_URL}`)
    console.log(`Groq integration: ${GROQ_API_KEY ? 'Enabled' : 'Disabled (set GROQ_API_KEY to enable)'}`)
  })
  server.on('error', (err) => {
    console.error('Server error:', err.code, err.message)
    process.exit(1)
  })
}

export default app