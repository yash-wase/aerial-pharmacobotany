import { useState } from 'react';
import { Upload, Leaf } from 'lucide-react';
import logo from 'figma:asset/567103ff90fdfdabc60c023f8f25787bcecb18a1.png';

interface IdentifyPlantPageProps {
  onNavigate: (page: 'about' | 'identify' | 'dashboard') => void;
}

export function IdentifyPlantPage({ onNavigate }: IdentifyPlantPageProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [plantName, setPlantName] = useState('');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };
  const handleRunIdentification = async () => {
    try {
      // 1. Prepare form data
      const formData = new FormData();

      if (uploadedImage) {
        const blob = await fetch(uploadedImage).then(res => res.blob());
        formData.append('image', blob, 'plant.jpg');
      }

      if (plantName) {
        formData.append('name', plantName);
      }

      // 2. Call backend API
      const response = await fetch('http://localhost:4000/api/identify-plant', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error('Identification failed');
      }

      const data = await response.json();

      // 3. Store REAL data for dashboard
      sessionStorage.setItem(
        'plantData',
        JSON.stringify(data)
      );

      // Store uploaded image if available (for dashboard display)
      if (uploadedImage) {
        console.log('Storing plant image in sessionStorage');
        sessionStorage.setItem('plantImage', uploadedImage);
      } else {
        // Clear previous image if only plant name was used
        console.log('Clearing plant image from sessionStorage');
        sessionStorage.removeItem('plantImage');
      }

      // Verify it was stored
      const storedCheck = sessionStorage.getItem('plantImage');
      console.log('Image storage verification:', storedCheck ? 'SUCCESS' : 'FAILED');

      // 4. Navigate
      onNavigate('dashboard');

    } catch (err) {
      console.error(err);
      alert('Plant identification failed');
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] bg-gray-50 py-16">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Leaf className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-gray-900 mb-2">Plant Identification</h1>
          <p className="text-gray-600">Upload an image or enter the plant name to begin analysis</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6">
          {/* Image Upload */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">Plant Image</label>
            <div
              className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                dragActive 
                  ? 'border-emerald-500 bg-emerald-50' 
                  : 'border-gray-300 bg-gray-50 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="file-upload"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleChange}
                accept="image/*"
              />
              
              {uploadedImage ? (
                <div>
                  <img 
                    src={uploadedImage} 
                    alt="Uploaded plant" 
                    className="max-h-64 mx-auto rounded-lg mb-4"
                  />
                  <p className="text-sm text-gray-600">Click or drag to replace image</p>
                </div>
              ) : (
                <div>
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-700 mb-1">Click to upload an image</p>
                  <p className="text-sm text-gray-500">or drag and drop</p>
                  <p className="text-xs text-gray-400 mt-2">PNG, JPG up to 10MB</p>
                </div>
              )}
            </div>
          </div>

          {/* Plant Name Input */}
          <div>
            <label htmlFor="plant-name" className="block text-sm text-gray-700 mb-2">
              Plant Name (Optional)
            </label>
            <input
              type="text"
              id="plant-name"
              value={plantName}
              onChange={(e) => setPlantName(e.target.value)}
              placeholder="Enter scientific or common name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1.5">
              Providing a name can improve identification accuracy
            </p>
          </div>

          {/* Action Button */}
          <div className="pt-4">
            <button
              onClick={handleRunIdentification}
              className="w-full px-6 py-3.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              disabled={!uploadedImage && !plantName}
            >
              Run Identification
            </button>
          </div>
        </div>

        {/* Helper Text */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            For best results, upload clear images showing leaves, flowers, or distinctive plant features. 
            Images should be well-lit and in focus.
          </p>
        </div>
      </div>
    </div>
  );
}