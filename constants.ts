import { Archetype, Stats, TriviaQuestion } from './types';

export const ARCHETYPES: Archetype[] = [
  { id: 'shonen', name: 'Shonen Protagonist', description: 'Determined, loud, and never gives up.', baseColor: '#ff4d4d', iconPath: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
  { id: 'tsundere', name: 'Classic Tsundere', description: 'It\'s not like I wanted to match with you or anything!', baseColor: '#ff99cc', iconPath: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z' },
  { id: 'villain', name: 'Mysterious Villain', description: 'Planning world domination, but free for coffee.', baseColor: '#9933ff', iconPath: 'M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8z' },
  { id: 'isekai', name: 'Isekai Hero', description: 'Overpowered and looking for a guild.', baseColor: '#33cc33', iconPath: 'M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z' },
  { id: 'hacker', name: 'Cyberpunk Hacker', description: 'I\'m in.', baseColor: '#00f3ff', iconPath: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z' },
  { id: 'slice', name: 'Slice of Life', description: 'Enjoying the little things.', baseColor: '#ffcc00', iconPath: 'M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8 8 8z' },
];

export const PROMPT_QUESTIONS = [
  "My comfort anime is...",
  "If I got Isekai'd, my cheat skill would be...",
  "The power arc that defined me...",
  "Unpopular opinion: this waifu is trash...",
  "My ideal date involves this specific episode..."
];

export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  { id: '1', question: "What is the name of the alchemy law in FMA?", options: ["Equivalent Exchange", "Conservation of Mass", "Law of Transmutation", "Philosopher's Rule"], correctIndex: 0 },
  { id: '2', question: "Who pilots Unit 01 in Evangelion?", options: ["Rei", "Asuka", "Shinji", "Kaworu"], correctIndex: 2 },
  { id: '3', question: "In One Piece, what is Luffy's dream?", options: ["Rich Pirate", "King of Pirates", "Marine Admiral", "Best Swordsman"], correctIndex: 1 },
  { id: '4', question: "Name of the Death Note protagonist?", options: ["L", "Light Yagami", "Ryuk", "Misa"], correctIndex: 1 },
  { id: '5', question: "Which anime features Titans?", options: ["Bleach", "Naruto", "Attack on Titan", "Dragon Ball"], correctIndex: 2 },
];

export const MOCK_USERS = [
  {
    id: 'user_1',
    name: 'NeonDrifter',
    archetypeId: 'hacker',
    level: 5,
    bio: 'Just looking for player 2 in this glitchy world.',
    stats: { wholesomeness: 20, chaos: 80, bingeWatching: 90, gaming: 95, creativity: 60 },
    tags: ['Cyberpunk', 'Sci-Fi', 'Gamer', 'Sub'],
    avatarConfig: { hairColor: '#00f3ff', outfitColor: '#333', accessory: 'glasses' },
    prompts: [{ question: "My comfort anime is...", answer: "Ghost in the Shell: SAC" }],
    topWaifus: ["Motoko Kusanagi", "Misato Katsuragi", "Faye Valentine"]
  },
  {
    id: 'user_2',
    name: 'ToastRunner',
    archetypeId: 'tsundere',
    level: 2,
    bio: 'Don\'t get the wrong idea, I just clicked by accident.',
    stats: { wholesomeness: 40, chaos: 60, bingeWatching: 70, gaming: 30, creativity: 50 },
    tags: ['RomCom', 'Slice of Life', 'Tsundere', 'Dub'],
    avatarConfig: { hairColor: '#ff99cc', outfitColor: '#fff', accessory: 'ribbon' },
    prompts: [{ question: "If I got Isekai'd...", answer: "I'd be the villainess." }],
    topWaifus: ["Rin Tohsaka", "Taiga Aisaka", "Asuka Langley"]
  },
  {
    id: 'user_3',
    name: 'AllMightJr',
    archetypeId: 'shonen',
    level: 1,
    bio: 'TRAINING ARC STARTING NOW!',
    stats: { wholesomeness: 100, chaos: 10, bingeWatching: 50, gaming: 40, creativity: 20 },
    tags: ['Action', 'Shonen', 'Gym', 'Sub'],
    avatarConfig: { hairColor: '#ffcc00', outfitColor: '#cc0000', accessory: 'headband' },
    prompts: [{ question: "The power arc that defined me...", answer: "United States of Smash!" }],
    topWaifus: ["Mirko", "Nobara Kugisaki", "Yoruichi"]
  }
];
