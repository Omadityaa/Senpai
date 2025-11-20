import React from 'react';
import { MOCK_USERS } from '../constants';
import { ArchetypeAvatar } from '../components/ArchetypeAvatar';
import { CompatibilityRadar } from '../components/CompatibilityRadar';
import { Button } from '../components/ui/Button';
import { Heart, X, Play, MessageCircle } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';

const ProfileCard = ({ profile, onInteract }: { profile: any, onInteract: (type: 'like' | 'pass') => void }) => {
  const { user } = useUser();

  return (
    <div className="bg-white dark:bg-cyber-surface rounded-3xl shadow-2xl overflow-hidden mb-8 border border-gray-100 dark:border-gray-800 max-w-md mx-auto transform transition-all hover:scale-[1.01]">
      <div className="relative h-96 bg-gradient-to-b from-gray-200 to-gray-100 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center p-8">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyber-neon via-transparent to-transparent" />
        
        <ArchetypeAvatar 
          archetypeId={profile.archetypeId} 
          hairColor={profile.avatarConfig.hairColor} 
          outfitColor={profile.avatarConfig.outfitColor}
          className="w-64 h-64 shadow-2xl" // Bigger in feed
        />
        
        <div className="absolute bottom-4 right-4">
          <Button variant="secondary" size="sm" className="rounded-full opacity-80 hover:opacity-100">
            <Play size={16} className="mr-1" /> Voice Intro
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold font-cyber">{profile.name}</h2>
            <p className="text-cyber-pink text-sm font-bold uppercase tracking-widest">{profile.archetypeId}</p>
          </div>
          <div className="bg-cyber-dark/50 px-3 py-1 rounded border border-cyber-neon/30">
            <span className="text-cyber-neon font-mono">Lvl {profile.level}</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 italic">"{profile.bio}"</p>

        <div className="flex flex-wrap gap-2">
          {profile.tags.map((tag: string) => (
            <span key={tag} className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10">
              {tag}
            </span>
          ))}
        </div>

        {/* Prompts */}
        <div className="space-y-3">
          {profile.prompts.map((p: any, i: number) => (
            <div key={i} className="bg-gray-50 dark:bg-black/20 p-3 rounded-lg">
              <p className="text-xs uppercase text-gray-500 mb-1">{p.question}</p>
              <p className="font-medium">{p.answer}</p>
            </div>
          ))}
        </div>

        {/* Compatibility Radar */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
          <p className="text-center text-sm text-gray-500 mb-2">Compatibility Sync</p>
          {user && <CompatibilityRadar stats={user.stats} compareStats={profile.stats} />}
        </div>
      </div>

      {/* Actions */}
      <div className="p-6 pt-0 flex justify-center space-x-6">
        <button 
          onClick={() => onInteract('pass')}
          className="p-4 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-red-100 hover:text-red-500 transition-colors shadow-lg"
        >
          <X size={32} />
        </button>
        <button 
          onClick={() => onInteract('like')}
          className="p-4 rounded-full bg-cyber-neon text-black hover:bg-cyan-300 hover:scale-110 transition-all shadow-[0_0_20px_rgba(0,243,255,0.4)]"
        >
          <Heart size={32} fill="black" />
        </button>
      </div>
    </div>
  );
};

const Feed = () => {
  const [profiles, setProfiles] = React.useState(MOCK_USERS);
  const navigate = useNavigate();

  const handleInteract = (type: 'like' | 'pass') => {
    // Animation Logic here
    if (type === 'like') {
      // Simulate match for demo
      const matched = Math.random() > 0.5;
      if (matched) {
         // In real app, show modal "Crossed Paths!"
         navigate('/app/matches');
      }
    }
    // Remove top card
    setProfiles(prev => prev.slice(1));
  };

  if (profiles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="animate-float mb-6 text-6xl">🔭</div>
        <h2 className="text-2xl font-bold mb-2">No more signals detected</h2>
        <p className="text-gray-500 mb-6">Expand your search radius or try a new guild.</p>
        <Button onClick={() => setProfiles(MOCK_USERS)}>Rescan Area</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-6 px-4">
        <h1 className="text-3xl font-cyber font-bold uppercase tracking-tighter">Scroll of Destiny</h1>
        <div className="text-xs font-mono text-cyber-neon animate-pulse">LIVE SIGNALS: {profiles.length}</div>
      </div>
      
      <div className="relative">
        {/* Stack effect */}
        {profiles.length > 1 && (
           <div className="absolute top-4 left-4 right-4 bottom-0 bg-white dark:bg-cyber-surface rounded-3xl opacity-50 scale-95 translate-y-4 z-0" />
        )}
        <div className="relative z-10">
           <ProfileCard profile={profiles[0]} onInteract={handleInteract} />
        </div>
      </div>
    </div>
  );
};

export default Feed;