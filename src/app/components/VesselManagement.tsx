import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, Plus, Filter, RefreshCw, ChevronDown } from 'lucide-react';

export function VesselManagement() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [sortBy, setSortBy] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const allVessels = [
    { name: 'STI Alexis', badge: '36', pc: 'PV-26APR008', status: 'FINAL SOF COMPLETE', statusColor: 'bg-green-50 text-green-700 border-green-200', eta: '04/17/2026 15:00', etb: '-', etd: '04/17/2026 09:30', terminal: 'TXIT', operation: 'Loading', active: false, unreadEmails: 5 },
    { name: 'NAVIG8 PRESTIGE JKB', badge: '32', pc: 'PV-26APR010', status: 'FINAL SOF COMPLETE', statusColor: 'bg-green-50 text-green-700 border-green-200', eta: '04/19/2026 10:00', etb: '-', etd: '04/19/2026 19:00', terminal: 'ENTERPRISE HOUSTON SHIP CHNL / DOCK# 1A', operation: 'Loading', active: false, unreadEmails: 2 },
    { name: 'Taga', badge: '41', pc: 'PV-26APR013', status: 'VESSEL SAILED', statusColor: 'bg-gray-50 text-gray-700 border-gray-200', eta: '04/19/2026 22:00', etb: '04/24/2026 17:00', etd: '04/29/2026 09:00', terminal: 'GOLA (STS location)', operation: 'Loading', active: false, unreadEmails: 8 },
    { name: 'ANDROMEDA', badge: '124', pc: 'PV-26APR011', status: 'FINAL SOF COMPLETE', statusColor: 'bg-green-50 text-green-700 border-green-200', eta: '-', etb: '-', etd: '04/22/2026 15:00', terminal: 'GOLA / STS WITH M/T STI ALEXIS', operation: 'Loading', active: true, unreadEmails: 12 },
    { name: 'EAGLE BINTULU', badge: '49', pc: 'PV-26APR016', status: 'BOLS APPROVED', statusColor: 'bg-blue-50 text-blue-700 border-blue-200', eta: '-', etb: '-', etd: '04/22/2026 20:00', terminal: 'Energy Transfer Houston / Dock #1', operation: 'Loading', active: true, unreadEmails: 3 },
    { name: 'FRONT VOSSO', badge: '31', pc: 'PV-26APR030', status: 'FINAL SOF COMPLETE', statusColor: 'bg-green-50 text-green-700 border-green-200', eta: '04/26/2026 05:00', etb: '-', etd: '-', terminal: '-', operation: 'Bunkering', active: true, unreadEmails: 6 },
    { name: 'Gas Planet', badge: '151', pc: 'PV-26APR023', status: 'COMPLETED CARGO', statusColor: 'bg-blue-50 text-blue-700 border-blue-200', eta: '04/28/2026 14:00', etb: '05/06/2026 17:00', etd: '05/08/2026 22:01', terminal: 'Enterprise Houston Ship Channel / Dock# 1', operation: 'Loading', active: true, unreadEmails: 15 },
    { name: 'Ginga Grutto', badge: '48', pc: 'PV-26APR031', status: 'COMPLETED CARGO', statusColor: 'bg-blue-50 text-blue-700 border-blue-200', eta: '04/28/2026 17:00', etb: '05/01/2026 21:00', etd: '04/28/2026 21:30', terminal: 'TIT Galveston, TX (Texas City)', operation: 'Loading', active: true, unreadEmails: 4 },
    { name: 'BERING GAS', badge: '84', pc: 'PV-26APR029', status: 'COMMENCED CARGO', statusColor: 'bg-blue-50 text-blue-700 border-blue-200', eta: '05/02/2026 22:00', etb: '05/04/2026 13:30', etd: '04/27/2026 01:00', terminal: 'Enterprise', operation: 'Loading', active: true, unreadEmails: 9 },
  ];

  const activeVessels = allVessels.filter(v => v.active);
  const completedVessels = allVessels.filter(v => !v.active);
  
  let displayVessels = activeTab === 'All' ? allVessels : activeTab === 'Active' ? activeVessels : completedVessels;

  // Apply sorting
  if (sortBy === 'eta') {
    displayVessels = [...displayVessels].sort((a, b) => {
      if (!a.eta || a.eta === '-') return 1;
      if (!b.eta || b.eta === '-') return -1;
      return new Date(a.eta).getTime() - new Date(b.eta).getTime();
    });
  } else if (sortBy === 'unread') {
    displayVessels = [...displayVessels].sort((a, b) => b.unreadEmails - a.unreadEmails);
  }

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleSort = (type: string) => {
    setSortBy(type);
    setShowSort(false);
  };

  const handleClearSort = () => {
    setSortBy('');
    setShowSort(false);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Vessel Management</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your vessels effectively</p>
          </div>
          <button onClick={() => navigate('/vessels/add')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
            <Plus className="w-4 h-4" /> Add Vessel
          </button>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-64 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search by Vessel"
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
          </div>

          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50" onClick={handleRefresh}>
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>

          <button onClick={() => setShowFilter(!showFilter)}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
            <Filter className="w-4 h-4" />
          </button>

          <div className="flex-1" />

          <div className="relative">
            <button onClick={() => setShowSort(!showSort)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
              Sort: {sortBy === 'eta' ? 'Nearest ETA' : sortBy === 'unread' ? 'Unread Emails' : 'All'} <ChevronDown className="w-4 h-4" />
            </button>
            {showSort && (
              <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                <button onClick={() => handleSort('eta')} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Nearest ETA</button>
                <button onClick={() => handleSort('unread')} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Unread Emails</button>
                <div className="border-t my-1" />
                <button onClick={handleClearSort} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50">Clear</button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 text-sm">
            <button onClick={() => setActiveTab('All')}
              className={`px-3 py-1 rounded-full font-medium ${activeTab === 'All' ? 'bg-blue-50 text-blue-600 border border-blue-200' : 'text-gray-500 hover:text-gray-900'}`}>
              All <span className="ml-1">{allVessels.length}</span>
            </button>
            <button onClick={() => setActiveTab('Active')}
              className={`px-3 py-1 rounded-full font-medium ${activeTab === 'Active' ? 'bg-blue-50 text-blue-600 border border-blue-200' : 'text-gray-500 hover:text-gray-900'}`}>
              Active <span className="ml-1">{activeVessels.length}</span>
            </button>
            <button onClick={() => setActiveTab('Completed')}
              className={`px-3 py-1 rounded-full font-medium ${activeTab === 'Completed' ? 'bg-blue-50 text-blue-600 border border-blue-200' : 'text-gray-500 hover:text-gray-900'}`}>
              Completed <span className="ml-1">{completedVessels.length}</span>
            </button>
          </div>
        </div>

        {showFilter && (
          <div className="mb-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <div className="grid grid-cols-5 gap-3 mb-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Attention</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>All</option>
                  <option>Action Required</option>
                  <option>Follow Up</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>All</option>
                  <option>Final SOF Complete</option>
                  <option>Vessel Sailed</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Terminal</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>All</option>
                  <option>TXIT</option>
                  <option>Enterprise</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Schedule</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>All</option>
                  <option>This Week</option>
                  <option>Next Week</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Operation</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>All</option>
                  <option>Loading</option>
                  <option>Bunkering</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Apply Filters</button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Clear All</button>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full bg-white">
          <thead className="sticky top-0 bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase">VESSEL</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase">PORT CALL ID</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase">STATUS</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase">ETA</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase">ETB</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase">ETD</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase">TERMINAL</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-600 uppercase">OPERATION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {displayVessels.map((vessel, i) => (
              <tr key={i} className="hover:bg-blue-50/30 cursor-pointer transition-colors"
                onClick={() => navigate(`/vessel/${vessel.pc}`, { state: vessel })}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900">{vessel.name}</span>
                    {vessel.badge && <span className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">{vessel.badge}</span>}
                    {vessel.unreadEmails > 0 && <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">{vessel.unreadEmails} unread</span>}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{vessel.pc}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2.5 py-1 rounded text-xs font-medium border ${vessel.statusColor}`}>
                    {vessel.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{vessel.eta}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{vessel.etb}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{vessel.etd}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{vessel.terminal}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{vessel.operation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
