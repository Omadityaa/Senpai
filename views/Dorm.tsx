import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { Button } from '../components/ui/Button';
import { Grid, Box, BookOpen, ShoppingBag } from 'lucide-react';

const Dorm = () => {
  const { user } = useUser();
  const [isEditMode, setIsEditMode] = useState(false);

  // Simplified Dorm grid logic
  const [items, setItems] = useState([
    { id: 1, name: 'Poster', x: 1, y: 0, icon: '🖼️' },
    { id: 2, name: 'PC Setup', x: 2, y: 2, icon: '💻' },
    { id: 3, name: 'Plushie', x: 0, y: 2, icon: '🧸' },
  ]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-cyber font-bold">Dorm Room</h1>
        <div className="flex space-x-2">
          <div className="bg-yellow-500/20 text-yellow-500 px-3 py-1 rounded-full border border-yellow-500 flex items-center font-mono font-bold">
            <span className="mr-2">🪙</span> 1,250
          </div>
          <Button onClick={() => setIsEditMode(!isEditMode)} variant={isEditMode ? 'primary' : 'secondary'}>
            {isEditMode ? 'Save Layout' : 'Rearrange'}
          </Button>
        </div>
      </div>

      {/* Room Visualizer */}
      <div className="bg-white dark:bg-cyber-surface p-8 rounded-3xl shadow-inner border-4 border-gray-200 dark:border-gray-800 relative overflow-hidden min-h-[400px]">
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-1 opacity-20 pointer-events-none">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="border border-gray-400 border-dashed" />
          ))}
        </div>

        {/* Room Content */}
        <div className="relative z-10 h-full min-h-[320px] grid grid-cols-6 grid-rows-4 gap-4">
           {/* Floor */}
           <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-b from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 transform -skew-x-12 origin-bottom-left opacity-50 -z-10" />

           {items.map(item => (
             <div 
                key={item.id}
                className="flex items-center justify-center text-4xl cursor-move hover:scale-110 transition-transform"
                style={{ gridColumnStart: item.x + 1, gridRowStart: item.y + 1 }}
                draggable={isEditMode}
             >
                {item.icon}
             </div>
           ))}
           
           {/* Character Standing in Room */}
           <div className="col-start-3 col-span-2 row-start-2 row-span-2 flex items-end justify-center z-0">
             <div className="relative">
               <div className="w-32 h-48 bg-black/10 dark:bg-white/5 rounded-full blur-xl absolute bottom-0 left-1/2 -translate-x-1/2 scale-x-150" />
               {/* We reuse ArchetypeAvatar but imagine a full body sprite here */}
               <div className="text-9xl filter drop-shadow-2xl">🧍</div>
             </div>
           </div>
        </div>
      </div>

      {/* Inventory / Store */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-cyber-surface p-6 rounded-xl">
          <h3 className="font-bold flex items-center mb-4"><BookOpen className="mr-2" /> Manga Collection</h3>
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="w-16 h-24 bg-gray-300 dark:bg-gray-700 rounded shrink-0 hover:-translate-y-1 transition-transform" />
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-cyber-surface p-6 rounded-xl">
          <h3 className="font-bold flex items-center mb-4"><ShoppingBag className="mr-2" /> Gacha Store</h3>
          <Button className="w-full py-8 text-xl font-cyber tracking-widest bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white border-none shadow-lg">
            PULL x1 (100 🪙)
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Dorm;