import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft, X, Plus, Download, Reply, ReplyAll, Forward } from 'lucide-react';

export function EmailDetail() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [showReply, setShowReply] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [showAddTags, setShowAddTags] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isGeneratingReply, setIsGeneratingReply] = useState(false);

  const email = state || {
    id: 1,
    vessel: 'Seaways Bonita',
    pc: 'PV-26APR017',
    from: 'cbchan@operations.com',
    subject: 'M/T SEAWAYS BONITA V.01 / BUNKERING BOLIVAR ROADS / UPDATE MESSAGE',
    body: 'Good afternoon,\n\nPlease note the following bunker operation timeline:\n\n2225 hrs - COMPLETED BUNKERING\n2354 hrs - BUNKER HOSES DISCONNECTED\nAPR 21, 2026\n0042 hrs - BUNKER BARGE AWEIGH\n0042-1924 hrs - AWAITING PILOT FOR SHIFTING\n1924 hrs - PILOT ON BOARD – SHIFT VSL TO LAYBERTH\n1948 hrs - ANCHOR AWEIGH\n\nVessel proceeding to anchorage for next operation.\n\nBest regards,\nPort Operations',
    time: 'Mon 05/04/2026 21:14',
    status: 'Replied',
    tags: [],
    attachments: [{ name: 'bunker_statement.pdf', size: '156 KB' }],
    classified: true,
  };

  const allTags = {
    urgency: ['Action Required', 'Awaiting Reply', 'Informational', 'Follow Up Needed', 'Unread'],
    category: ['Blue', 'Green', 'Orange', 'Purple'],
  };

  const generateAIReply = async (type: string) => {
    setIsGeneratingReply(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let aiDraft = '';
    
    if (type === 'reply' || type === 'replyAll') {
      aiDraft = `Dear Team,\n\nThank you for the update on M/T SEAWAYS BONITA bunkering operations at Bolivar Roads.\n\nWe acknowledge receipt of the timeline and confirm all stages completed successfully. The vessel's shift to layberth has been noted in our system.\n\nPlease keep us updated on the next operation schedule.\n\nBest regards,\nRyan\nANCHOR Operations\nryan@anchor.com`;
    } else {
      aiDraft = `\n\n---------- Forwarded message ----------\nFrom: ${email.from}\nDate: ${email.time}\nSubject: ${email.subject}\n\n${email.body}`;
    }
    
    setReplyText(aiDraft);
    setIsGeneratingReply(false);
  };

  const handleReply = (type: string) => {
    setShowReply(type);
    generateAIReply(type);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  return (
    <div className="flex h-full bg-white">
      {/* Left Sidebar */}
      <div className="w-[320px] border-r flex flex-col">
        <div className="p-4 border-b">
          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">New Email</button>
        </div>
        <div className="flex-1 overflow-auto">
          {[1,2,3,4,5].map(i=>(
            <div key={i} className={`px-4 py-3 border-b hover:bg-gray-50 cursor-pointer ${i===1?'bg-blue-50':''}`}>
              <p className="text-sm font-medium mb-1">Port Operation Email {i}</p>
              <p className="text-xs text-gray-500">operations@port.com</p>
              <p className="text-xs text-gray-400 mt-1">Today 10:3{i}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/emails')} className="p-2 hover:bg-gray-100 rounded"><ArrowLeft className="w-4 h-4" /></button>
            <h1 className="text-base font-semibold line-clamp-1">{email.subject}</h1>
          </div>
          <button onClick={() => navigate('/emails')} className="p-2 hover:bg-gray-100 rounded"><X className="w-4 h-4" /></button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-3xl mx-auto space-y-4">
            {/* Tags - Only show if not classified or if tags exist */}
            <div className="flex items-center gap-2 flex-wrap">
              {email.status && <span className="text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">{email.status}</span>}
              {selectedTags.map(tag => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700 flex items-center gap-1">
                  {tag}
                  <button onClick={() => toggleTag(tag)} className="hover:text-red-600">×</button>
                </span>
              ))}
              <button onClick={() => setShowAddTags(!showAddTags)} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                <Plus className="w-3 h-3" /> Add Tags
              </button>
            </div>

            {showAddTags && (
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Urgency</p>
                  <div className="flex flex-wrap gap-2">
                    {allTags.urgency.map(tag => (
                      <button key={tag} onClick={() => toggleTag(tag)}
                        className={`text-xs px-3 py-1.5 rounded border ${selectedTags.includes(tag) ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-gray-300 hover:bg-gray-50'}`}>
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Category</p>
                  <div className="flex flex-wrap gap-2">
                    {allTags.category.map(tag => (
                      <button key={tag} onClick={() => toggleTag(tag)}
                        className={`text-xs px-3 py-1.5 rounded border ${selectedTags.includes(tag) ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-gray-300 hover:bg-gray-50'}`}>
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Sender */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold">M</div>
              <div className="flex-1">
                <p className="text-sm font-semibold">{email.from}</p>
                <p className="text-xs text-gray-500 mt-1"><span className="font-medium">To:</span> ryan@anchor.com</p>
                <p className="text-xs text-gray-500">{email.time}</p>
              </div>
            </div>

            {/* Body */}
            <div className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">{email.body}</div>

            {/* Attachments */}
            {email.attachments && email.attachments.length > 0 && (
              <div className="border-t pt-4">
                <p className="text-xs font-semibold text-gray-600 uppercase mb-3">Attachments ({email.attachments.length})</p>
                <div className="grid grid-cols-2 gap-3">
                  {email.attachments.map((att, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div>
                        <p className="text-sm font-medium">{att.name}</p>
                        <p className="text-xs text-gray-500">{att.size}</p>
                      </div>
                      <Download className="w-4 h-4 text-gray-600" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reply Buttons */}
            {!showReply && (
              <div className="flex gap-3 pt-4 border-t">
                <button onClick={() => handleReply('reply')} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm flex items-center gap-2">
                  <Reply className="w-4 h-4" /> Reply
                </button>
                <button onClick={() => handleReply('replyAll')} className="px-4 py-2 border rounded-lg text-sm flex items-center gap-2">
                  <ReplyAll className="w-4 h-4" /> Reply All
                </button>
                <button onClick={() => handleReply('forward')} className="px-4 py-2 border rounded-lg text-sm flex items-center gap-2">
                  <Forward className="w-4 h-4" /> Forward
                </button>
              </div>
            )}

            {/* Reply Composer */}
            {showReply && (
              <div className="border-t pt-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-medium">
                    {showReply === 'reply' && `Reply to ${email.from}`}
                    {showReply === 'replyAll' && `Reply to all`}
                    {showReply === 'forward' && `Forward`}
                  </p>
                  {isGeneratingReply && <span className="text-xs text-blue-600">✨ Generating AI reply...</span>}
                </div>
                
                {showReply !== 'forward' && (
                  <div className="text-xs text-gray-500 mb-3">
                    <span className="font-medium">To:</span> {email.from}
                  </div>
                )}
                {showReply === 'forward' && (
                  <input type="text" placeholder="To:" className="w-full px-3 py-2 border rounded-lg text-sm mb-2" />
                )}
                
                <div className="border rounded-lg">
                  <div className="border-b p-2 flex gap-2">
                    <button className="px-2 py-1 hover:bg-gray-100 rounded text-sm font-bold">B</button>
                    <button className="px-2 py-1 hover:bg-gray-100 rounded text-sm italic">I</button>
                    <button className="px-2 py-1 hover:bg-gray-100 rounded text-sm underline">U</button>
                  </div>
                  <textarea 
                    value={replyText} 
                    onChange={(e) => setReplyText(e.target.value)} 
                    rows={12} 
                    placeholder={isGeneratingReply ? "Generating AI-powered reply..." : "Type your message here..."}
                    className="w-full px-3 py-2 text-sm focus:outline-none" 
                    disabled={isGeneratingReply}
                  />
                </div>
                
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-gray-400">Draft auto-saved • AI-generated reply</span>
                  <div className="flex gap-2">
                    <button onClick={() => setShowReply(null)} className="px-4 py-2 border rounded-lg text-sm">Discard</button>
                    <button onClick={() => setShowReply(null)} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
