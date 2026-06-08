import { 
  LayoutDashboard, 
  Brain, 
  Target, 
  Zap, 
  Puzzle, 
  BarChart3, 
  Trophy, 
  Settings,
  Calculator
} from 'lucide-react';
import { GERMAN_TEXTS } from './german_texts';

export const PROGRESS_DATA = [
  { day: 'M', score: 40 },
  { day: 'T', score: 35 },
  { day: 'W', score: 55 },
  { day: 'T', score: 45 },
  { day: 'F', score: 70 },
  { day: 'S', score: 65 },
  { day: 'S', score: 85 },
];

export const NAVIGATION = [
  { id: 'dashboard', label: GERMAN_TEXTS.sidebar.home, emoji: '🏠', icon: LayoutDashboard },
  { id: 'memory', label: GERMAN_TEXTS.sidebar.memory, emoji: '🧠', icon: Brain },
  { id: 'focus', label: GERMAN_TEXTS.sidebar.focus, emoji: '🎯', icon: Target },
  { id: 'speed', label: GERMAN_TEXTS.sidebar.speed, emoji: '⚡', icon: Zap },
  { id: 'logic', label: GERMAN_TEXTS.sidebar.logic, emoji: '🧩', icon: Puzzle },
  { id: 'math', label: GERMAN_TEXTS.sidebar.math, emoji: '🧮', icon: Calculator },
  { id: 'progress', label: GERMAN_TEXTS.sidebar.stats, emoji: '📈', icon: BarChart3 },
  { id: 'missions', label: GERMAN_TEXTS.sidebar.quests, emoji: '🎁', icon: Trophy },
  { id: 'settings', label: GERMAN_TEXTS.sidebar.me, emoji: '⚙️', icon: Settings },
];

export const QUICK_ACTIONS = [
  { label: GERMAN_TEXTS.quickActions.warmup, time: '2m', color: 'bg-yellow-400', emoji: '☀️' },
  { label: GERMAN_TEXTS.quickActions.deepFocus, time: '15m', color: 'bg-indigo-500', emoji: '🧘' },
  { label: GERMAN_TEXTS.quickActions.nightReview, time: '5m', color: 'bg-purple-600', emoji: '🌙' },
];
