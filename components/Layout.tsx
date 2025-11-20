import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { Home, Heart, MessageCircle, User, LogOut, Sun, Moon, Radio } from 'lucide-react';
import { Button } from './ui/Button';

const Layout = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
          isActive
            ? 'bg-cyber-neon/20 text-cyber-neon dark:text-cyber-neon border-r-4 border-cyber-neon'
            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
        }`
      }
    >
      <Icon size={20} />
      <span className="font-bold">{label}</span>
    </NavLink>
  );

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50 dark:bg-cyber-dark overflow-hidden">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-cyber-surface border-b md:border-r border-gray-200 dark:border-gray-800 flex flex-col z-20">
        <div className="p-6 flex items-center justify-between">
          <h1 className="text-2xl font-cyber font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyber-pink to-cyber-neon">
            APD
          </h1>
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10">
            {theme === 'dark' ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-cyber-surface" />}
          </button>
        </div>

        <nav className="flex-1 px-2 space-y-2 overflow-y-auto">
          <NavItem to="/app/feed" icon={Home} label="Scroll of Destiny" />
          <NavItem to="/app/matches" icon={Heart} label="Crossed Paths" />
          <NavItem to="/app/dorm" icon={User} label="Dorm Room" />
          <div className="pt-4 px-4">
             <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-xl p-3 text-xs text-white mb-4 border border-white/10">
                <div className="flex items-center mb-1 text-cyber-neon font-bold">
                   <Radio size={12} className="mr-1 animate-pulse" /> Guild: Mecha
                </div>
                <p className="opacity-70">Active raid tonight at 8PM!</p>
             </div>
          </div>
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <div className="flex items-center space-x-3 mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyber-neon to-cyber-pink" />
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate dark:text-white">{user?.name}</p>
              <p className="text-xs text-gray-500 truncate">Lvl {user?.level || 1} • {user?.archetypeId}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full justify-start" onClick={handleLogout}>
            <LogOut size={16} className="mr-2" /> Log Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden relative">
        <div className="h-full w-full overflow-y-auto cyber-scroll p-4 md:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;