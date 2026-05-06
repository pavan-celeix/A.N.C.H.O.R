import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export function AddVessel() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [vesselName, setVesselName] = useState('');
  const [imoNumber, setImoNumber] = useState('');
  const [flagState, setFlagState] = useState('');
  const [vesselType, setVesselType] = useState('');
  const [yearBuilt, setYearBuilt] = useState('');

  useEffect(() => {
    if (state?.vesselName) {
      setVesselName(state.vesselName);
    } else if (state?.fromEmail) {
      const match = state.fromEmail.match(/([A-Z\s]+)/);
      if (match) setVesselName(match[1].trim());
    }
  }, [state]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Vessel added:', { vesselName, imoNumber });
    
    // Navigate to vessel detail page after creation
    navigate('/vessels', { state: { vesselCreated: vesselName } });
  };

  const isFormValid = vesselName.trim() !== '' && imoNumber.trim() !== '';

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-5">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={() => navigate('/vessels')} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">Add New Vessel</h1>
        </div>
        <p className="text-sm text-gray-500 ml-11">Enter vessel details to add to the system</p>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Basic Information</h2>
              <p className="text-sm text-gray-500 mb-6">Core vessel identification details</p>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Vessel Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={vesselName}
                    onChange={(e) => setVesselName(e.target.value)}
                    placeholder="e.g. Pacific Envoy"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      IMO Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={imoNumber}
                      onChange={(e) => setImoNumber(e.target.value)}
                      placeholder="e.g. 9502817"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Year Built</label>
                    <input
                      type="text"
                      value={yearBuilt}
                      onChange={(e) => setYearBuilt(e.target.value)}
                      placeholder="e.g. 2015"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Vessel Type</label>
                    <select
                      value={vesselType}
                      onChange={(e) => setVesselType(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select type...</option>
                      <option value="Tanker">Tanker</option>
                      <option value="Bulk Carrier">Bulk Carrier</option>
                      <option value="Container Ship">Container Ship</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Flag State</label>
                    <select
                      value={flagState}
                      onChange={(e) => setFlagState(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select flag...</option>
                      <option value="Panama">Panama</option>
                      <option value="Liberia">Liberia</option>
                      <option value="Marshall Islands">Marshall Islands</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-8 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate('/vessels')}
                className="px-6 py-2.5 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!isFormValid}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium ${
                  isFormValid
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Add Vessel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
