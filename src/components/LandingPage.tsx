import { Leaf, Camera, Database, FileText, Globe, MapPin, Pill, FlaskConical, Users, GraduationCap, Building2, BookOpen, Upload, Eye } from 'lucide-react';
import logo from 'figma:asset/567103ff90fdfdabc60c023f8f25787bcecb18a1.png';

interface LandingPageProps {
  onNavigate: (page: 'about' | 'identify' | 'dashboard') => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-100 via-emerald-50 to-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <img src={logo} alt="Aerial Pharmacobotany Logo" className="w-16 h-16 mx-auto mb-6 object-contain" />
          
          <h1 className="text-gray-900 mb-3">Aerial Pharmacobotany</h1>
          <p className="text-xl text-gray-700 mb-6">AI-Driven Medicinal Plant Identification</p>
          
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
            A research-grade web application for botanical researchers, pharmacologists, 
            and ethnobotanists. Upload plant images or enter scientific names to retrieve 
            structured phytochemical, taxonomical, and ethnomedicinal data—formatted 
            for analysis and integration into research workflows.
          </p>
          
          <div className="h-1.5 w-32 bg-emerald-600 rounded-full mx-auto"></div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-2">How It Works</h2>
            <p className="text-gray-600">Simple three-step workflow for botanical analysis</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-emerald-700">1</span>
              </div>
              <h3 className="text-gray-900 mb-2">Identify Plant</h3>
              <p className="text-sm text-gray-600">Navigate to the identification interface</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-emerald-700">2</span>
              </div>
              <h3 className="text-gray-900 mb-2">Upload Image or Enter Name</h3>
              <p className="text-sm text-gray-600">Provide plant data for analysis</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-emerald-700">3</span>
              </div>
              <h3 className="text-gray-900 mb-2">View Structured Results</h3>
              <p className="text-sm text-gray-600">Access organized taxonomical and medicinal data</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-2">Core Capabilities</h2>
            <p className="text-gray-600">Modular tools and AI models for botanical research</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Camera className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-gray-900 mb-2">Image-Based Identification</h3>
              <p className="text-sm text-gray-600">
                Upload plant photographs for species identification using a fine-tuned AI 
                recognition model trained on scientific herbarium and field-collected 
                images.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-gray-900 mb-2">Name-Based Lookup</h3>
              <p className="text-sm text-gray-600">
                Enter scientific or common plant names directly to retrieve standardized 
                taxonomic classification and medicinal property information.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-gray-900 mb-2">Taxonomical & Phytochemical Data</h3>
              <p className="text-sm text-gray-600">
                Access complete taxonomical hierarchies, active medicinal compounds, 
                and traditional classifications, with referenced property information.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-gray-900 mb-2">Ethnomedicinal Context</h3>
              <p className="text-sm text-gray-600">
                Retrieve traditional medicinal systems, therapeutic categories, and 
                geographical use patterns for each identified plant species.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intended Users */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-2">Intended Users</h2>
            <p className="text-gray-600">Designed for researchers handling structured, verifiable botanical data</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-full">
              <FlaskConical className="w-4 h-4 text-emerald-600" />
              <span className="text-sm text-gray-700">Pharmacognosy Scientists</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-full">
              <Leaf className="w-4 h-4 text-emerald-600" />
              <span className="text-sm text-gray-700">Ethnobotanists</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-full">
              <Pill className="w-4 h-4 text-emerald-600" />
              <span className="text-sm text-gray-700">Drug designers</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-full">
              <GraduationCap className="w-4 h-4 text-emerald-600" />
              <span className="text-sm text-gray-700">Academic institutions</span>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Data Output */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-2">Structured Data Output</h2>
            <p className="text-gray-600">Six standardized data cards for organized botanical research</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Database className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-sm text-gray-900">Taxonomical Classification</h3>
            </div>
            
            <div className="text-center p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Pill className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-sm text-gray-900">Medicinal Properties</h3>
            </div>
            
            <div className="text-center p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-sm text-gray-900">Diseases & Applications</h3>
            </div>
            
            <div className="text-center p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <FlaskConical className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-sm text-gray-900">Phytochemical Compounds</h3>
            </div>
            
            <div className="text-center p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Globe className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-sm text-gray-900">Geographical Distribution</h3>
            </div>
            
            <div className="text-center p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-sm text-gray-900">Location Data</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-gray-900 mb-3">Ready to Begin Your Analysis?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Access the identification interface to upload plant images or enter scientific names for structured 
            data retrieval.
          </p>
          <button 
            onClick={() => onNavigate('identify')}
            className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Go to Application
          </button>
        </div>
      </section>
    </div>
  );
}