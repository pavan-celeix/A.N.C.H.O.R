import { Ship, Anchor, Calendar, Mail, X } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Action Required');
  const [showClassifyPanel, setShowClassifyPanel] = useState<any>(null);

  const stats = [
    { label: 'Active Vessels', value: '28', change: '+0 vs last week', icon: Ship, route: '/vessels' },
    { label: 'Vessels at Port', value: '6', icon: Anchor, route: '/vessels' },
    { label: 'Inbound Arrival', value: '4', icon: Calendar, route: '/vessels' },
    { label: 'Unread Emails', value: '18', icon: Mail, route: '/emails' },
  ];

  const criticalAlerts = [
    { type: 'New Vessel', thread: 'Unlinked Thread', detail: 'New vessel detected in email: "SEA MAJESTIC"' },
    { type: 'Sof Request', thread: 'Jag Aanchal', detail: 'SOF request received via email' },
    { type: 'New Vessel', thread: 'Unlinked Thread', detail: 'New vessel detected in email: "EAGLE BARCELONA"' },
    { type: 'Sof Request', thread: 'Gas Planet', detail: 'SOF request received via email' },
  ];

  const itemsToClassify = [
    { id: 1, title: 'Online payment requested - U.S. CBP MCR e368 5301-407547793 pending at Port Houston, TX for Vessel STORHOLMEN', from: 'DoNotReply, ePAYMCR@cbp.dhs.gov', vessel: 'STORHOLMEN', pc: null, identified: 'vessel_only' },
    { id: 2, title: 'MT SEA MAJESTIC: VOY22.18 / LOADING UPDATE / LOADING AT HOUSTON / PUMA REF TBC', from: 'operations@port.com', vessel: null, pc: null, identified: 'none' },
    { id: 3, title: 'Online payment requested - U.S. CBP MCR e368 5301-407547728 pending at Port Houston, TX for Vessel BERING GAS', from: 'DoNotReply, ePAYMCR@cbp.dhs.gov', vessel: 'BERING GAS', pc: null, identified: 'vessel_only' },
  ];

  const recentActivity = [
    { text: 'Email Classified', detail: 'Email classified to ASP RAINBOW - PV-26APR017', time: 'by ANCHOR AI' },
    { text: 'Email Classified', detail: 'Email classified to BERING GAS', time: 'by ANCHOR AI' },
    { text: 'ETA Updated', detail: 'ETA updated for Taga to Apr 19, 2026', time: 'by Ryan' },
    { text: 'Port Call Added', detail: 'New port call created for FRONT VOSSO', time: 'by Dylan' },
  ];

  const upcomingTimeline = [
    { date: 'TODAY', dateStr: '05/04/2026', events: [
      { time: 'Berthing', vessel: 'BERING GAS', pc: 'PV-26APR029', icon: Anchor, color: 'blue' },
      { time: 'Arriving', vessel: 'ASP RAINBOW', pc: 'PV-26APR025', icon: Ship, color: 'blue' },
    ]},
    { date: 'TOMORROW', dateStr: '05/05/2026', events: [
      { time: 'Berthing', vessel: 'ASP RAINBOW', pc: 'PV-26APR025', icon: Anchor, color: 'blue' },
      { time: 'Departing', vessel: 'Taga', pc: 'PV-26APR013', icon: Ship, color: 'amber' },
    ]},
    { date: 'WEDNESDAY', dateStr: '05/06/2026', events: [
      { time: 'Berthing', vessel: 'Gas Planet', pc: 'PV-26APR023', icon: Anchor, color: 'blue' },
    ]},
    { date: 'THURSDAY', dateStr: '05/07/2026', events: [
      { time: 'Departing', vessel: 'New Alliance', pc: 'PV-26APR006', icon: Ship, color: 'amber' },
      { time: 'Arriving', vessel: 'EAGLE BINTULU', pc: 'PV-26APR016', icon: Ship, color: 'blue' },
    ]},
    { date: 'FRIDAY', dateStr: '05/08/2026', events: [
      { time: 'Berthing', vessel: 'FRONT VOSSO', pc: 'PV-26APR030', icon: Anchor, color: 'blue' },
    ]},
  ];

  const actionRequiredEmails = [
    { id: 1, vessel: 'Storholmen', pc: 'PV-26APR015', subject: 'Storholmen // IMO 9436408 // Initial ENOD @ Houston', status: 'Action Required', time: 'Fri 05/01/2026 15:32' },
    { id: 2, vessel: 'EAGLE BINTULU', pc: 'PV-26APR016', subject: 'M/T "EAGLE BINTULU" Gate List - Ship Dock #4', status: 'Action Required', time: 'Thu 04/30/2026 15:49' },
    { id: 3, vessel: 'Gas Planet', pc: 'PV-26APR023', subject: 'Gas Planet Berthing Update', status: 'Action Required', time: 'Wed 04/29/2026 14:22' },
  ];

  const unclassifiedEmails = [
    { id: 4, vessel: null, pc: null, subject: 'Change: Order for BERING GAS: 05/05/2026 04:00, BOLIVAR ROADS', status: 'Classify', time: 'Mon 05/04/2026 14:21' },
    { id: 5, vessel: null, pc: null, subject: 'RE: [EXTERNAL] RE: UNIVERSAL LEADER- STORHOLMEN', status: 'Classify', time: 'Mon 05/04/2026 20:40' },
  ];

  const unreadEmails = [
    { id: 6, vessel: 'BERING GAS', pc: null, subject: 'Change: Order for BERING GAS: 05/05/2026 04:00', unread: true, time: 'Mon 05/04/2026 21:10' },
    { id: 7, vessel: 'ASP RAINBOW', pc: 'PV-26APR025', subject: 'ASP RAINBOW Bunkers', unread: true, time: 'Mon 05/04/2026 20:35' },
    { id: 8, vessel: 'Storholmen', pc: 'PV-26APR015', subject: 'APPROVED: VECS Clearance filing for STORHOLMEN IMO 9436408', unread: true, time: 'Mon 05/04/2026 19:58' },
  ];

  // FIX 1 & 8: Active port calls with correct vessel data and NO "Voyage Completed" for active
  const activePortCalls = [
    { vessel: 'STI Alexis', pc: 'PV-26APR008', stage: 'Final SOF Complete', eta: '04/17/2026, 15:00', progress: 11, total: 13, imo: '9234567', flag: '🇵🇦' },
    { vessel: 'NAVIG8 PRESTIGE JKB', pc: 'PV-26APR010', stage: 'Final SOF Complete', eta: '04/19/2026, 10:00', progress: 11, total: 13, imo: '9345678', flag: '🇱🇷' },
    { vessel: 'Taga', pc: 'PV-26APR013', stage: 'Vessel Sailed', eta: '04/19/2026, 22:00', progress: 9, total: 13, imo: '9456789', flag: '🇵🇦' },
    { vessel: 'New Alliance', pc: 'PV-26APR006', stage: 'Bols Approved', eta: '04/21/2026, 17:01', progress: 10, total: 13, imo: '9567890', flag: '🇸🇬' },
  ];

  const handleClassify = (item: any) => {
    setShowClassifyPanel(item);
  };

  const handleViewAll = (section: string) => {
    if (section === 'Action Required') {
      navigate('/emails', { state: { folder: 'All', filter: 'action-required' } });
    } else if (section === 'Unclassified') {
      navigate('/emails', { state: { folder: 'Unclassified' } });
    } else if (section === 'Unread') {
      navigate('/emails', { state: { folder: 'Unread' } });
    }
  };

  const displayEmails = activeTab === 'Action Required' ? actionRequiredEmails : 
                        activeTab === 'Unclassified' ? unclassifiedEmails : unreadEmails;

  return (
    <div className="p-6 space-y-6 bg-gray-50 h-full overflow-auto relative">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Good evening, Ryan</h1>
        <p className="text-xs text-gray-400 mt-1">05/04/2026</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} onClick={() => navigate(stat.route)}
            className="bg-white rounded-lg border border-gray-200 p-4 cursor-pointer transition-all hover:border-blue-500">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className="w-4 h-4 text-gray-600" />
              <p className="text-xs text-gray-600">{stat.label}</p>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            {stat.change && <p className="text-xs text-green-600 mt-1">{stat.change}</p>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-5 py-4 border-b">
            <h2 className="font-semibold text-gray-900">Critical Alerts</h2>
          </div>
          <div className="p-5 space-y-3 max-h-96 overflow-auto">
            {criticalAlerts.map((item, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0"/>
                <div className="flex-1">
                  <div className="flex gap-2 mb-1 flex-wrap">
                    <span className="text-sm font-medium text-red-600">{item.type}</span>
                    <span className="text-sm text-blue-600 hover:underline cursor-pointer">{item.thread}</span>
                  </div>
                  <p className="text-sm text-gray-600">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-5 py-4 border-b flex justify-between items-center">
            <h2 className="font-semibold text-gray-900">Items to classify</h2>
            <span className="text-xs px-2 py-1 bg-amber-50 text-amber-700 font-semibold rounded">{itemsToClassify.length} to classify</span>
          </div>
          <div className="divide-y max-h-96 overflow-auto">
            {itemsToClassify.map((item) => (
              <div key={item.id} className="px-5 py-3">
                <div className="flex justify-between gap-3 items-start">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium mb-2 line-clamp-2">{item.title}</h3>
                    <p className="text-xs text-gray-500 mb-2">{item.from}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {item.identified === 'vessel_only' && (
                        <span className="text-xs text-gray-700">Vessel identified, port call not identified</span>
                      )}
                      {item.identified === 'none' && (
                        <span className="text-xs text-red-600">No vessel identified</span>
                      )}
                    </div>
                  </div>
                  <button onClick={() => handleClassify(item)}
                    className="px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700 flex-shrink-0">
                    Classify
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-5 py-4 border-b">
            <h2 className="font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-5 space-y-4 max-h-96 overflow-auto">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-3.5 h-3.5 text-purple-600"/>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{item.text}</p>
                  <p className="text-xs text-gray-600">{item.detail}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-lg border">
          <div className="px-5 border-b flex gap-6 items-center">
            <button onClick={() => setActiveTab('Action Required')} className={`py-3 text-sm border-b-2 ${activeTab==='Action Required'?'border-blue-600 font-medium text-gray-900':'border-transparent text-gray-600'}`}>
              Action Required <span className="text-gray-500">{actionRequiredEmails.length}</span>
            </button>
            <button onClick={() => setActiveTab('Unclassified')} className={`py-3 text-sm border-b-2 ${activeTab==='Unclassified'?'border-blue-600 font-medium text-gray-900':'border-transparent text-gray-600'}`}>
              Unclassified Email <span className="text-gray-500">{unclassifiedEmails.length}</span>
            </button>
            <button onClick={() => setActiveTab('Unread')} className={`py-3 text-sm border-b-2 ${activeTab==='Unread'?'border-blue-600 font-medium text-gray-900':'border-transparent text-gray-600'}`}>
              Unread Emails <span className="text-gray-500">{unreadEmails.length}</span>
            </button>
            <button onClick={() => handleViewAll(activeTab)} className="ml-auto py-3 text-sm text-blue-600 font-medium hover:underline">View All &gt;</button>
          </div>
          <div className="divide-y max-h-96 overflow-auto">
            {displayEmails.map((email) => (
              <div key={email.id} className="px-5 py-4 relative hover:bg-gray-50 cursor-pointer" onClick={() => navigate('/emails')}>
                {email.unread && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"/>}
                <div className="flex justify-between mb-2">
                  <div className="flex gap-2 flex-wrap">
                    {email.vessel && <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-medium">@ {email.vessel}</span>}
                    {email.pc && <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">{email.pc}</span>}
                    {email.status && <span className={`text-xs px-2 py-0.5 rounded font-medium ${email.status==='Action Required'?'bg-red-100 text-red-700':'bg-amber-100 text-amber-700'}`}>{email.status}</span>}
                  </div>
                  <span className="text-xs text-gray-400">{email.time}</span>
                </div>
                <h3 className="text-sm font-medium">{email.subject}</h3>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border">
          <div className="px-5 py-4 border-b">
            <h2 className="font-semibold text-gray-900">Upcoming Timeline</h2>
          </div>
          <div className="p-5 space-y-5 max-h-[500px] overflow-auto">
            {upcomingTimeline.map((day,i)=>(
              <div key={i}>
                <div className="text-xs font-semibold text-gray-500 uppercase mb-3">{day.date} {day.dateStr}</div>
                {day.events.map((e,j)=>(
                  <div key={j} className="flex gap-3 mb-3">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${e.color==='amber'?'bg-amber-100':'bg-blue-100'}`}>
                      <e.icon className={`w-3.5 h-3.5 ${e.color==='amber'?'text-amber-600':'text-blue-600'}`}/>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{e.time}</p>
                      <p className="text-xs text-gray-600">{e.vessel} · {e.pc}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FIX 1: Active Port Calls with CORRECT vessel navigation */}
      <div className="bg-white rounded-lg border">
        <div className="px-5 py-4 border-b flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Anchor className="w-4 h-4 text-gray-600"/>
            <h2 className="font-semibold text-gray-900">Active Port Calls</h2>
            <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 font-medium rounded-full">{activePortCalls.length}</span>
          </div>
          <button onClick={() => navigate('/vessels')} className="text-sm text-blue-600 font-medium hover:underline">View all vessels &gt;</button>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              {['VESSEL','PORT CALL','CURRENT STAGE','ETA','PROGRESS','VIEW'].map(h=><th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{h}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y">
            {activePortCalls.map((r) => (
              <tr key={r.pc} className="hover:bg-gray-50">
                <td className="px-5 py-3 flex items-center gap-2">
                  <Ship className="w-4 h-4 text-gray-400"/>
                  <span className="font-medium">{r.vessel}</span>
                </td>
                <td className="px-5 py-3">{r.pc}</td>
                <td className="px-5 py-3">{r.stage}</td>
                <td className="px-5 py-3">{r.eta}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{width:`${(r.progress/r.total)*100}%`}}/>
                    </div>
                    <span className="text-xs text-gray-500">{r.progress}/{r.total}</span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <button onClick={() => navigate(`/vessel/${r.pc}`, { state: { ...r, name: r.vessel } })} className="text-blue-600 font-medium hover:underline">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Classify Panel */}
      {showClassifyPanel && (
        <div className="fixed inset-y-0 right-0 w-[400px] bg-white shadow-2xl border-l z-50 flex flex-col">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-semibold">Classify Email</h3>
            <button onClick={() => setShowClassifyPanel(null)} className="p-2 hover:bg-gray-100 rounded">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <p className="text-sm text-gray-600 mb-4">{showClassifyPanel.title}</p>
            <div className="space-y-3">
              <button onClick={() => navigate('/vessels/add', { state: { fromClassify: true, email: showClassifyPanel } })} className="w-full p-3 border rounded-lg hover:bg-gray-50 text-left">
                <p className="text-sm font-medium">Create New Vessel</p>
              </button>
              <button className="w-full p-3 border rounded-lg hover:bg-gray-50 text-left">
                <p className="text-sm font-medium">Select Existing Vessel</p>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
