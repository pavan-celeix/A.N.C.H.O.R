import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft, Plus, Edit, Check, Clock, X, Download, FileText, User } from 'lucide-react';

export function VesselDetail() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [activeTab, setActiveTab] = useState('PV-26APR013');
  const [showEditPanel, setShowEditPanel] = useState(false);
  const [showAddPortCallPanel, setShowAddPortCallPanel] = useState(false);
  const [showDocumentPreview, setShowDocumentPreview] = useState<any>(null);
  const [portCallStatuses, setPortCallStatuses] = useState<{[key: string]: any}>({
    'PV-26APR013': { currentStep: 9, completed: false },
    'PV-26APR032': { currentStep: 5, completed: false },
  });

  // FIX 2: Vessel name from state - handle both 'name' and 'vessel' field names
  const vessel = state ? {
    ...state,
    name: state.name || state.vessel || 'Taga',
    pc: state.pc || 'PV-26APR013',
    imo: state.imo || '9456789',
    flag: state.flag || '🇵🇦',
  } : { name: 'Taga', pc: 'PV-26APR013', imo: '9456789', flag: '🇵🇦' };

  const timeline013 = [
    { label: 'Pre Arrival Received', status: 'completed', date: 'Apr 21, 07:25' },
    { label: 'Cbp Submitted', status: 'completed', date: '' },
    { label: 'Cbp Approved', status: 'completed', date: '' },
    { label: 'Nor Tendered', status: 'completed', date: 'Apr 22, 05:05' },
    { label: 'Pilot On Board', status: 'completed', date: 'Apr 24, 08:47' },
    { label: 'Vessel All Fast', status: 'completed', date: 'Apr 24, 17:03' },
    { label: 'Commenced Cargo', status: 'completed', date: '' },
    { label: 'Completed Cargo', status: 'completed', date: 'Apr 25, 11:08' },
    { label: 'Vessel Sailed', status: 'completed', date: 'Apr 27, 00:45' },
    { label: 'Manifest Filed', status: 'current', date: 'Apr 27, 10:22' },
    { label: 'Final Sof Complete', status: 'pending', date: '' },
    { label: 'Bols Approved', status: 'pending', date: '' },
    { label: 'Voyage Completed', status: 'pending', date: '' },
  ];

  const timeline032 = [
    { label: 'Pre Arrival Received', status: 'completed', date: 'Apr 28, 10:15' },
    { label: 'Cbp Submitted', status: 'completed', date: '' },
    { label: 'Cbp Approved', status: 'completed', date: '' },
    { label: 'Pilot On Board', status: 'completed', date: 'Apr 29, 06:30' },
    { label: 'Vessel All Fast', status: 'completed', date: 'Apr 29, 08:00' },
    { label: 'Bunkering Started', status: 'current', date: 'Apr 29, 10:00' },
    { label: 'Bunkering Complete', status: 'pending', date: '' },
    { label: 'Vessel Sailed', status: 'pending', date: '' },
    { label: 'Voyage Completed', status: 'pending', date: '' },
  ];

  const getTimelineForTab = (tab: string) => {
    const pc = portCallStatuses[tab];
    if (!pc) return timeline013;
    
    const baseTimeline = tab === 'PV-26APR013' ? [...timeline013] : [...timeline032];
    
    if (pc.completed) {
      return baseTimeline.map(step => ({ ...step, status: 'completed' }));
    }
    
    return baseTimeline.map((step, idx) => ({
      ...step,
      status: idx < pc.currentStep ? 'completed' : idx === pc.currentStep ? 'current' : 'pending'
    }));
  };

  const timelineSteps = getTimelineForTab(activeTab);
  const operationType = activeTab === 'PV-26APR013' ? 'Loading' : 'Bunkering';

  // FIX 11: Vessel-specific emails
  const generateVesselEmails = (vesselName: string, pc: string) => {
    const safeName = vesselName || 'Taga';
    const emailTemplates = {
      'Taga': [
        { subject: `M/T "${safeName}" - Loading at Corpus Christi / Pre-Arrival Info`, from: 'Port Operations Team', body: `Good day,\n\nPlease note M/T ${safeName.toUpperCase()} will be loading at Corpus Christi.\n\nVessel ETA: Apr 19, 2026 22:00 hrs\nETB: Apr 24, 2026 17:00 hrs\nOperation: Loading\nCargo: Crude Oil\n\nPre-arrival documentation attached.\n\nBest regards,\nPort Operations` },
        { subject: `${safeName} // IMO ${vessel.imo} // Cargo Operations Update`, from: 'Cargo Operations', body: `Update on ${safeName} cargo operations at GOLA terminal.` },
      ],
      'STI Alexis': [
        { subject: `M/T "STI ALEXIS" V# 36 / STS OPERATION / GOLA LOCATION`, from: 'STS Operations', body: `Dear Sir,\n\nPlease note M/T STI ALEXIS will conduct STS operation at GOLA.\n\nBest regards,\nSTS Team` },
        { subject: `STI ALEXIS - Final SOF Submission Required`, from: 'Documentation Team', body: `Please submit final Statement of Facts for STI ALEXIS.` },
      ],
      'NAVIG8 PRESTIGE JKB': [
        { subject: `RE: M/T "NAVIG8 PRESTIGE JKB" V# 36 / 202601 / LOADING @ ENTERPRISE TERMINAL / UPDATE`, from: 'hari.sarma +3 others', body: `Dear Ian, Good Day, Please find attached LOP for not issuing the Certificates of Origin, Quality & Quantity. Kindly Sig...` },
        { subject: `NAVIG8 PRESTIGE JKB - VOY #36 / 202601 / CP 26-063 / PETROCHINA / SOF - FINAL`, from: 'Master - Navig8 Prestige JKB', body: `Good day, Please revert with the below. 1. Val Statement of Facts APR 20, 2026 0030 COMMENCE OF SEA PASSAGE...` },
      ],
      'New Alliance': [
        { subject: `M/T "NEW ALLIANCE" - Berthing Update Houston Ship Channel`, from: 'Houston Pilots', body: `Vessel NEW ALLIANCE proceeding to berth at Enterprise Terminal.` },
        { subject: `NEW ALLIANCE - Documentation Complete`, from: 'Agent Operations', body: `All required documentation for NEW ALLIANCE has been submitted and approved.` },
      ],
    };

    const templates = emailTemplates[safeName] || emailTemplates['Taga'];
    
    return templates.map((tmpl, i) => ({
      from: `@ ${safeName}`,
      pc: pc,
      subject: tmpl.subject,
      sender: tmpl.from,
      body: tmpl.body,
      status: i === 0 ? 'Informational' : null,
      time: `${i === 0 ? 'Sat 04/25/2026' : 'Fri 04/24/2026'} ${15 + i}:${30 + i * 10}`,
      flag: vessel.flag || '🇵🇦'
    }));
  };

  const emails013 = generateVesselEmails(vessel.name, 'PV-26APR013');
  const emails032 = generateVesselEmails(vessel.name, 'PV-26APR032');

  // FIX 3: All Mail tab emails
  const allMailEmails = [...emails013, ...emails032, 
    { from: `@ ${vessel.name}`, pc: 'Various', subject: `${vessel.name} - Weekly Operations Summary`, sender: 'Operations Team', body: 'Weekly summary of all operations', status: 'Informational', time: 'Wed 04/23/2026 14:00', flag: vessel.flag },
    { from: `@ ${vessel.name}`, pc: 'Various', subject: `Re: ${vessel.name} Documentation Status`, sender: 'Documentation Team', body: 'All docs received', status: null, time: 'Tue 04/22/2026 11:20', flag: vessel.flag },
  ];

  // FIX: Tabs with dynamic All Mail count
  const tabs = ['PV-26APR032', 'PV-26APR013', `All Mail  ${allMailEmails.length}`, 'Documents', 'Past Movements', 'Vessel Specs'];

  const documents = [
    { name: `${vessel.name}_SOF_LOADING.pdf`, pc: 'PV-26APR013', type: 'Sent', source: 'agent@operations.com', date: 'Apr 27, 2026', fileType: 'pdf' },
    { name: `CREW_LIST_${vessel.name.toUpperCase()}.pdf`, pc: 'PV-26APR013', type: 'Received', source: 'master@vessel.com', date: 'Apr 21, 2026', fileType: 'pdf' },
    { name: 'CARGO_MANIFEST.pdf', pc: 'PV-26APR013', type: 'Sent', source: 'agent@operations.com', date: 'Apr 25, 2026', fileType: 'pdf' },
    { name: 'VESSEL_PHOTO.jpg', pc: 'PV-26APR032', type: 'Received', source: 'master@vessel.com', date: 'Apr 28, 2026', fileType: 'jpg' },
    { name: 'STS_APPROVAL_GOLA.pdf', pc: 'PV-26APR032', type: 'Received', source: 'texascitysts@msu.gov', date: 'Apr 26, 2026', fileType: 'pdf' },
  ];

  const pastMovements = [
    { pc: 'PV-26FEB018', arrival: '02/15/2026', departure: '02/18/2026', terminal: 'TXIT', operation: 'Loading', status: 'Completed' },
    { pc: 'PV-26JAN005', arrival: '01/10/2026', departure: '01/13/2026', terminal: 'Enterprise Houston', operation: 'Discharging', status: 'Completed' },
  ];

  const vesselSpecs = [
    { label: 'Vessel Type', value: 'Oil/Chemical Tanker' },
    { label: 'Flag State', value: `Panama ${vessel.flag || '🇵🇦'}` },
    { label: 'IMO Registry', value: vessel.imo || '9234567' },
    { label: 'Year Built', value: '2012' },
    { label: 'Design DWT', value: '49,999 MT' },
    { label: 'Design LOA', value: '183.0 m' },
    { label: 'Hull Breadth', value: '32.2 m' },
    { label: 'Volume Capacity', value: '58,000 CBM' },
  ];

  // FIX 4: Personal Details in sidebar (not as tab)
  const personalDetails = [
    { role: 'Captain', name: 'Capt. Jerry M. Draper', phone: '+1 516 344 1179', email: 'master@alexis.scorpiotankers.com', initials: 'CJ', color: 'blue' },
    { role: 'Captain', name: 'Capt. K. Koutoulas', phone: '-', email: '-', initials: 'CK', color: 'blue' },
    { role: 'Other', name: 'Apostolos Apostolidis', phone: '-', email: 'aapostolidis@optimummanagement.net', initials: 'AA', color: 'gray' },
    { role: 'Other', name: 'Argyris Tsintziras', phone: '+30 6944466717', email: 'atsintziras@optimummanagement.net', initials: 'AT', color: 'gray' },
    { role: 'Other', name: 'Christos Chatzikonstantinou', phone: '+306949040280', email: 'cchatzikonstantinou@optimum.com', initials: 'CC', color: 'gray' },
  ];

  // FIX 9: Mark Complete Handler
  const handleMarkComplete = () => {
    const currentPC = portCallStatuses[activeTab];
    if (currentPC && !currentPC.completed) {
      setPortCallStatuses(prev => ({
        ...prev,
        [activeTab]: { ...currentPC, completed: true, currentStep: timelineSteps.length - 1 }
      }));
      alert(`Port call ${activeTab} marked as complete!`);
    }
  };

  const handleDocumentClick = (doc: any) => {
    if (doc.fileType === 'pdf' || doc.fileType === 'jpg') {
      setShowDocumentPreview(doc);
    }
  };

  const isPortCallComplete = portCallStatuses[activeTab]?.completed || false;

  return (
    <div className="flex h-full bg-white relative">
      {/* FIX 4: Left Sidebar with PERSONNEL section */}
      <div className="w-[280px] border-r flex flex-col overflow-auto">
        <div className="p-4 border-b">
          <button onClick={() => navigate('/vessels')} className="w-full flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Vessels
          </button>
        </div>

        {/* VOYAGE ROUTE */}
        <div className="p-4 border-b">
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">VOYAGE ROUTE</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-[9px] font-bold text-blue-700">FR</span>
              </div>
              <div>
                <p className="text-[9px] text-gray-400 uppercase">PREVIOUS PORT</p>
                <p className="text-sm font-medium">Corpus Christi</p>
              </div>
            </div>
            <div className="ml-3 w-0.5 h-4 bg-gray-200" />
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-[9px] font-bold text-green-700">TO</span>
              </div>
              <div>
                <p className="text-[9px] text-gray-400 uppercase">FINAL DESTINATION</p>
                <p className="text-sm font-medium">Port Of Houston</p>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">OPERATIONS TYPE</span>
              <span className="font-medium">{operationType}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">TERMINAL</span>
              <span className="font-medium">GOLA</span>
            </div>
          </div>
        </div>

        {/* FIX 4: PERSONNEL Section in Sidebar */}
        <div className="p-4 flex-1 overflow-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
              <User className="w-3 h-3" /> PERSONNEL
            </h3>
            <div className="flex gap-2">
              <button className="text-xs text-blue-600 hover:underline">+ Add</button>
              <button className="text-xs text-gray-600 hover:underline">✏ Edit</button>
            </div>
          </div>
          <div className="space-y-3">
            {personalDetails.map((person, i) => (
              <div key={i} className="flex items-start gap-3 pb-3 border-b border-gray-100">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0 ${person.color === 'blue' ? 'bg-blue-600' : 'bg-gray-600'}`}>
                  {person.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{person.name}</p>
                  <p className="text-xs text-gray-500">{person.role}</p>
                  {person.phone && person.phone !== '-' && (
                    <p className="text-xs text-gray-500 mt-1">📞 {person.phone}</p>
                  )}
                  {person.email && person.email !== '-' && (
                    <p className="text-xs text-blue-600 mt-0.5 truncate">✉ {person.email}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <div className="border-b border-gray-200 px-6 pt-4 pb-0">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {/* FIX 2: Vessel name display */}
              <h1 className="text-xl font-semibold text-gray-900">{vessel.name}</h1>
              <span className="text-lg">{vessel.flag}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowAddPortCallPanel(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                <Plus className="w-4 h-4" /> Add Port Call
              </button>
              <button onClick={() => setShowEditPanel(true)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                <Edit className="w-4 h-4" /> Edit Vessel
              </button>
            </div>
          </div>

          <div className="flex gap-0 border-b border-gray-200 overflow-x-auto">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm border-b-2 transition-colors whitespace-nowrap ${activeTab === tab ? 'border-blue-600 text-blue-600 font-medium' : 'border-transparent text-gray-600 hover:text-gray-900'}`}>
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {(activeTab === 'PV-26APR013' || activeTab === 'PV-26APR032') && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">VESSEL TIMELINE</span>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded border ${operationType === 'Loading' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                      {operationType}
                    </span>
                  </div>
                  {/* FIX 9: Mark Complete button with actual functionality */}
                  {!isPortCallComplete && (
                    <button onClick={handleMarkComplete} className="text-xs text-green-600 hover:underline flex items-center gap-1 font-medium">
                      <Check className="w-3 h-3" /> Mark Port Call Complete
                    </button>
                  )}
                  {isPortCallComplete && (
                    <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                      <Check className="w-3 h-3" /> Port Call Completed
                    </span>
                  )}
                </div>
                <div className="flex items-start justify-between overflow-x-auto pb-2">
                  {timelineSteps.map((step, i) => (
                    <div key={i} className="flex flex-col items-center flex-1 relative min-w-[70px]">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 mb-2 transition-all ${
                        step.status === 'completed' ? 'bg-green-600 text-white' :
                        step.status === 'current' ? 'bg-blue-600 text-white ring-4 ring-blue-100' :
                        'bg-gray-100 text-gray-400 border border-gray-200'}`}>
                        {step.status === 'completed' ? <Check className="w-4 h-4" /> : 
                         step.status === 'current' ? <div className="w-3 h-3 bg-white rounded-full"/> :
                         <Clock className="w-4 h-4" />}
                      </div>
                      <p className="text-[9px] text-center text-gray-600 leading-tight max-w-[60px] mb-1">{step.label}</p>
                      {step.date && <p className="text-[8px] text-gray-400 text-center">{step.date}</p>}
                      {i < timelineSteps.length - 1 && (
                        <div className={`absolute top-4 left-[50%] w-full h-0.5 ${step.status === 'completed' ? 'bg-green-600' : 'bg-gray-200'}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* EMAILS Section */}
              <div className="bg-white rounded-lg border border-gray-200">
                <div className="px-5 py-4 border-b">
                  <h3 className="text-sm font-semibold">EMAILS</h3>
                </div>
                <div className="divide-y max-h-96 overflow-auto">
                  {(activeTab === 'PV-26APR013' ? emails013 : emails032).map((email, i) => (
                    <div key={i} className="px-5 py-4 hover:bg-gray-50 cursor-pointer" onClick={() => navigate('/emails', { state: { emailId: email.subject } })}>
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-lg">{email.flag}</span>
                        <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-700">{email.from}</span>
                        <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600">{email.pc}</span>
                        {email.status && <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-700">{email.status}</span>}
                        <span className="text-xs text-gray-400 ml-auto">{email.time}</span>
                      </div>
                      <p className="text-sm font-medium mb-1">{email.subject}</p>
                      <p className="text-xs text-gray-600 mb-2">{email.sender}</p>
                      <p className="text-xs text-gray-500 line-clamp-2">{email.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* FIX 3: All Mail Tab with actual emails */}
          {activeTab.startsWith('All Mail') && (
            <div className="bg-white rounded-lg border">
              <div className="px-5 py-4 border-b"><h3 className="font-semibold">All Emails ({allMailEmails.length})</h3></div>
              <div className="divide-y max-h-[600px] overflow-auto">
                {allMailEmails.map((email, i) => (
                  <div key={i} className="px-5 py-4 hover:bg-gray-50 cursor-pointer" onClick={() => navigate('/emails')}>
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-lg">{email.flag}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-700">{email.from}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600">{email.pc}</span>
                      {email.status && <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-700">{email.status}</span>}
                      <span className="text-xs text-gray-400 ml-auto">{email.time}</span>
                    </div>
                    <p className="text-sm font-medium mb-1">{email.subject}</p>
                    <p className="text-xs text-gray-600">{email.sender}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Documents' && (
            <div className="bg-white rounded-lg border">
              <div className="px-5 py-4 border-b"><h3 className="font-semibold">Documents ({documents.length})</h3></div>
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Document Name</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Port Call ID</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Sent/Received</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Source Email</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {documents.map((doc,i)=>(
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-5 py-3 font-medium flex items-center gap-2">
                        {doc.fileType === 'pdf' ? <FileText className="w-4 h-4 text-red-500" /> : <FileText className="w-4 h-4 text-blue-500" />}
                        {doc.name}
                      </td>
                      <td className="px-5 py-3">{doc.pc}</td>
                      <td className="px-5 py-3">{doc.type}</td>
                      <td className="px-5 py-3 text-gray-600">{doc.source}</td>
                      <td className="px-5 py-3 text-gray-600">{doc.date}</td>
                      <td className="px-5 py-3">
                        <button onClick={() => handleDocumentClick(doc)} className="text-blue-600 hover:underline flex items-center gap-1">
                          {doc.fileType === 'pdf' || doc.fileType === 'jpg' ? 'View' : <><Download className="w-3 h-3"/> Download</>}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'Past Movements' && (
            <div className="bg-white rounded-lg border">
              <div className="px-5 py-4 border-b"><h3 className="font-semibold">Past Port Calls</h3></div>
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">PC ID</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Arrival</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Departure</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Terminal</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Operation</th>
                    <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {pastMovements.map((pm,i)=>(
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-5 py-3 font-medium">{pm.pc}</td>
                      <td className="px-5 py-3">{pm.arrival}</td>
                      <td className="px-5 py-3">{pm.departure}</td>
                      <td className="px-5 py-3">{pm.terminal}</td>
                      <td className="px-5 py-3">{pm.operation}</td>
                      <td className="px-5 py-3">
                        <span className="text-xs px-2 py-0.5 rounded bg-green-50 text-green-700 border border-green-200">{pm.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'Vessel Specs' && (
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-6">
                <span>⚓</span> Technical Particulars
              </h3>
              <div className="space-y-3 max-w-2xl">
                {vesselSpecs.map((spec, i)=>(
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">{spec.label}</span>
                    <span className="text-sm font-medium text-gray-900">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Document Preview Modal */}
      {showDocumentPreview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[80vw] h-[80vh] flex flex-col">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-semibold">{showDocumentPreview.name}</h3>
              <button onClick={() => setShowDocumentPreview(null)} className="p-2 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4 bg-gray-100 flex items-center justify-center">
              <div className="text-center">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Document Preview: {showDocumentPreview.name}</p>
                <p className="text-sm text-gray-500 mt-2">PDF/JPG viewer would render here</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit & Add Port Call Panels */}
      {showEditPanel && (
        <div className="absolute inset-y-0 right-0 w-[600px] bg-white shadow-2xl z-50 flex flex-col">
          <div className="flex items-center justify-between p-6 border-b">
            <div>
              <h2 className="text-lg font-semibold">Edit Vessel</h2>
              <p className="text-sm text-gray-500">Review and adjust vessel details</p>
            </div>
            <button onClick={() => setShowEditPanel(false)} className="p-2 hover:bg-gray-100 rounded"><X className="w-5 h-5" /></button>
          </div>
          <div className="flex-1 overflow-auto p-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-4">Vessel Identity</h3>
                <div className="space-y-4">
                  <div><label className="block text-sm font-medium mb-1">Vessel Name*</label><input defaultValue={vessel.name} className="w-full px-3 py-2 border rounded-lg" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-sm font-medium mb-1">IMO Number*</label><input defaultValue={vessel.imo} className="w-full px-3 py-2 border rounded-lg" /></div>
                    <div><label className="block text-sm font-medium mb-1">Year Built</label><input placeholder="e.g. 2012" className="w-full px-3 py-2 border rounded-lg" /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 border-t flex justify-end gap-3">
            <button onClick={() => setShowEditPanel(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save Changes</button>
          </div>
        </div>
      )}

      {showAddPortCallPanel && (
        <div className="absolute inset-y-0 right-0 w-[600px] bg-white shadow-2xl z-50 flex flex-col">
          <div className="flex items-center justify-between p-6 border-b">
            <div>
              <h2 className="text-lg font-semibold">Add Port Call</h2>
              <p className="text-sm text-gray-500">Add port call details for {vessel.name}</p>
            </div>
            <button onClick={() => setShowAddPortCallPanel(false)} className="p-2 hover:bg-gray-100 rounded"><X className="w-5 h-5" /></button>
          </div>
          <div className="flex-1 overflow-auto p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-1">Destination Port*</label>
                <select className="w-full px-3 py-2 border rounded-lg">
                  <option>Select Destination Port</option>
                  <option>Port of Houston</option>
                  <option>Port Arthur</option>
                  <option>Nova Terminal</option>
                  <option>Corpus Christi</option>
                </select>
              </div>
              <div><label className="block text-sm font-medium mb-1">Previous Port*</label><input placeholder="e.g. Houston" className="w-full px-3 py-2 border rounded-lg" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Terminal</label><input placeholder="e.g. Terminal 5" className="w-full px-3 py-2 border rounded-lg" /></div>
                <div>
                  <label className="block text-sm font-medium mb-1">Operation Type*</label>
                  <select className="w-full px-3 py-2 border rounded-lg">
                    <option>Select...</option>
                    <option>Loading</option>
                    <option>Discharging</option>
                    <option>Bunkering</option>
                  </select>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Schedule</h3>
                <div className="space-y-4">
                  <div><label className="block text-sm font-medium mb-1">ETA*</label><input type="datetime-local" className="w-full px-3 py-2 border rounded-lg" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-sm font-medium mb-1">ETB</label><input type="datetime-local" className="w-full px-3 py-2 border rounded-lg" /></div>
                    <div><label className="block text-sm font-medium mb-1">ETD</label><input type="datetime-local" className="w-full px-3 py-2 border rounded-lg" /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 border-t flex justify-end gap-3">
            <button onClick={() => setShowAddPortCallPanel(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save Changes</button>
          </div>
        </div>
      )}
    </div>
  );
}
