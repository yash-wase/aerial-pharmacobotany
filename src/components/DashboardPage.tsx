import { useState, useEffect } from 'react';
import { Database, Pill, FileText, FlaskConical, Globe, MapPin, Leaf, AlertCircle } from 'lucide-react';

interface PlantData {
  method?: string;
  top_match?: { plant: string; confidence: number };
  top_3?: Array<{ plant: string; confidence: number }>;
  scientificName?: string;
  commonName?: string;
  confidence?: number;
  details?: {
    taxonomy?: { family?: string; genus?: string; species?: string };
    medicinalProperties?: string[];
    diseasesTreated?: string[];
    phytochemicalCompounds?: string[];
    geographicalDistribution?: string[];
  };
}

export function DashboardPage() {
  const [plantData, setPlantData] = useState<PlantData | null>(null);
  const [plantImage, setPlantImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to load from sessionStorage
    const storedData = sessionStorage.getItem('plantData');
    if (storedData) {
      try {
        const data = JSON.parse(storedData);
        setPlantData(data);
      } catch (e) {
        console.error('Error parsing plant data:', e);
      }
    }

    // Load uploaded plant image if available
    const storedImage = sessionStorage.getItem('plantImage');
    console.log('DashboardPage checking for stored image:', storedImage ? 'FOUND' : 'NOT FOUND');
    if (storedImage) {
      console.log('Setting plant image state');
      setPlantImage(storedImage);
    }

    setLoading(false);
  }, []);

  // Determine if we have plant data to display
  const hasPlantData = plantData && (plantData.top_match || plantData.scientificName);

  if (!hasPlantData) {
    return (
      <div className="min-h-[calc(100vh-200px)] bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Leaf className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-gray-900 mb-2">No Plant Selected</h2>
          <p className="text-gray-600 mb-6">
            Upload an image or enter a plant name on the Identify Plant page to begin analysis.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-73px)] flex bg-gray-50">
      {/* Left Panel - Fixed */}
      <div className="w-[36vw] bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Plant Image */}
          <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
            <img 
              src={plantImage || "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=400&h=400&fit=crop"}
              alt="Plant identification result"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Plant Info */}
          <div>
            <div className="mb-4">
              <h2 className="text-gray-900 mb-1">
                {plantData?.top_match?.plant || plantData?.scientificName || 'Unknown Plant'}
              </h2>
              <p className="text-sm text-gray-600">
                {plantData?.commonName || plantData?.top_match?.plant || 'Plant identification result'}
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">Scientific Name</p>
                <p className="text-sm text-gray-900">
                  {plantData?.scientificName || plantData?.top_match?.plant || 'Unknown'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">Common / Alias Names</p>
                <p className="text-sm text-gray-900">
                  {plantData?.commonName || plantData?.top_match?.plant || 'N/A'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">Origin Region</p>
                <p className="text-sm text-gray-900">
                  {plantData?.details?.geographicalDistribution?.join(', ') || 'Information not available'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">Recognition Confidence</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-600 rounded-full" 
                      style={{ width: `${plantData?.confidence || plantData?.top_match?.confidence || 0}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-900">
                    {plantData?.confidence || plantData?.top_match?.confidence || 0}%
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">Identification Source</p>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded-md">
                  <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                  <span className="text-xs text-emerald-700">
                    {plantData?.method === 'CLIP' ? 'CLIP Vision Model' : 'Image AI Model'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Scrollable */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-gray-900">
              {plantData?.top_match?.plant || plantData?.scientificName || 'Plant Identification'}
            </h1>
            <button 
              onClick={() => {
                sessionStorage.removeItem('plantData');
                setPlantData(null);
              }}
              className="px-4 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Clear & Try Another
            </button>
          </div>

          {/* Data Cards */}
          
          {/* 1. Taxonomical Classification */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Database className="w-5 h-5 text-emerald-600" />
              <h3 className="text-gray-900">Taxonomical Classification</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Kingdom</p>
                <p className="text-sm text-gray-900">
                  {plantData?.details?.taxonomy?.kingdom || 'Plantae'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Division</p>
                <p className="text-sm text-gray-900">
                  {plantData?.details?.taxonomy?.division || 'Unknown'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Class</p>
                <p className="text-sm text-gray-900">
                  {plantData?.details?.taxonomy?.class || 'Unknown'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Order</p>
                <p className="text-sm text-gray-900">
                  {plantData?.details?.taxonomy?.order || 'Unknown'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Family</p>
                <p className="text-sm text-gray-900">
                  {plantData?.details?.taxonomy?.family || 'Unknown'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Genus</p>
                <p className="text-sm text-gray-900">
                  {plantData?.details?.taxonomy?.genus || 'Unknown'}
                </p>
              </div>
            </div>
          </div>

          {/* 2. Medicinal Properties */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Pill className="w-5 h-5 text-emerald-600" />
                <h3 className="text-gray-900">Medicinal Properties</h3>
              </div>
              <span className="text-xs text-gray-500">
                {plantData?.method === 'CLIP' ? 'Data Source: LLM Generated' : 'Data Source: Research'}
              </span>
            </div>
            
            {plantData?.details?.medicinalProperties && plantData.details.medicinalProperties.length > 0 ? (
              <div className="space-y-2">
                {plantData.details.medicinalProperties.map((property, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                      {typeof property === 'string' ? property : property}
                    </span>
                    <span className="text-xs text-gray-500">Property</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-gray-500">No medicinal properties available. Information will be generated after Groq integration.</p>
              </div>
            )}
          </div>

          {/* 3. Diseases & Therapeutic Applications */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                <h3 className="text-gray-900">Diseases & Therapeutic Applications</h3>
              </div>
              <span className="text-xs text-gray-500">Evidence Level: {plantData?.method === 'CLIP' ? 'LLM' : 'Research'}</span>
            </div>
            
            {plantData?.details?.diseasesTreated && plantData.details.diseasesTreated.length > 0 ? (
              <div className="space-y-3">
                {plantData.details.diseasesTreated.map((disease, idx, arr) => (
                  <div key={idx}>
                    <p className="text-sm text-gray-900 mb-1">{disease}</p>
                    <p className="text-xs text-gray-500">Therapeutic application</p>
                    {idx < arr.length - 1 && <div className="h-px bg-gray-200 mt-3"></div>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-gray-500">No disease data available yet. Will be populated with Groq integration.</p>
              </div>
            )}
          </div>

          {/* 4. Active Phytochemical Compounds */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-emerald-600" />
                <h3 className="text-gray-900">Active Phytochemical Compounds</h3>
              </div>
              <span className="text-xs text-gray-500">Data Quality: {plantData?.method === 'CLIP' ? 'LLM' : 'High'}</span>
            </div>
            
            {plantData?.details?.phytochemicalCompounds && plantData.details.phytochemicalCompounds.length > 0 ? (
              <div className="space-y-3">
                {plantData.details.phytochemicalCompounds.map((compound, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-900 mb-1">
                      {typeof compound === 'string' ? compound : compound}
                    </p>
                    <p className="text-xs text-gray-600">Active compound</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-gray-500">No compound data available. Will be available with Groq integration.</p>
              </div>
            )}
          </div>

          {/* 5. Geographical Distribution */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-emerald-600" />
                <h3 className="text-gray-900">Geographical Distribution</h3>
              </div>
              <span className="text-xs text-gray-500">Distribution Level: {plantData?.method === 'CLIP' ? 'LLM' : 'Regional'}</span>
            </div>
            
            {plantData?.details?.geographicalDistribution && plantData.details.geographicalDistribution.length > 0 ? (
              <div className="space-y-2">
                {plantData.details.geographicalDistribution.map((region, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="inline-flex items-center px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                      {region}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-gray-500">No geographical data available. Will be populated with Groq integration.</p>
              </div>
            )}
          </div>

          {/* 6. Location (Text Only) */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <h3 className="text-gray-900">Location & Habitat</h3>
              </div>
              <span className="text-xs text-gray-500">{plantData?.method === 'CLIP' ? 'LLM' : 'GPS'}</span>
            </div>
            
            {plantData?.details ? (
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Primary native habitat</p>
                  <p className="text-sm text-gray-900">Information available after Groq integration</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Cultivation regions</p>
                  <p className="text-sm text-gray-900">Information available after Groq integration</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Typical habitat</p>
                  <p className="text-sm text-gray-900">Information available after Groq integration</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-gray-500">Location data will be available with Groq integration.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}