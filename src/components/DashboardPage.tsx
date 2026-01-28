import { Database, Pill, FileText, FlaskConical, Globe, MapPin, Leaf, AlertCircle } from 'lucide-react';

export function DashboardPage() {
  const hasPlantData = true; // Toggle this to show empty state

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
              src="https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=400&h=400&fit=crop"
              alt="Ginseng plant"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Plant Info */}
          <div>
            <div className="mb-4">
              <h2 className="text-gray-900 mb-1">Panax ginseng</h2>
              <p className="text-sm text-gray-600">Korean ginseng</p>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">Scientific Name</p>
                <p className="text-sm text-gray-900">Panax ginseng C.A.Mey.</p>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">Common / Alias Names</p>
                <p className="text-sm text-gray-900">Korean ginseng, Asian ginseng</p>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">Origin Region</p>
                <p className="text-sm text-gray-900">Eastern Asia (China, Korea)</p>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">Recognition Confidence</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full" style={{ width: '94%' }}></div>
                  </div>
                  <span className="text-sm text-gray-900">94%</span>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">Identification Source</p>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded-md">
                  <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                  <span className="text-xs text-emerald-700">Image AI Model</span>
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
            <h1 className="text-gray-900">Plant Name (Placeholder)</h1>
            <button className="px-4 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-colors">
              Run Identification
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
                <p className="text-sm text-gray-900">Plantae</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Division</p>
                <p className="text-sm text-gray-900">Magnoliophyta</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Class</p>
                <p className="text-sm text-gray-900">Magnoliopsida</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Order</p>
                <p className="text-sm text-gray-900">Apiales</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Family</p>
                <p className="text-sm text-gray-900">Araliaceae</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Genus</p>
                <p className="text-sm text-gray-900">Panax</p>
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
              <span className="text-xs text-gray-500">Data Source: Research</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                  adaptogenic
                </span>
                <span className="text-xs text-gray-500">stress response</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                  immunomodulatory
                </span>
                <span className="text-xs text-gray-500">immune enhancement</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                  neuroprotective
                </span>
                <span className="text-xs text-gray-500">cognitive function</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                  anti-inflammatory
                </span>
                <span className="text-xs text-gray-500">inflammation reduction</span>
              </div>
            </div>
          </div>

          {/* 3. Diseases & Therapeutic Applications */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                <h3 className="text-gray-900">Diseases & Therapeutic Applications</h3>
              </div>
              <span className="text-xs text-gray-500">Evidence Level: Research</span>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-900 mb-1">fatigue</p>
                <p className="text-xs text-gray-500">Traditional use: energy enhancement</p>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-900 mb-1">hypertension</p>
                <p className="text-xs text-gray-500">Cardiovascular: blood pressure regulation</p>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-900 mb-1">diabetes mellitus</p>
                <p className="text-xs text-gray-500">Metabolic: glucose control</p>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-900 mb-1">cognitive decline</p>
                <p className="text-xs text-gray-500">Neurological: memory enhancement</p>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-900 mb-1">general debility</p>
                <p className="text-xs text-gray-500">Traditional: overall vitality</p>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-900 mb-1">immune dysfunction</p>
                <p className="text-xs text-gray-500">Immunological: immune support</p>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-900 mb-1">erectile dysfunction</p>
                <p className="text-xs text-gray-500">Traditional: sexual health</p>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-900 mb-1">general wellness</p>
                <p className="text-xs text-gray-500">Preventative: health maintenance</p>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-900 mb-1">oxidative stress</p>
                <p className="text-xs text-gray-500">Cellular: antioxidant effect</p>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-900 mb-1">menopausal symptoms</p>
                <p className="text-xs text-gray-500">Hormonal: symptom relief</p>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-900 mb-1">cancer prevention</p>
                <p className="text-xs text-gray-500">Oncological: preventative potential</p>
              </div>
            </div>
          </div>

          {/* 4. Active Phytochemical Compounds */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-emerald-600" />
                <h3 className="text-gray-900">Active Phytochemical Compounds</h3>
              </div>
              <span className="text-xs text-gray-500">Data Quality: High</span>
            </div>
            
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-900 mb-1">Ginsenosides</p>
                <p className="text-xs text-gray-600">compound class: triterpenoid saponins, oligoglycosides</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-900 mb-1">Rb1</p>
                <p className="text-xs text-gray-600">fatty alcohols, lipoids</p>
              </div>
            </div>
          </div>

          {/* 5. Geographical Distribution */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-emerald-600" />
                <h3 className="text-gray-900">Geographical Distribution</h3>
              </div>
              <span className="text-xs text-gray-500">Distribution Level: Regional</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                  China (native)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                  Korea (cultivated)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                  Eastern Russia (wild)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                  North America (cultivated)
                </span>
              </div>
            </div>
          </div>

          {/* 6. Location (Text Only) */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <h3 className="text-gray-900">Location (Text Only)</h3>
              </div>
              <span className="text-xs text-gray-500">GPS</span>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">Primary native habitat</p>
                <p className="text-sm text-gray-900">Cool temperate deciduous and mixed forests</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Cultivation regions</p>
                <p className="text-sm text-gray-900">South Korea, China, parts of Russia and North America</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Typical habitat</p>
                <p className="text-sm text-gray-900">Mountainous areas at elevations 500-2000m</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}