import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { Grid2X2, Ship, Mail, Search, Volume2, VolumeX, MapPin, ChevronDown, LogOut, Menu, ChevronLeft, ChevronRight } from 'lucide-react';

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notificationOn, setNotificationOn] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState('Houston');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const locations = ['Houston', 'Corpus Christi', 'Port Operations'];

  const navItems = [
    { path: '/dashboard', icon: Grid2X2, label: 'Dashboard' },
    { path: '/vessels', icon: Ship, label: 'Vessels' },
    { path: '/emails', icon: Mail, label: 'Inbox' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`bg-[#1a1a1a] transition-all duration-300 flex flex-col ${sidebarCollapsed ? 'w-[72px]' : 'w-[240px]'}`}>
        {/* Logo Section */}
        <div className="px-4 py-4 border-b border-gray-800">
          <div className="flex items-center justify-between mb-2">
            {!sidebarCollapsed ? (
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">⚓</span>
                </div>
                <div className="flex-1">
                  <h1 className="text-white text-base font-semibold tracking-wider" style={{ letterSpacing: '0.15em' }}>
                    A.N.C.H.O.R
                  </h1>
                </div>
              </div>
            ) : (
              <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center mx-auto">
                <span className="text-white text-xl">⚓</span>
              </div>
            )}
            <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1.5 hover:bg-gray-800 rounded transition-colors flex-shrink-0">
              {sidebarCollapsed ? <ChevronRight className="w-4 h-4 text-gray-400" /> : <ChevronLeft className="w-4 h-4 text-gray-400" />}
            </button>
          </div>
          {!sidebarCollapsed && (
            <p className="text-[10px] text-gray-400 leading-relaxed pl-12">
              Agent Network for Coordination,<br />
              Harbor Operations & Risk
            </p>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 py-4">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <button key={item.path} onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg mb-2 transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-gray-800">
          <button onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {!sidebarCollapsed && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="5" r="3"/>
                  <line x1="12" y1="22" x2="12" y2="8"/>
                  <path d="M5 12H2a10 10 0 0 0 20 0h-3"/>
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-900" style={{ letterSpacing: '0.1em' }}>A.N.C.H.O.R</span>
            </div>

            <div className="relative">
              <button onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-700">{selectedLocation}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
              {showLocationDropdown && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border py-1 z-50">
                  {locations.map((loc) => (
                    <button key={loc} onClick={() => { setSelectedLocation(loc); setShowLocationDropdown(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${selectedLocation === loc ? 'text-blue-600 bg-blue-50' : 'text-gray-700'}`}>
                      {loc}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Center Search */}
          <div className="flex-1 max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Search vessels, emails, port calls, documents..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification Toggle */}
            <button onClick={() => setNotificationOn(!notificationOn)} className="relative p-2 hover:bg-gray-100 rounded-lg">
              {notificationOn ? (
                <>
                  <Volume2 className="w-5 h-5 text-gray-600" />
                  <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                </>
              ) : (
                <VolumeX className="w-5 h-5 text-gray-400" />
              )}
            </button>

            {/* Profile */}
            <div className="relative">
              <button onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center gap-2 hover:bg-gray-50 rounded-lg p-1">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center relative">
                  <span className="text-white text-sm font-semibold">R</span>
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900">Ryan</p>
                  <p className="text-xs text-gray-500">Agent</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
              {showProfileDropdown && (
                <div className="absolute top-full right-0 mt-1 w-64 bg-white rounded-lg shadow-lg border py-2 z-50">
                  <div className="px-4 py-3 border-b">
                    <p className="text-sm font-medium text-gray-900">Ryan</p>
                    <p className="text-xs text-gray-500 mt-1">ryan@anchor.com</p>
                    <p className="text-xs text-gray-400 mt-1">Agent</p>
                  </div>
                  <button onClick={() => navigate('/')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
