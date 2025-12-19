
import React, { useState } from 'react';
import { MOOD_DATA } from '../constants';
import { MoodEntry } from '../types';

interface MoodTrackerProps {
  onSave: (entry: MoodEntry) => void;
}

const MoodTracker: React.FC<MoodTrackerProps> = ({ onSave }) => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  const availableTags = ['Study', 'Social', 'Sleep', 'Exercise', 'Food', 'Work', 'Family'];

  const toggleTag = (tag: string) => {
    setTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const handleSave = () => {
    if (selectedMood === null) return;
    
    onSave({
      id: Date.now().toString(),
      value: selectedMood,
      note,
      tags,
      timestamp: Date.now(),
    });

    setSelectedMood(null);
    setNote('');
    setTags([]);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold text-slate-800 mb-1">How are you feeling?</h2>
      <p className="text-slate-500 text-sm mb-6">Take a moment to check in with yourself.</p>

      <div className="grid grid-cols-5 gap-3 mb-8">
        {MOOD_DATA.map((mood) => (
          <button
            key={mood.value}
            onClick={() => setSelectedMood(mood.value)}
            className={`flex flex-col items-center p-4 rounded-2xl transition-all duration-200 border-2 ${
              selectedMood === mood.value 
                ? `${mood.bg} border-indigo-500` 
                : 'border-transparent bg-slate-50 hover:bg-slate-100'
            }`}
          >
            <span className="text-3xl mb-2">
              {mood.value === 1 ? '😢' : mood.value === 2 ? '😔' : mood.value === 3 ? '😐' : mood.value === 4 ? '😊' : '🌟'}
            </span>
            <span className={`text-[10px] font-bold uppercase tracking-wider ${mood.color}`}>
              {mood.label}
            </span>
          </button>
        ))}
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">What's influencing your mood?</label>
        <div className="flex flex-wrap gap-2">
          {availableTags.map(tag => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                tags.includes(tag) 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Optional Notes</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write down any thoughts..."
          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[100px]"
        />
      </div>

      <button
        disabled={selectedMood === null}
        onClick={handleSave}
        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
      >
        Save Check-in
      </button>
    </div>
  );
};

export default MoodTracker;
