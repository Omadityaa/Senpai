import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_USERS } from '../constants';
import { ArchetypeAvatar } from '../components/ArchetypeAvatar';
import { MessageCircle, Zap } from 'lucide-react';

const ChatList = () => {
  // Mock matches - normally fetched from API
  const matches = MOCK_USERS.map(u => ({ ...u, lastMessage: "Senpai noticed you!", time: "2m" }));

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-cyber font-bold mb-6 flex items-center">
        <Zap className="mr-2 text-yellow-400" /> Crossed Paths
      </h1>

      <div className="grid gap-4">
        {matches.map((match) => (
          <Link 
            key={match.id} 
            to={`/app/chat/${match.id}`}
            className="group bg-white dark:bg-cyber-surface p-4 rounded-xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-cyber-neon flex items-center"
          >
            <div className="relative mr-4">
              <ArchetypeAvatar 
                archetypeId={match.archetypeId} 
                hairColor={match.avatarConfig.hairColor}
                outfitColor={match.avatarConfig.outfitColor}
                className="w-16 h-16 group-hover:scale-110 transition-transform" 
              />
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-cyber-surface" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-lg truncate">{match.name}</h3>
                <span className="text-xs text-gray-500 font-mono">{match.time}</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm truncate flex items-center">
                {match.archetypeId === 'tsundere' ? <span className="text-red-400 mr-1 font-bold">Baka!</span> : null}
                {match.lastMessage}
              </p>
            </div>

            <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="p-2 bg-cyber-neon text-black rounded-full">
                <MessageCircle size={20} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ChatList;