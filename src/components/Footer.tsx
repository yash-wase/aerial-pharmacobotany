import { Leaf } from 'lucide-react';
import logo from 'figma:asset/567103ff90fdfdabc60c023f8f25787bcecb18a1.png';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src={logo} alt="Aerial Pharmacobotany Logo" className="w-6 h-6 object-contain" />
              <span className="text-gray-900">Aerial Pharmacobotany</span>
            </div>
            <p className="text-sm text-gray-600">AI-Driven Medicinal Plant Identification</p>
          </div>
          
          <div>
            <h3 className="text-sm text-gray-900 mb-3">Navigation</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Dashboard</li>
              <li>Identify Plant</li>
              <li>About</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm text-gray-900 mb-3">Disclaimer</h3>
            <p className="text-xs text-gray-500">
              This research prototype tool is intended for academic research. 
              Not for clinical diagnosis or medical decision-making.
            </p>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200 text-xs text-gray-500 text-center">
          © 2025 AEROVISION Aerial Pharmacobotany Research Project
        </div>
      </div>
    </footer>
  );
}