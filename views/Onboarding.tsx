import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { ArchetypeAvatar } from '../components/ArchetypeAvatar';
import { Button } from '../components/ui/Button';
import { ARCHETYPES, PROMPT_QUESTIONS } from '../constants';
import { Stats, UserProfile } from '../types';

const Onboarding = () => {
  const { login } = useUser();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  
  const [formData, setFormData] = useState({
    name: '',
    archetypeId: ARCHETYPES[0].id,
    hairColor: '#ff00ff',
    outfitColor: '#333333',
    stats: { wholesomeness: 50, chaos: 50, bingeWatching: 50, gaming: 50, creativity: 50 },
    prompts: [{ question: PROMPT_QUESTIONS[0], answer: '' }]
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else handleComplete();
  };

  const handleComplete = () => {
    const newUser: UserProfile = {
      id: `user_${Date.now()}`,
      name: formData.name || 'Anon',
      archetypeId: formData.archetypeId,
      level: 1,
      bio: 'Just spawned in.',
      stats: formData.stats,
      tags: ['Newbie'],
      avatarConfig: {
        hairColor: formData.hairColor,
        outfitColor: formData.outfitColor,
        accessory: 'none'
      },
      prompts: formData.prompts,
      topWaifus: []
    };
    login(newUser);
    navigate('/app/feed');
  };

  // Render Step 1: Identity
  const renderStep1 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <h2 className="text-3xl font-cyber font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon to-cyber-pink">Select Your Archetype</h2>
        <p className="text-gray-500 dark:text-gray-400">Who are you in the plot?</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {ARCHETYPES.map(arch => (
          <div 
            key={arch.id}
            onClick={() => setFormData({ ...formData, archetypeId: arch.id })}
            className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
              formData.archetypeId === arch.id 
                ? 'border-cyber-neon bg-cyber-neon/10 scale-105' 
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-400'
            }`}
          >
            <ArchetypeAvatar archetypeId={arch.id} hairColor={formData.hairColor} outfitColor={formData.outfitColor} className="w-16 h-16 mx-auto mb-2" />
            <h3 className="text-center font-bold text-sm">{arch.name}</h3>
            <p className="text-xs text-center text-gray-500">{arch.description}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center space-x-4">
        <div>
          <label className="block text-xs mb-1">Hair Color</label>
          <input type="color" value={formData.hairColor} onChange={(e) => setFormData({...formData, hairColor: e.target.value})} className="w-12 h-12 rounded cursor-pointer" />
        </div>
        <div>
           <label className="block text-xs mb-1">Outfit Color</label>
           <input type="color" value={formData.outfitColor} onChange={(e) => setFormData({...formData, outfitColor: e.target.value})} className="w-12 h-12 rounded cursor-pointer" />
        </div>
      </div>
    </div>
  );

  // Render Step 2: Stats
  const renderStep2 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-cyber font-bold text-center">Character Stats</h2>
      <div className="space-y-4 max-w-md mx-auto bg-white dark:bg-cyber-surface p-6 rounded-xl shadow-lg">
        {Object.keys(formData.stats).map((key) => (
          <div key={key}>
            <div className="flex justify-between text-sm mb-1 capitalize">
              <span>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
              <span className="text-cyber-neon font-mono">{(formData.stats as any)[key]}</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={(formData.stats as any)[key]}
              onChange={(e) => setFormData({
                ...formData,
                stats: { ...formData.stats, [key]: parseInt(e.target.value) }
              })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-cyber-neon"
            />
          </div>
        ))}
      </div>
    </div>
  );

  // Render Step 3: Plot Points
  const renderStep3 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-cyber font-bold text-center">Plot Points</h2>
      <div className="space-y-4 max-w-md mx-auto">
         <div>
            <label className="block text-sm font-bold mb-2">Code Name</label>
            <input 
               type="text" 
               value={formData.name}
               onChange={(e) => setFormData({...formData, name: e.target.value})}
               className="w-full p-3 rounded-lg bg-gray-100 dark:bg-cyber-surface border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-cyber-neon outline-none"
               placeholder="Enter your alias..."
            />
         </div>
         <div>
            <label className="block text-sm font-bold mb-2">{formData.prompts[0].question}</label>
            <textarea 
               value={formData.prompts[0].answer}
               onChange={(e) => setFormData({...formData, prompts: [{...formData.prompts[0], answer: e.target.value}]})}
               className="w-full p-3 rounded-lg bg-gray-100 dark:bg-cyber-surface border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-cyber-neon outline-none h-24 resize-none"
               placeholder="Type your answer..."
            />
         </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[url('https://images.unsplash.com/photo-1578632767115-351597cf2477?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-white/90 dark:bg-cyber-dark/90 backdrop-blur-sm" />
      
      <div className="relative z-10 w-full max-w-2xl">
        <div className="mb-8 flex justify-center space-x-2">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-cyber-neon' : 'bg-gray-300 dark:bg-gray-700'}`} />
          ))}
        </div>

        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}

        <div className="mt-8 flex justify-between">
          <Button 
            variant="ghost" 
            onClick={() => setStep(s => Math.max(1, s - 1))}
            disabled={step === 1}
          >
            Back
          </Button>
          <Button 
            onClick={handleNext}
            disabled={step === 3 && !formData.name}
          >
            {step === 3 ? 'Start Story' : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;