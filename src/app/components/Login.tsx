import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div
        className="w-[400px] flex-shrink-0 flex flex-col p-10 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #1a0808 0%, #2d0a14 40%, #1a1020 70%, #0f0f1e 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 25% 65%, rgba(120,20,40,0.35) 0%, transparent 55%)' }} />
        
        {/* Logo with Anchor Symbol */}
        <div className="relative z-10 bg-white rounded-xl px-5 py-3 w-fit mb-10 flex items-center gap-3">
          <div className="w-9 h-9 bg-[#2563eb] rounded-lg flex items-center justify-center flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="5" r="3"/>
              <line x1="12" y1="22" x2="12" y2="8"/>
              <path d="M5 12H2a10 10 0 0 0 20 0h-3"/>
            </svg>
          </div>
          <div className="text-gray-900 font-bold text-base tracking-wide">A.N.C.H.O.R</div>
        </div>
        
        <div className="relative z-10 flex-1 flex flex-col">
          <h1 className="text-3xl font-bold leading-snug mb-10">Streamline Your Port<br />Operations</h1>
          <div className="space-y-5 mb-12">
            {['Email to Operations, Instantly','Centralized Port Call Management','Real-Time Vessel Visibility'].map((f) => (
              <div key={f} className="flex items-center gap-4">
                <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0" style={{ borderColor: 'rgba(255,255,255,0.35)' }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.72)' }}>{f}</span>
              </div>
            ))}
          </div>
          
          {/* Mini preview */}
          <div className="rounded-lg overflow-hidden border border-white/10 opacity-40 mt-auto">
            <div className="bg-[#f5f5f4] p-3">
              <div className="bg-[#1a1a1a] h-5 rounded mb-2" />
              <div className="grid grid-cols-4 gap-1.5 mb-2">
                {['20','3','6','20'].map((n,i) => (
                  <div key={i} className="bg-white rounded p-1.5 text-center">
                    <div className="text-[10px] font-bold text-gray-800">{n}</div>
                    <div className="text-[7px] text-gray-400">vessels</div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded p-2">
                <div className="text-[9px] font-semibold text-gray-700 mb-1">Good morning, Ryan</div>
                <div className="h-1.5 bg-gray-100 rounded w-3/4" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 bg-white flex items-center justify-center p-12">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">Sign In to your account</h2>
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email ID"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-transparent pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={!isFormValid}
              className={`w-full py-2.5 rounded-lg text-sm font-medium transition-all ${isFormValid ? 'bg-[#2563eb] text-white hover:bg-[#1e40af]' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
              Login
            </button>
          </form>
          <div className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center">Demo: use any email and password to sign in</p>
          </div>
        </div>
      </div>
    </div>
  );
}
