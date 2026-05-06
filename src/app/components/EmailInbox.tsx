import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Search, Filter, Plus, Paperclip, ChevronLeft, ChevronRight, X, RefreshCw, Trash2, Ship } from 'lucide-react';

export function EmailInbox() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedFolder, setSelectedFolder] = useState('All');
  const [showFilter, setShowFilter] = useState(false);
  const [showNewEmail, setShowNewEmail] = useState(false);
  const [showAddTags, setShowAddTags] = useState<number | null>(null);
  const [showClassifyPanel, setShowClassifyPanel] = useState<any>(null);
  const [classifyType, setClassifyType] = useState<string>('vessel');
  const [vesselSearch, setVesselSearch] = useState('');
  const [selectedVessel, setSelectedVessel] = useState('');
  const [emails, setEmails] = useState<any[]>([]);

  // Initialize realistic email data
  useEffect(() => {
    const allEmailData = generateRealisticEmails();
    setEmails(allEmailData);
  }, []);

  useEffect(() => {
    if (location.state?.folder) {
      setSelectedFolder(location.state.folder);
    }
  }, [location.state]);

  const generateRealisticEmails = () => {
    const data = [];
    
    // All folder - 25 emails
    for (let i = 1; i <= 25; i++) {
      data.push({
        id: i,
        folder: 'All',
        vessel: i % 3 === 0 ? null : `Vessel ${i}`,
        pc: i % 3 === 0 ? null : `PV-26APR0${String(i).padStart(2, '0')}`,
        from: `sender${i}@port.com`,
        subject: `Port Operation Email ${i} - ${['Loading', 'Discharge', 'Bunkering'][i % 3]}`,
        status: ['Replied', 'Informational', 'Follow Up Needed', 'Action Required'][i % 4],
        tags: [],
        time: `Mon 05/04/2026 ${20 - Math.floor(i / 3)}:${String(i * 2 % 60).padStart(2, '0')}`,
        hasAttachment: i % 5 === 0,
        unread: i <= 5,
        classified: i % 3 !== 0,
        lastUpdated: i % 4 === 0 ? ['Ryan', 'Dylan', 'Sarah'][i % 3] : null,
      });
    }
    
    // Unclassified - 15 emails
    for (let i = 26; i <= 40; i++) {
      data.push({
        id: i,
        folder: 'Unclassified',
        vessel: null,
        pc: null,
        from: `unclass${i}@example.com`,
        subject: `Unclassified Email ${i} - Needs Classification`,
        status: 'Classify',
        tags: [],
        time: `Sun 05/03/2026 ${18 - Math.floor((i-26) / 3)}:${String(i * 3 % 60).padStart(2, '0')}`,
        hasAttachment: false,
        unread: false,
        classified: false,
        classify: true,
        lastUpdated: null,
      });
    }
    
    // Sent - 12 emails
    for (let i = 41; i <= 52; i++) {
      data.push({
        id: i,
        folder: 'Sent',
        vessel: `Vessel ${i - 40}`,
        pc: `PV-26APR0${String(i - 40).padStart(2, '0')}`,
        from: 'ryan@anchor.com',
        subject: `Re: Port Call Update ${i}`,
        status: 'Sent',
        tags: [],
        time: `Sat 05/02/2026 ${16 - Math.floor((i-41) / 3)}:${String(i * 4 % 60).padStart(2, '0')}`,
        hasAttachment: i % 3 === 0,
        unread: false,
        classified: true,
        lastUpdated: 'Ryan',
      });
    }
    
    // Draft - 8 emails
    for (let i = 53; i <= 60; i++) {
      data.push({
        id: i,
        folder: 'Draft',
        vessel: null,
        pc: null,
        from: 'ryan@anchor.com',
        subject: `Draft: Email ${i}`,
        status: 'Draft',
        tags: [],
        time: `Fri 05/01/2026 ${14 - Math.floor((i-53) / 2)}:${String(i * 5 % 60).padStart(2, '0')}`,
        hasAttachment: false,
        unread: false,
        classified: false,
        lastUpdated: null,
      });
    }
    
    // Unread - 18 emails  
    for (let i = 61; i <= 78; i++) {
      data.push({
        id: i,
        folder: 'Unread',
        vessel: i % 2 === 0 ? `Vessel ${i - 60}` : null,
        pc: i % 2 === 0 ? `PV-26APR0${String(i - 60).padStart(2, '0')}` : null,
        from: `sender${i}@port.com`,
        subject: `Unread Email ${i} - Port Operations`,
        status: ['Informational', 'Follow Up Needed'][i % 2],
        tags: [],
        time: `Thu 04/30/2026 ${12 - Math.floor((i-61) / 4)}:${String(i * 2 % 60).padStart(2, '0')}`,
        hasAttachment: i % 4 === 0,
        unread: true,
        classified: i % 2 === 0,
        classify: i % 2 !== 0,
        lastUpdated: i % 3 === 0 ? ['Dylan', 'Sarah', 'Mike'][i % 3] : null,
      });
    }
    
    // Bin - 10 emails (different from All)
    for (let i = 79; i <= 88; i++) {
      data.push({
        id: i,
        folder: 'Bin',
        vessel: null,
        pc: null,
        from: `deleted${i}@example.com`,
        subject: `Deleted Email ${i}`,
        status: null,
        tags: [],
        time: `Wed 04/29/2026 ${10 - Math.floor((i-79) / 3)}:${String(i * 6 % 60).padStart(2, '0')}`,
        hasAttachment: false,
        unread: false,
        classified: false,
        deleted: true,
        lastUpdated: null,
      });
    }
    
    return data;
  };

  const folders = [
    { name: 'All', count: null },
    { name: 'Unclassified', count: emails.filter(e => e.folder === 'Unclassified').length },
    { name: 'Sent', count: null },
    { name: 'Draft', count: emails.filter(e => e.folder === 'Draft').length },
    { name: 'Unread', count: emails.filter(e => e.folder === 'Unread').length },
    { name: 'Bin', count: null },
  ];

  const filteredEmails = emails.filter(e => {
    if (selectedFolder === 'All') return e.folder === 'All';
    return e.folder === selectedFolder;
  });

  const allTags = {
    urgency: ['Action Required', 'Awaiting Reply', 'Informational', 'Follow Up Needed', 'Unread'],
    category: ['Blue', 'Green', 'Orange', 'Purple'],
  };

  const handleApplyTag = (emailId: number, tag: string) => {
    setEmails(prev => prev.map(e => 
      e.id === emailId ? { ...e, tags: [...e.tags, tag] } : e
    ));
    setShowAddTags(null);
  };

  const handleDelete = (emailId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setEmails(prev => prev.filter(email => email.id !== emailId));
  };

  const handleClassify = (email: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setShowClassifyPanel(email);
  };

  const statusColors: {[key: string]: string} = {
    'Replied': 'bg-blue-50 text-blue-700 border-blue-200',
    'Informational': 'bg-blue-50 text-blue-700 border-blue-200',
    'Follow Up Needed': 'bg-amber-50 text-amber-700 border-amber-200',
    'Action Required': 'bg-red-50 text-red-700 border-red-200',
    'Sent': 'bg-gray-50 text-gray-700 border-gray-200',
    'Draft': 'bg-gray-50 text-gray-700 border-gray-200',
  };

  return (
    <div className="flex h-full bg-white relative">
      {/* Left Sidebar */}
      <div className="w-[280px] border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b">
          <button onClick={() => setShowNewEmail(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
            New Email
          </button>
        </div>
        
        <div className="flex-1 overflow-auto">
          <div className="py-2">
            <p className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">EMAILS</p>
            {folders.map((folder) => (
              <button key={folder.name}
                onClick={() => setSelectedFolder(folder.name)}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between ${
                  selectedFolder === folder.name ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700 hover:bg-gray-50'
                }`}>
                <span>{folder.name}</span>
                {folder.count !== null && <span className="text-xs text-gray-500 font-normal">{folder.count}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Quick search (min. 3 chars)"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button onClick={() => setShowFilter(!showFilter)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 flex items-center gap-2">
              <Filter className="w-4 h-4" />
            </button>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>1-{filteredEmails.length} of {filteredEmails.length}</span>
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-gray-100 rounded"><ChevronLeft className="w-4 h-4" /></button>
              <button className="p-1.5 hover:bg-gray-100 rounded"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase">FROM</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase">TAGS</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase">LAST UPDATED</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase">DATE</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredEmails.map((email) => (
                <tr key={email.id} onClick={() => navigate(`/email/${email.id}`, { state: email })}
                  className="hover:bg-gray-50 cursor-pointer">
                  
                  <td className="py-3 pr-4 pl-4 relative">
                    {email.unread && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500" />}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        {email.vessel && <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-700 font-medium">@ {email.vessel}</span>}
                        {email.pc && <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600">{email.pc}</span>}
                        {!email.classified && email.classify && (
                          <button
                            onClick={(e) => { e.stopPropagation(); setShowClassifyPanel(email); }}
                            className="text-xs px-2 py-0.5 rounded bg-red-100 text-red-700 font-medium hover:bg-red-200">
                            Classify
                          </button>
                        )}
                        {email.status && <span className={`text-xs px-2 py-0.5 rounded border font-medium ${statusColors[email.status] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>{email.status}</span>}
                        {email.hasAttachment && <Paperclip className="w-3 h-3 text-gray-400" />}
                      </div>
                      <p className="text-sm font-medium text-gray-900">{email.subject}</p>
                      <p className="text-xs text-gray-500">{email.from}</p>
                    </div>
                  </td>
                  
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      {email.tags.map((tag: string, i: number) => (
                        <span key={i} className="text-xs px-2 py-0.5 rounded bg-purple-100 text-purple-700">{tag}</span>
                      ))}
                      <div className="relative">
                        <button onClick={(e) => { e.stopPropagation(); setShowAddTags(email.id); }}
                          className="text-xs text-blue-600 hover:underline">
                          + Add Tags
                        </button>
                        {showAddTags === email.id && (
                          <div className="absolute left-0 top-full mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-50">
                            <div className="mb-3">
                              <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Urgency</p>
                              <div className="flex flex-wrap gap-2">
                                {allTags.urgency.map(tag => (
                                  <button key={tag} onClick={(e) => { e.stopPropagation(); handleApplyTag(email.id, tag); }}
                                    className="text-xs px-3 py-1.5 rounded border border-gray-300 hover:bg-blue-50">
                                    {tag}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Category</p>
                              <div className="flex flex-wrap gap-2">
                                {allTags.category.map(tag => (
                                  <button key={tag} onClick={(e) => { e.stopPropagation(); handleApplyTag(email.id, tag); }}
                                    className="text-xs px-3 py-1.5 rounded border border-gray-300 hover:bg-blue-50">
                                    {tag}
                                  </button>
                                ))}
                              </div>
                            </div>
                            <button onClick={(e) => { e.stopPropagation(); setShowAddTags(null); }}
                              className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded">
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-4 py-3 text-xs text-gray-500">{email.lastUpdated || '-'}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{email.time}</td>
                  <td className="px-4 py-3">
                    <button onClick={(e) => handleDelete(email.id, e)}
                      className="p-1.5 hover:bg-red-50 rounded text-gray-400 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Classify Panel - matches screenshot design */}
      {showClassifyPanel && (
        <div className="fixed inset-y-0 right-0 w-[480px] bg-white shadow-2xl border-l z-50 flex flex-col">
          {/* Header */}
          <div className="px-5 py-4 border-b flex justify-between items-center">
            <h3 className="font-semibold text-gray-900">Classify Email</h3>
            <div className="flex gap-2">
              <button className="p-1.5 hover:bg-gray-100 rounded text-gray-400">
                <ChevronRight className="w-4 h-4" />
              </button>
              <button onClick={() => setShowClassifyPanel(null)} className="p-1.5 hover:bg-gray-100 rounded">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Email preview */}
          <div className="px-5 py-3 border-b bg-gray-50">
            <div className="flex justify-between items-start gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{showClassifyPanel.subject}</p>
                <p className="text-xs text-gray-500 truncate mt-1">From: {showClassifyPanel.from}</p>
              </div>
              <span className="text-xs text-gray-400 whitespace-nowrap">{showClassifyPanel.time}</span>
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            {/* Classify As tabs */}
            <div className="px-5 py-4 border-b">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">CLASSIFY AS</p>
              <div className="grid grid-cols-5 gap-2">
                {[
                  { id: 'vessel', label: 'Vessel', icon: '🏢' },
                  { id: 'personal', label: 'Personal', icon: '👤' },
                  { id: 'office', label: 'Office', icon: '🏢' },
                  { id: 'weather', label: 'Weather', icon: '☁️' },
                  { id: 'other', label: 'Other', icon: '📋' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setClassifyType(opt.id)}
                    className={`flex flex-col items-center gap-1 p-3 rounded-lg border text-xs ${
                      classifyType === opt.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                    }`}>
                    <span className="text-lg">{opt.icon}</span>
                    <span className="font-medium">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {classifyType === 'vessel' && (
              <>
                {/* Smart Suggest box */}
                <div className="px-5 py-4 border-b">
                  <div className="border-2 border-blue-500 rounded-lg p-4 bg-white">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-blue-600">✨</span>
                        <span className="text-sm font-semibold text-gray-900">Smart Suggest</span>
                      </div>
                      <span className="text-xs text-gray-500">Confidence level: 85%</span>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">
                      A new vessel named <span className="font-semibold">MAERSK CURACAO</span> has been detected. Would you like to create this as a vessel?
                    </p>
                    <button
                      onClick={() => {
                        setShowClassifyPanel(null);
                        navigate('/vessels/add', { state: { fromClassify: true, vesselName: 'MAERSK CURACAO', email: showClassifyPanel } });
                      }}
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
                      Create Vessel
                    </button>
                    <p className="text-xs text-gray-500 mt-3">
                      AI suggestions are reference only. You can still manually choose the final vessel and port call.
                    </p>
                  </div>
                </div>

                {/* Select Vessel */}
                <div className="px-5 py-4">
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">SELECT VESSEL</p>
                    <button
                      onClick={() => {
                        setShowClassifyPanel(null);
                        navigate('/vessels/add', { state: { fromClassify: true, email: showClassifyPanel } });
                      }}
                      className="text-xs text-blue-600 hover:underline font-medium flex items-center gap-1">
                      <Plus className="w-3 h-3" /> Add New Vessel
                    </button>
                  </div>

                  <div className="relative mb-3">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={vesselSearch}
                      onChange={(e) => setVesselSearch(e.target.value)}
                      placeholder="Search vessels..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>

                  <div className="space-y-1">
                    {[
                      { name: 'STI Alexis', port: 'Port of Corpus Christi' },
                      { name: 'NAVIG8 PRESTIGE JKB', port: 'Port Of Houston' },
                      { name: 'Taga', port: 'Port of Corpus Christi' },
                      { name: 'ANDROMEDA', port: 'Port of Corpus Christi' },
                      { name: 'EAGLE BINTULU', port: 'Port Of Houston' },
                      { name: 'FRONT VOSSO', port: 'Port Of Houston' },
                      { name: 'Gas Planet', port: 'Port Of Houston' },
                      { name: 'BERING GAS', port: 'Port Of Houston' },
                    ]
                      .filter(v => v.name.toLowerCase().includes(vesselSearch.toLowerCase()))
                      .map((v) => (
                        <button
                          key={v.name}
                          onClick={() => setSelectedVessel(v.name)}
                          className={`w-full flex items-center justify-between p-3 rounded-lg border text-left ${
                            selectedVessel === v.name ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'
                          }`}>
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center flex-shrink-0">
                              <Ship className="w-4 h-4 text-gray-500" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">{v.name}</p>
                              <p className="text-xs text-gray-500 truncate">{v.port}</p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        </button>
                      ))}
                  </div>
                </div>
              </>
            )}

            {classifyType !== 'vessel' && (
              <div className="px-5 py-8 text-center text-sm text-gray-500">
                {classifyType === 'personal' && 'This email will be marked as Personal.'}
                {classifyType === 'office' && 'This email will be marked as Office correspondence.'}
                {classifyType === 'weather' && 'This email will be marked as Weather-related.'}
                {classifyType === 'other' && 'This email will be marked as Other.'}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 border-t flex justify-between gap-3">
            <button
              onClick={() => setShowClassifyPanel(null)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              Cancel
            </button>
            <button
              onClick={() => {
                setEmails(prev => prev.map(e => e.id === showClassifyPanel.id ? { ...e, classified: true, classify: false, vessel: selectedVessel || e.vessel } : e));
                setShowClassifyPanel(null);
                setSelectedVessel('');
                setClassifyType('vessel');
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
              Save Classification
            </button>
          </div>
        </div>
      )}

      {/* New Email Modal - polished compose */}
      {showNewEmail && (
        <div className="fixed inset-0 bg-black/40 flex items-end justify-end z-50 p-6">
          <div className="bg-white rounded-lg w-[640px] h-[640px] flex flex-col shadow-2xl border">
            <div className="px-5 py-3 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
              <h3 className="font-semibold text-sm">New Message</h3>
              <button onClick={() => setShowNewEmail(false)} className="p-1.5 hover:bg-gray-200 rounded">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-5 py-2 border-b">
              <div className="flex items-center gap-2 py-1.5 border-b border-gray-100">
                <span className="text-xs text-gray-500 w-12">From:</span>
                <span className="text-sm">ryan@anchor.com</span>
              </div>
              <div className="flex items-center gap-2 py-1.5 border-b border-gray-100">
                <span className="text-xs text-gray-500 w-12">To:</span>
                <input type="text" placeholder="recipient@example.com" className="flex-1 text-sm focus:outline-none" />
                <button className="text-xs text-blue-600 hover:underline">Cc</button>
                <button className="text-xs text-blue-600 hover:underline">Bcc</button>
              </div>
              <div className="flex items-center gap-2 py-1.5">
                <span className="text-xs text-gray-500 w-12">Subject:</span>
                <input type="text" placeholder="Email subject" className="flex-1 text-sm focus:outline-none" />
              </div>
            </div>
            <div className="flex-1 overflow-auto px-5 py-3">
              <textarea rows={16} placeholder="Write your message..." className="w-full text-sm focus:outline-none resize-none" />
            </div>
            <div className="px-5 py-3 border-t flex justify-between items-center bg-gray-50 rounded-b-lg">
              <div className="flex gap-2">
                <button className="p-1.5 hover:bg-gray-200 rounded text-gray-600" title="Attach file">
                  <Paperclip className="w-4 h-4" />
                </button>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setShowNewEmail(false)} className="px-4 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-100">Save Draft</button>
                <button onClick={() => { setShowNewEmail(false); }} className="px-5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Send</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
