import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, List, Map as MapIcon, FileText, Shield, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext'; // Import the Auth hook!

const NavItem = ({ to, icon: Icon, label, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
      active 
        ? 'bg-blue-500/15 text-emerald-400 border border-blue-500/30 font-semibold' 
        : 'text-slate-300 hover:bg-white/5 hover:text-white'
    }`}
  >
    <Icon size={17} />
    <span>{label}</span>
  </Link>
);

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Pull the real user and logout function from our AuthContext
  const { user, logout } = useAuth(); 

  const handleLogout = async () => {
    // 1. First, immediately navigate them to the public Home page
    navigate('/'); 
    
    // 2. Then kill the session in the background
    await logout();
  };

  // Safety check: if user hasn't loaded yet, don't crash
  if (!user) return null;

  return (
    <div className="min-h-screen glass-bg text-slate-100 font-sans">
      {/* Top Navigation Bar */}
      <header className="bg-[#06090f]/80 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            
            {/* Logo and Nav Links */}
            <div className="flex items-center gap-8">
              <Link to="/dashboard" className="flex items-center gap-2.5">
                <div className="bg-gradient-to-br from-blue-600 to-emerald-600 p-1.5 rounded-lg border border-white/15">
                  <FileText className="text-white" size={18} />
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-lg font-bold text-white tracking-tight">Civora</span>
                  <span className="text-[11px] font-medium text-slate-400">(Developed by Ahzam)</span>
                </div>
              </Link>

              <nav className="hidden md:flex items-center gap-1">
                {/* 🟢 ONLY SHOW TO REGULAR CITIZENS (Non-Admins) */}
                {!user.is_staff && (
                  <>
                    <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" active={location.pathname === '/dashboard'} />
                    <NavItem to="/report-issue" icon={PlusCircle} label="Report Issue" active={location.pathname === '/report-issue'} />
                    <NavItem to="/my-reports" icon={FileText} label="My Reports" active={location.pathname === '/my-reports'} />
                  </>
                )}

                {/* 🔵 SHOW TO EVERYONE (Citizens and Admins) */}
                <NavItem to="/issues" icon={List} label="All Issues" active={location.pathname === '/issues'} />
                <NavItem to="/map" icon={MapIcon} label="Issue Map" active={location.pathname === '/map'} />
                
                {/* 🔴 ONLY SHOW TO ADMINS */}
                {user.is_staff && (
                  <NavItem to="/admin-panel" icon={Shield} label="Admin Panel" active={location.pathname === '/admin-panel'} />
                )}
              </nav>
            </div>

            {/* User Profile & Logout */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                <div className="w-8 h-8 bg-blue-500/20 border border-blue-500/30 rounded-full flex items-center justify-center text-blue-300 font-bold text-sm uppercase">
                  {/* Grabs the first letter of the real username */}
                  {user.username ? user.username.charAt(0) : '?'}
                </div>
                <span className="text-sm font-medium text-slate-200 hidden sm:block">
                  {user.username}
                </span>
              </div>
              
              <button 
                onClick={handleLogout}
                className="text-slate-400 hover:text-red-400 p-2 rounded-md hover:bg-red-500/10 transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;