
import React, { useState, useEffect } from 'react';
import { AppRoute, MoodEntry, UserProfile } from './types';
import Navigation from './components/Navigation';
import MoodTracker from './components/MoodTracker';
import ChatInterface from './components/ChatInterface';
import { ICONS, SUGGESTED_RESOURCES, MOOD_DATA } from './constants';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { analyzeMoodHistory } from './services/geminiService';

const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(AppRoute.DASHBOARD);
  const [moods, setMoods] = useState<MoodEntry[]>([]);
  const [insight, setInsight] = useState<string>("Welcome back! Start your day by checking in.");
  const [user] = useState<UserProfile>({
    name: 'Alex',
    university: 'State University',
    streak: 5
  });

  useEffect(() => {
    const savedMoods = localStorage.getItem('mindcampus_moods');
    if (savedMoods) {
      setMoods(JSON.parse(savedMoods));
    }
  }, []);

  const saveMood = async (entry: MoodEntry) => {
    const newMoods = [entry, ...moods];
    setMoods(newMoods);
    localStorage.setItem('mindcampus_moods', JSON.stringify(newMoods));
    
    // Generate AI Insight
    const recentMoods = newMoods.slice(0, 5);
    const aiInsight = await analyzeMoodHistory(recentMoods);
    setInsight(aiInsight || insight);
    
    // Switch to dashboard to see results
    setRoute(AppRoute.DASHBOARD);
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Hi, {user.name}! 👋</h1>
          <p className="text-slate-500">Here's a look at your wellness journey.</p>
        </div>
        <div className="flex space-x-2">
          <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-200 flex items-center space-x-2">
            <span className="text-orange-500 font-bold">🔥 {user.streak}</span>
            <span className="text-xs font-medium text-slate-400">Streak</span>
          </div>
        </div>
      </header>

      {/* Hero Insight Card */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <h3 className="text-indigo-100 uppercase tracking-widest text-xs font-bold mb-2">Today's Insight</h3>
          <p className="text-xl font-medium leading-relaxed mb-6">"{insight}"</p>
          <button 
            onClick={() => setRoute(AppRoute.CHAT)}
            className="bg-white text-indigo-600 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors"
          >
            Talk to Lumina
          </button>
        </div>
        <div className="absolute right-[-20px] top-[-20px] w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute left-[40%] bottom-[-40px] w-48 h-48 bg-sky-400 rounded-full opacity-10 blur-2xl"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mood Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center">
            <ICONS.Mood className="w-5 h-5 mr-2 text-indigo-500" />
            Mood Trends
          </h3>
          <div className="h-[250px]">
            {moods.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={moods.slice().reverse()}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="timestamp" 
                    tickFormatter={(unix) => new Date(unix).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                    stroke="#94a3b8"
                    fontSize={12}
                  />
                  <YAxis domain={[1, 5]} ticks={[1,2,3,4,5]} stroke="#94a3b8" fontSize={12} />
                  <Tooltip 
                    labelFormatter={(label) => new Date(label).toLocaleString()}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#4f46e5" 
                    strokeWidth={3} 
                    dot={{ fill: '#4f46e5', strokeWidth: 2, r: 4 }} 
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <p>No data yet. Log your first mood!</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions / Recent */}
        <div className="space-y-6">
          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl">
            <h3 className="font-bold text-emerald-800 mb-4">Quick Check-in</h3>
            <button 
              onClick={() => setRoute(AppRoute.MOOD)}
              className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold text-sm shadow-md hover:bg-emerald-700 transition-colors"
            >
              How are you now?
            </button>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4">Recommended for You</h3>
            <div className="space-y-4">
              {SUGGESTED_RESOURCES.slice(0, 2).map(r => (
                <div key={r.id} className="flex space-x-3 items-center group cursor-pointer">
                  <div className="w-12 h-12 rounded-lg bg-slate-100 flex-shrink-0">
                    <img src={r.thumbnail} alt="" className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-indigo-600 uppercase mb-0.5">{r.category}</p>
                    <p className="text-sm font-semibold text-slate-700 line-clamp-1 group-hover:text-indigo-600 transition-colors">{r.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Wellness Library</h1>
        <p className="text-slate-500">Curated resources to support your academic and personal life.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {SUGGESTED_RESOURCES.map((r) => (
          <div key={r.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
            <div className="h-40 bg-slate-200 relative">
              <img src={r.thumbnail} alt={r.title} className="w-full h-full object-cover" />
              <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm">
                {r.duration}
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="bg-indigo-50 text-indigo-600 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                  {r.category}
                </span>
                <span className="text-[10px] text-slate-400 capitalize">{r.type}</span>
              </div>
              <h3 className="font-bold text-slate-800 leading-tight group-hover:text-indigo-600 transition-colors">
                {r.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row min-h-screen gradient-bg">
      <Navigation currentRoute={route} setRoute={setRoute} />
      
      <main className="flex-1 p-4 md:p-8 lg:p-12 pb-24 md:pb-8">
        <div className="max-w-6xl mx-auto">
          {route === AppRoute.DASHBOARD && renderDashboard()}
          {route === AppRoute.CHAT && <ChatInterface />}
          {route === AppRoute.MOOD && (
            <div className="max-w-xl mx-auto">
              <MoodTracker onSave={saveMood} />
            </div>
          )}
          {route === AppRoute.RESOURCES && renderResources()}
          {route === AppRoute.SETTINGS && (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h1 className="text-2xl font-bold text-slate-800 mb-6">Settings</h1>
              <div className="space-y-6">
                <section>
                  <h3 className="font-semibold text-slate-700 mb-2">Account Profile</h3>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-800">{user.name}</p>
                      <p className="text-sm text-slate-500">{user.university}</p>
                    </div>
                    <button className="text-indigo-600 text-sm font-semibold">Edit</button>
                  </div>
                </section>
                <section>
                  <h3 className="font-semibold text-slate-700 mb-2">Data Management</h3>
                  <button 
                    onClick={() => {
                      localStorage.removeItem('mindcampus_moods');
                      setMoods([]);
                      alert('Data cleared successfully.');
                    }}
                    className="text-rose-600 text-sm font-semibold border border-rose-200 px-4 py-2 rounded-lg hover:bg-rose-50"
                  >
                    Clear All Mood History
                  </button>
                </section>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
