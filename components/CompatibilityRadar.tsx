import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Stats } from '../types';
import { useTheme } from '../contexts/ThemeContext';

interface RadarProps {
  stats: Stats;
  compareStats?: Stats;
}

export const CompatibilityRadar: React.FC<RadarProps> = ({ stats, compareStats }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const data = [
    { subject: 'Wholesome', A: stats.wholesomeness, B: compareStats?.wholesomeness || 0, fullMark: 100 },
    { subject: 'Chaos', A: stats.chaos, B: compareStats?.chaos || 0, fullMark: 100 },
    { subject: 'Binge', A: stats.bingeWatching, B: compareStats?.bingeWatching || 0, fullMark: 100 },
    { subject: 'Gaming', A: stats.gaming, B: compareStats?.gaming || 0, fullMark: 100 },
    { subject: 'Creative', A: stats.creativity, B: compareStats?.creativity || 0, fullMark: 100 },
  ];

  const gridColor = isDark ? "#333" : "#ddd";
  const textColor = isDark ? "#00f3ff" : "#888";
  const mainColor = isDark ? "#00f3ff" : "#ff99cc";
  const compColor = "#ff4d4d";

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke={gridColor} />
          <PolarAngleAxis dataKey="subject" tick={{ fill: textColor, fontSize: 10 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="You"
            dataKey="A"
            stroke={mainColor}
            strokeWidth={2}
            fill={mainColor}
            fillOpacity={0.4}
          />
          {compareStats && (
            <Radar
              name="Them"
              dataKey="B"
              stroke={compColor}
              strokeWidth={2}
              fill={compColor}
              fillOpacity={0.4}
            />
          )}
          <Tooltip 
            contentStyle={{ backgroundColor: isDark ? '#0a0a12' : '#fff', border: 'none', borderRadius: '8px' }}
            itemStyle={{ color: isDark ? '#fff' : '#333' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};