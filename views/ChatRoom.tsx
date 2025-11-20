import React, { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_USERS, TRIVIA_QUESTIONS } from '../constants';
import { ArchetypeAvatar } from '../components/ArchetypeAvatar';
import { Button } from '../components/ui/Button';
import { Send, Youtube, Dices, BrainCircuit, Mic } from 'lucide-react';
import { Message } from '../types';

const ChatRoom = () => {
  const { id } = useParams();
  const targetUser = MOCK_USERS.find(u => u.id === id) || MOCK_USERS[0];
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', senderId: targetUser.id, content: 'So, what is your favorite arc?', type: 'text', timestamp: '10:00 AM' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showTrivia, setShowTrivia] = useState(false);
  const [watchPartyUrl, setWatchPartyUrl] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      content: inputValue,
      type: 'text',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMsg]);
    setInputValue('');
    
    // Mock Reply
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        senderId: targetUser.id,
        content: 'Interesting choice! Have you seen the OVA?',
        type: 'text',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  const handleRollDice = () => {
    const roll = Math.floor(Math.random() * 20) + 1;
    const msg: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      content: `Rolled a D20: ${roll}`,
      type: 'system',
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages([...messages, msg]);
  };

  const startWatchParty = () => {
    // Mock starting a youtube video
    setWatchPartyUrl('https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'); // Rick roll for safety/demo
    const msg: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      content: 'Started a Watch Party!',
      type: 'system',
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages([...messages, msg]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-cyber-surface rounded-t-xl">
        <div className="flex items-center space-x-3">
          <ArchetypeAvatar 
            archetypeId={targetUser.archetypeId}
            hairColor={targetUser.avatarConfig.hairColor}
            outfitColor={targetUser.avatarConfig.outfitColor}
            className="w-10 h-10"
          />
          <div>
            <h3 className="font-bold">{targetUser.name}</h3>
            <div className="flex items-center text-xs text-green-500">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse"></span>
              Online
            </div>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="secondary" size="sm" onClick={() => setShowTrivia(!showTrivia)} title="Trivia Battle">
            <BrainCircuit size={18} />
          </Button>
          <Button variant="secondary" size="sm" onClick={handleRollDice} title="Roll D20">
            <Dices size={18} />
          </Button>
          <Button variant="secondary" size="sm" onClick={startWatchParty} title="Watch Party">
            <Youtube size={18} />
          </Button>
        </div>
      </div>

      {/* Watch Party Area */}
      {watchPartyUrl && (
        <div className="aspect-video bg-black relative group">
          <iframe 
            src={watchPartyUrl} 
            className="w-full h-full" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          />
          <button 
            onClick={() => setWatchPartyUrl(null)} 
            className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
          >
            Close
          </button>
        </div>
      )}

      {/* Trivia Area */}
      {showTrivia && (
        <div className="bg-indigo-900 text-white p-4 border-b border-indigo-700">
          <h4 className="font-cyber font-bold mb-2 text-yellow-400">TRIVIA BATTLE START!</h4>
          <p className="mb-3">{TRIVIA_QUESTIONS[0].question}</p>
          <div className="grid grid-cols-2 gap-2">
            {TRIVIA_QUESTIONS[0].options.map((opt, i) => (
              <button key={i} className="bg-white/10 hover:bg-white/20 p-2 rounded text-sm text-left" onClick={() => alert(i === TRIVIA_QUESTIONS[0].correctIndex ? "Correct!" : "Baka!")}>
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-[#0f0f16]">
        {messages.map((msg) => {
          const isMe = msg.senderId === 'me';
          const isSystem = msg.type === 'system';
          
          if (isSystem) {
            return (
              <div key={msg.id} className="flex justify-center">
                <span className="text-xs bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded-full text-gray-500">
                  {msg.content}
                </span>
              </div>
            );
          }

          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] p-3 rounded-2xl ${
                isMe 
                  ? 'bg-cyber-neon text-black rounded-br-none' 
                  : 'bg-white dark:bg-gray-800 dark:text-white rounded-bl-none border border-gray-200 dark:border-gray-700'
              }`}>
                <p>{msg.content}</p>
                <p className={`text-[10px] mt-1 text-right ${isMe ? 'text-black/60' : 'text-gray-400'}`}>{msg.timestamp}</p>
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white dark:bg-cyber-surface border-t border-gray-200 dark:border-gray-800 rounded-b-xl">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="rounded-full"><Mic size={20} /></Button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-gray-100 dark:bg-gray-900 border-none rounded-full px-4 py-2 focus:ring-2 focus:ring-cyber-neon outline-none"
          />
          <Button onClick={handleSend} className="rounded-full w-10 h-10 p-0 flex items-center justify-center">
            <Send size={18} className="ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;