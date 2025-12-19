
import React from 'react';
import { AppRoute } from '../types';
import { ICONS } from '../constants';

interface NavProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
}

const Navigation: React.FC<NavProps> = ({ currentRoute, setRoute }) => {
  const navItems = [
    { id: AppRoute.DASHBOARD, icon: ICONS.Dashboard, label: 'Dashboard' },
    { id: AppRoute.CHAT, icon: ICONS.Chat, label: 'Lumina AI' },
    { id: AppRoute.MOOD, icon: ICONS.Mood, label: 'Mood Track' },
    { id: AppRoute.RESOURCES, icon: ICONS.Resources, label: 'Resources' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0">
        <div className="p-6">
          <div className="flex items-center space-x-2 text-indigo-600 mb-8">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">M</span>
            </div>
            <span className="text-xl font-bold tracking-tight">MindCampus</span>
          </div>
          
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setRoute(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  currentRoute === item.id 
                    ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="mt-auto p-6 space-y-4">
          <button 
            onClick={() => setRoute(AppRoute.SETTINGS)}
            className="flex items-center space-x-3 text-slate-500 hover:text-slate-700 px-4 py-2"
          >
            <ICONS.Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
          
          <div className="bg-rose-50 p-4 rounded-xl border border-rose-100">
            <p className="text-xs font-semibold text-rose-800 uppercase tracking-wider mb-1">Emergency</p>
            <p className="text-sm text-rose-600 mb-3">Feeling overwhelmed? Help is available 24/7.</p>
            <button className="w-full bg-rose-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-rose-700 transition-colors">
              Get Help Now
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center py-2 px-4 z-50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setRoute(item.id)}
            className={`flex flex-col items-center p-2 space-y-1 ${
              currentRoute === item.id ? 'text-indigo-600' : 'text-slate-400'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};

export default Navigation;
