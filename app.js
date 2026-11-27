const { useState, useEffect, useMemo, useRef, useCallback } = React;
const LucideIcon = ({ name, className = 'w-5 h-5' }) => {
  const iconData = window.lucide?.icons?.[name];
  if (!iconData) return null;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {iconData.map(([tag, attrs], idx) => React.createElement(tag, { ...attrs, key: idx }))}
    </svg>
  );
};

const makeIcon = (name) => (props) => <LucideIcon name={name} {...props} />;
const Flame = makeIcon('Flame');
const Check = makeIcon('Check');
const Plus = makeIcon('Plus');
const CalendarIcon = makeIcon('Calendar');
const Trophy = makeIcon('Trophy');
const SettingsIcon = makeIcon('Settings');
const Snowflake = makeIcon('Snowflake');
const Sparkles = makeIcon('Sparkles');
const Smartphone = makeIcon('Smartphone');
const Moon = makeIcon('Moon');
const Sun = makeIcon('Sun');
const Monitor = makeIcon('Monitor');
const ChevronLeft = makeIcon('ChevronLeft');
const ChevronRight = makeIcon('ChevronRight');
const ChevronRightIcon = makeIcon('ChevronRight');
const Edit3 = makeIcon('Edit3');
const Trash2 = makeIcon('Trash2');
const Pause = makeIcon('Pause');
const Play = makeIcon('Play');
const Zap = makeIcon('Zap');
const Target = makeIcon('Target');
const Download = makeIcon('Download');
const Upload = makeIcon('Upload');
const RotateCcw = makeIcon('RotateCcw');
const Shield = makeIcon('Shield');
const ShieldCheck = makeIcon('ShieldCheck');
const X = makeIcon('X');
const FlaskConical = makeIcon('FlaskConical');
const Terminal = makeIcon('Terminal');
const BookOpen = makeIcon('BookOpen');
const Dumbbell = makeIcon('Dumbbell');
const Droplets = makeIcon('Droplets');
const Brain = makeIcon('Brain');
const Crown = makeIcon('Crown');
const Sunrise = makeIcon('Sunrise');
const Sunset = makeIcon('Sunset');
const Heart = makeIcon('Heart');
const Compass = makeIcon('Compass');
const Footprints = makeIcon('Footprints');
const Music = makeIcon('Music');
const PenTool = makeIcon('PenTool');
const Coffee = makeIcon('Coffee');
const Laptop = makeIcon('Laptop');
const Medal = makeIcon('Medal');
const Rocket = makeIcon('Rocket');
const Gem = makeIcon('Gem');
const User = makeIcon('User');
const Lock = makeIcon('Lock');
const WifiOff = makeIcon('WifiOff');
const Database = makeIcon('Database');
const ArrowRight = makeIcon('ArrowRight');
const BellRing = makeIcon('BellRing');
const Sliders = makeIcon('Sliders');
const Palette = makeIcon('Palette');

// ============================================================================
// 1. CONSTANTS, ACCENT THEMES, VECTOR ICONS & ACHIEVEMENTS CATALOG
// ============================================================================

const STORAGE_KEY = 'ember_streak_app_v3';
const MILESTONE_DAYS = [3, 7, 14, 30, 50, 100, 180, 365];

const MOTIVATIONAL_QUOTES = [
  "You're on fire! Keep that momentum blazing.",
  'Another day, another victory locked in!',
  'Consistency is your superpower.',
  'Small daily sparks build unstoppable infernos.',
  'Discipline beats motivation every single time.'
];

const APP_ACCENT_THEMES = [
  {
    id: 'solar_ember',
    name: 'Solar Ember',
    primary: '#F97316',
    secondary: '#F59E0B',
    gradient: 'from-orange-500 via-amber-500 to-yellow-400',
    btnGradient: 'from-orange-500 to-amber-500',
    softBg: 'rgba(249, 115, 22, 0.14)',
    softBorder: 'rgba(249, 115, 22, 0.32)',
    glow: 'rgba(249, 115, 22, 0.42)'
  },
  {
    id: 'crimson_pulse',
    name: 'Crimson Pulse',
    primary: '#F43F5E',
    secondary: '#FB7185',
    gradient: 'from-rose-600 via-pink-500 to-orange-400',
    btnGradient: 'from-rose-600 to-pink-500',
    softBg: 'rgba(244, 63, 94, 0.14)',
    softBorder: 'rgba(244, 63, 94, 0.32)',
    glow: 'rgba(244, 63, 94, 0.42)'
  },
  {
    id: 'emerald_forge',
    name: 'Emerald Forge',
    primary: '#10B981',
    secondary: '#34D399',
    gradient: 'from-emerald-500 via-teal-400 to-lime-400',
    btnGradient: 'from-emerald-600 to-teal-500',
    softBg: 'rgba(16, 185, 129, 0.14)',
    softBorder: 'rgba(16, 185, 129, 0.32)',
    glow: 'rgba(16, 185, 129, 0.42)'
  },
  {
    id: 'cobalt_surge',
    name: 'Cobalt Surge',
    primary: '#0EA5E9',
    secondary: '#38BDF8',
    gradient: 'from-sky-500 via-blue-500 to-cyan-400',
    btnGradient: 'from-sky-500 to-blue-600',
    softBg: 'rgba(14, 165, 233, 0.14)',
    softBorder: 'rgba(14, 165, 233, 0.32)',
    glow: 'rgba(14, 165, 233, 0.42)'
  },
  {
    id: 'royal_amethyst',
    name: 'Royal Amethyst',
    primary: '#A855F7',
    secondary: '#C084FC',
    gradient: 'from-purple-600 via-violet-500 to-fuchsia-400',
    btnGradient: 'from-purple-600 to-violet-500',
    softBg: 'rgba(168, 85, 247, 0.14)',
    softBorder: 'rgba(168, 85, 247, 0.32)',
    glow: 'rgba(168, 85, 247, 0.42)'
  }
];

const HABIT_CARD_COLORS = [
  { id: 'ember', name: 'Solar Orange', primary: '#F97316', bg: 'rgba(249, 115, 22, 0.14)', border: 'rgba(249, 115, 22, 0.35)' },
  { id: 'emerald', name: 'Emerald', primary: '#10B981', bg: 'rgba(16, 185, 129, 0.14)', border: 'rgba(16, 185, 129, 0.35)' },
  { id: 'cyan', name: 'Ocean Cyan', primary: '#06B6D4', bg: 'rgba(6, 182, 212, 0.14)', border: 'rgba(6, 182, 212, 0.35)' },
  { id: 'violet', name: 'Violet', primary: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.14)', border: 'rgba(139, 92, 246, 0.35)' },
  { id: 'rose', name: 'Crimson Rose', primary: '#F43F5E', bg: 'rgba(244, 63, 94, 0.14)', border: 'rgba(244, 63, 94, 0.35)' },
  { id: 'amber', name: 'Gold Amber', primary: '#F59E0B', bg: 'rgba(245, 158, 11, 0.14)', border: 'rgba(245, 158, 11, 0.35)' }
];

const VECTOR_ICONS = [
  { id: 'flame', label: 'Flame', component: Flame },
  { id: 'terminal', label: 'Code', component: Terminal },
  { id: 'book', label: 'Read', component: BookOpen },
  { id: 'dumbbell', label: 'Workout', component: Dumbbell },
  { id: 'droplets', label: 'Hydrate', component: Droplets },
  { id: 'brain', label: 'Focus', component: Brain },
  { id: 'target', label: 'Target', component: Target },
  { id: 'zap', label: 'Energy', component: Zap },
  { id: 'heart', label: 'Health', component: Heart },
  { id: 'footprints', label: 'Walk / Run', component: Footprints },
  { id: 'pen', label: 'Write', component: PenTool },
  { id: 'music', label: 'Music', component: Music },
  { id: 'coffee', label: 'Routine', component: Coffee },
  { id: 'laptop', label: 'Study', component: Laptop },
  { id: 'compass', label: 'Explore', component: Compass }
];

function renderHabitVectorIcon(iconId, className = 'w-5 h-5') {
  const found = VECTOR_ICONS.find((v) => v.id === iconId) || VECTOR_ICONS[0];
  const IconComp = found.component;
  return <IconComp className={className} />;
}

const ACHIEVEMENTS_CATALOG = [
  {
    id: 'first_spark',
    title: 'First Spark',
    description: 'Complete your very first habit check-in.',
    xp: 50,
    color: '#F97316',
    iconId: 'flame',
    getProgress: (ctx) => ({ current: Math.min(1, ctx.totalCompletions), target: 1 })
  },
  {
    id: 'three_day_blaze',
    title: 'Kindled Momentum',
    description: 'Reach a 3-day streak on any habit.',
    xp: 100,
    color: '#FB923C',
    iconId: 'zap',
    getProgress: (ctx) => ({ current: Math.min(3, ctx.maxStreak), target: 3 })
  },
  {
    id: 'week_warrior',
    title: 'Week Warrior',
    description: 'Maintain a 7-day consecutive streak.',
    xp: 200,
    color: '#F59E0B',
    iconId: 'shield',
    getProgress: (ctx) => ({ current: Math.min(7, ctx.maxStreak), target: 7 })
  },
  {
    id: 'two_week_champion',
    title: 'Two-Week Champion',
    description: 'Reach a 14-day streak milestone.',
    xp: 350,
    color: '#10B981',
    iconId: 'medal',
    getProgress: (ctx) => ({ current: Math.min(14, ctx.maxStreak), target: 14 })
  },
  {
    id: 'monthly_master',
    title: 'Monthly Master',
    description: 'Hold a 30-day unbroken streak.',
    xp: 600,
    color: '#8B5CF6',
    iconId: 'crown',
    getProgress: (ctx) => ({ current: Math.min(30, ctx.maxStreak), target: 30 })
  },
  {
    id: 'century_club',
    title: 'Century Club',
    description: 'Log 100 total habit completions.',
    xp: 1000,
    color: '#06B6D4',
    iconId: 'gem',
    getProgress: (ctx) => ({ current: Math.min(100, ctx.totalCompletions), target: 100 })
  }
];

function renderAchievementIcon(iconId, className = 'w-6 h-6') {
  const map = { flame: Flame, zap: Zap, shield: Shield, medal: Medal, crown: Crown, gem: Gem };
  const IconComp = map[iconId] || Trophy;
  return <IconComp className={className} />;
}

const WEEKDAY_LABELS_MON = [
  { day: 1, short: 'M' }, { day: 2, short: 'T' }, { day: 3, short: 'W' },
  { day: 4, short: 'T' }, { day: 5, short: 'F' }, { day: 6, short: 'S' }, { day: 0, short: 'S' }
];

const WEEKDAY_LABELS_SUN = [
  { day: 0, short: 'S' }, { day: 1, short: 'M' }, { day: 2, short: 'T' },
  { day: 3, short: 'W' }, { day: 4, short: 'T' }, { day: 5, short: 'F' }, { day: 6, short: 'S' }
];

const TIMEZONE_OPTIONS = [
  'UTC', 'Asia/Kolkata', 'America/New_York', 'America/Chicago', 'America/Denver',
  'America/Los_Angeles', 'Europe/London', 'Europe/Berlin', 'Asia/Tokyo', 'Australia/Sydney'
];

// ============================================================================
// 2. CUSTOM VECTOR APP ICON & DATA URI
// ============================================================================

const EMBER_APP_ICON_SVG_STRING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E1B2E"/>
      <stop offset="100%" stop-color="#0F111A"/>
    </linearGradient>
    <linearGradient id="flameOuter" x1="50%" y1="100%" x2="50%" y2="0%">
      <stop offset="0%" stop-color="#EA580C"/>
      <stop offset="60%" stop-color="#F97316"/>
      <stop offset="100%" stop-color="#FACC15"/>
    </linearGradient>
    <linearGradient id="flameCore" x1="50%" y1="100%" x2="50%" y2="0%">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="100%" stop-color="#FFFFFF"/>
    </linearGradient>
  </defs>
  <rect width="120" height="120" rx="28" fill="url(#bgGrad)"/>
  <path d="M60 18 C60 18 92 47 92 75 C92 94 77 106 60 106 C43 106 28 94 28 75 C28 58 39 44 45 38 C43 47 48 53 52 53 C48 39 60 18 60 18 Z" fill="url(#flameOuter)"/>
  <path d="M60 48 C60 48 75 64 75 80 C75 91 68 98 60 98 C52 98 45 91 45 80 C45 64 60 48 60 48 Z" fill="url(#flameCore)"/>
</svg>`;

const EMBER_APP_ICON_DATA_URI = `data:image/svg+xml;utf8,${encodeURIComponent(EMBER_APP_ICON_SVG_STRING)}`;

const EmberAppIcon = ({ size = 40, accentTheme, className = '' }) => {
  const uid = useRef(`appicon_${Math.random().toString(36).slice(2, 8)}`).current;
  const primary = accentTheme?.primary || '#F97316';
  const secondary = accentTheme?.secondary || '#FACC15';

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={`rounded-2xl flex-shrink-0 ${className}`} aria-label="Ember App Icon">
      <defs>
        <linearGradient id={`${uid}_bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E2235" />
          <stop offset="100%" stopColor="#0E111B" />
        </linearGradient>
        <linearGradient id={`${uid}_flame`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor={primary} />
          <stop offset="100%" stopColor={secondary} />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="28" fill={`url(#${uid}_bg)`} />
      <rect x="2" y="2" width="116" height="116" rx="26" fill="none" stroke={primary} strokeOpacity="0.35" strokeWidth="3" />
      <path d="M60 18 C60 18 92 47 92 75 C92 94 77 106 60 106 C43 106 28 94 28 75 C28 58 39 44 45 38 C43 47 48 53 52 53 C48 39 60 18 60 18 Z" fill={`url(#${uid}_flame)`} />
      <path d="M60 50 C60 50 74 65 74 80 C74 91 67 98 60 98 C53 98 46 91 46 80 C46 65 60 50 60 50 Z" fill="#FFFFFF" opacity="0.92" />
    </svg>
  );
};

// ============================================================================
// 3. TIMEZONE-AWARE DATE & STREAK CALCULATION ENGINE
// ============================================================================

function getDateKeyInTimezone(dateObj, timeZone) {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: timeZone || undefined,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(dateObj);
    const y = parts.find((p) => p.type === 'year')?.value;
    const m = parts.find((p) => p.type === 'month')?.value;
    const d = parts.find((p) => p.type === 'day')?.value;
    if (y && m && d) return `${y}-${m}-${d}`;
  } catch (e) {}
  return dateObj.toISOString().slice(0, 10);
}

function addDaysToKey(dateKey, deltaDays) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays, 12, 0, 0));
  return dt.toISOString().slice(0, 10);
}

function getWeekdayOfKey(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0)).getUTCDay();
}

function formatDisplayDate(dateKey, includeWeekday = false) {
  if (!dateKey) return '';
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return dt.toLocaleDateString('en-US', {
    timeZone: 'UTC',
    weekday: includeWeekday ? 'short' : undefined,
    month: 'short',
    day: 'numeric'
  });
}

function calculateHabitStreak(habit, todayKey) {
  const completedSet = new Set(habit.completedDates || []);
  const frozenSet = new Set(habit.frozenDates || []);
  const activeDays = habit.activeDays && habit.activeDays.length > 0 ? habit.activeDays : [0, 1, 2, 3, 4, 5, 6];

  const todayWd = getWeekdayOfKey(todayKey);
  const isScheduledToday = activeDays.includes(todayWd);
  const completedToday = completedSet.has(todayKey);

  let cursor = todayKey;
  if (!completedSet.has(cursor) && !frozenSet.has(cursor)) {
    cursor = addDaysToKey(todayKey, -1);
  }

  let streak = 0;
  let usedFreezeRecently = false;
  let safetyCounter = 0;

  while (safetyCounter < 2000) {
    safetyCounter += 1;
    const wd = getWeekdayOfKey(cursor);
    const isScheduled = activeDays.includes(wd);

    if (completedSet.has(cursor)) {
      streak += 1;
    } else if (frozenSet.has(cursor)) {
      if (safetyCounter <= 4) usedFreezeRecently = true;
    } else if (!isScheduled) {
    } else {
      break;
    }
    cursor = addDaysToKey(cursor, -1);
  }

  const bestStreak = Math.max(habit.bestStreak || 0, streak);
  return { currentStreak: streak, bestStreak, completedToday, isScheduledToday, usedFreezeRecently, totalCompletions: completedSet.size };
}

function calculateOverallStreak(habits, todayKey) {
  const active = habits.filter((h) => !h.paused);
  const todayWd = getWeekdayOfKey(todayKey);
  const scheduledToday = active.filter((h) => (h.activeDays || [0, 1, 2, 3, 4, 5, 6]).includes(todayWd));
  const completedTodayCount = active.filter((h) => (h.completedDates || []).includes(todayKey)).length;

  const anyCompletedOnDay = (dayKey) =>
    active.some((h) => (h.completedDates || []).includes(dayKey) || (h.frozenDates || []).includes(dayKey));

  let cursor = todayKey;
  if (!anyCompletedOnDay(cursor)) {
    cursor = addDaysToKey(todayKey, -1);
  }

  let current = 0;
  let guard = 0;
  while (guard < 2000) {
    guard += 1;
    const completedAny = active.some((h) => (h.completedDates || []).includes(cursor));
    const frozenAny = active.some((h) => (h.frozenDates || []).includes(cursor));
    if (completedAny) {
      current += 1;
    } else if (frozenAny) {
    } else {
      break;
    }
    cursor = addDaysToKey(cursor, -1);
  }

  return { current, completedTodayCount, scheduledTodayCount: scheduledToday.length };
}

// ============================================================================
// 4. CLEAN PRODUCTION INITIAL STATE GENERATOR (ZERO DUMMY DATA)
// ============================================================================

const QUICK_STARTER_HABITS = [
  { name: 'Morning Workout', iconId: 'dumbbell', colorId: 'rose', target: '30 mins', description: 'Daily strength or cardio movement' },
  { name: 'Read 20 Pages', iconId: 'book', colorId: 'emerald', target: '20 pages', description: 'Focused reading before sleep' },
  { name: 'Code & Solve Problems', iconId: 'terminal', colorId: 'ember', target: '1 hour', description: 'Build and sharpen problem solving' },
  { name: 'Drink 3L Water', iconId: 'droplets', colorId: 'cyan', target: '3 Liters', description: 'Stay hydrated all day' }
];

function generateInitialState(timeZone) {
  const todayKey = getDateKeyInTimezone(new Date(), timeZone);
  return {
    userName: 'Builder',
    hasCompletedWelcome: false,
    habits: [],
    xp: 0,
    freezesAvailable: 2,
    maxFreezes: 5,
    unlockedAchievements: {},
    settings: {
      themeMode: 'dark',
      accentThemeId: 'solar_ember',
      soundEnabled: true,
      hapticsEnabled: true,
      autoFreezeEnabled: true,
      notificationsEnabled: false,
      dailyReminderTime: '20:00',
      weekStart: 'monday',
      timeZone: timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
      reducedMotion: false
    },
    lastAutoFreezeCheckDate: todayKey
  };
}

// ============================================================================
// 5. PROCEDURAL WEB AUDIO & WEB VIBRATION HAPTIC ENGINE
// ============================================================================

class SensoryFeedbackEngine {
  constructor() { this.ctx = null; }
  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }
  playTone(freq, startTime, duration, type = 'sine', gainVal = 0.14) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(gainVal, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
  playTapSound(enabled) {
    if (!enabled) return;
    try { const ctx = this.ensureContext(); if (ctx) this.playTone(520, ctx.currentTime, 0.055, 'sine', 0.05); } catch (e) {}
  }
  playCompletionSound(enabled) {
    if (!enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      this.playTone(659.25, now, 0.18, 'triangle', 0.17);
      this.playTone(987.77, now + 0.075, 0.32, 'sine', 0.2);
      this.playTone(1318.51, now + 0.12, 0.28, 'sine', 0.08);
    } catch (e) {}
  }
  playMilestoneSound(enabled) {
    if (!enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((n, idx) => {
        this.playTone(n, now + idx * 0.085, 0.42, 'triangle', 0.19);
        this.playTone(n * 1.5, now + idx * 0.085 + 0.02, 0.35, 'sine', 0.07);
      });
    } catch (e) {}
  }
  playAchievementSound(enabled) {
    if (!enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [587.33, 739.99, 880.0, 1174.66, 1479.98].forEach((n, idx) => {
        this.playTone(n, now + idx * 0.06, 0.65, 'sine', 0.14);
      });
    } catch (e) {}
  }
  playUndoSound(enabled) {
    if (!enabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      this.playTone(440, now, 0.12, 'sine', 0.09);
      this.playTone(349.23, now + 0.07, 0.16, 'sine', 0.09);
    } catch (e) {}
  }
  triggerHaptic(type, enabled, onFallbackPulse) {
    if (!enabled) return;
    const patterns = { tap: [10], swipe: [18], complete: [35, 30, 55], milestone: [65, 45, 110, 45, 140], achievement: [80, 45, 80, 45, 170] };
    const pattern = patterns[type] || [14];
    let supported = false;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { supported = navigator.vibrate(pattern); } catch (e) { supported = false; }
    }
    if (onFallbackPulse && type !== 'tap') onFallbackPulse(type, supported);
  }
}

const sensory = new SensoryFeedbackEngine();

// ============================================================================
// 6. TACTILE RIPPLE BUTTON & SWIPEABLE HABIT CARD
// ============================================================================

const TactileButton = ({
  children, onClick, className = '', style, disabled = false, type = 'button',
  ariaLabel, title, hapticType = 'tap', hapticsEnabled = true, soundEnabled = false, shockwave = false
}) => {
  const [ripples, setRipples] = useState([]);
  const btnRef = useRef(null);

  const handlePointerDown = (e) => {
    if (disabled) return;
    const rect = btnRef.current?.getBoundingClientRect();
    if (rect) {
      const x = (e.clientX || rect.left + rect.width / 2) - rect.left;
      const y = (e.clientY || rect.top + rect.height / 2) - rect.top;
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
      setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 650);
    }
    if (hapticsEnabled) sensory.triggerHaptic(hapticType, true);
    if (soundEnabled && hapticType === 'tap') sensory.playTapSound(true);
  };

  return (
    <button
      ref={btnRef}
      type={type}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onClick={onClick}
      style={style}
      className={`relative overflow-hidden select-none transition-transform duration-150 active:scale-[0.95] ${
        shockwave ? 'ember-shockwave-btn' : ''
      } ${className}`}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          className="ember-ripple-wave pointer-events-none absolute rounded-full bg-white/35"
          style={{ left: r.x, top: r.y, width: 24, height: 24, marginLeft: -12, marginTop: -12 }}
        />
      ))}
      {children}
    </button>
  );
};

const SwipeableHabitCard = ({
  habit, isDark, accentTheme, reducedMotion, hapticsEnabled, onToggleComplete, onOpenDetail
}) => {
  const { stats, accent } = habit;
  const isDone = stats.completedToday;
  const nextMilestone = MILESTONE_DAYS.find((m) => m > stats.currentStreak);
  const isOneAwayFromMilestone = nextMilestone && nextMilestone - stats.currentStreak === 1 && !isDone;

  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [shockwaveActive, setShockwaveActive] = useState(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const thresholdTriggeredRef = useRef(false);

  const SWIPE_THRESHOLD = 88;

  const triggerCompletionWithShockwave = () => {
    setShockwaveActive(true);
    setTimeout(() => setShockwaveActive(false), 650);
    onToggleComplete(habit.id);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    thresholdTriggeredRef.current = false;
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - startXRef.current;
    const dy = e.touches[0].clientY - startYRef.current;
    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dragX) < 10) return;

    if (dx > 0) {
      const clamped = dx <= SWIPE_THRESHOLD ? dx : SWIPE_THRESHOLD + (dx - SWIPE_THRESHOLD) * 0.28;
      setDragX(Math.min(135, clamped));
      if (dx >= SWIPE_THRESHOLD && !thresholdTriggeredRef.current) {
        thresholdTriggeredRef.current = true;
        sensory.triggerHaptic('swipe', hapticsEnabled);
      } else if (dx < SWIPE_THRESHOLD) {
        thresholdTriggeredRef.current = false;
      }
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragX >= SWIPE_THRESHOLD) triggerCompletionWithShockwave();
    setDragX(0);
  };

  const swipeProgress = Math.min(1, dragX / SWIPE_THRESHOLD);

  return (
    <div className="relative rounded-3xl overflow-hidden">
      <div
        className={`absolute inset-0 rounded-3xl flex items-center px-5 transition-opacity duration-150 ${
          isDone ? 'bg-slate-600 text-white' : `bg-gradient-to-r ${accentTheme.btnGradient} text-white`
        }`}
        style={{ opacity: dragX > 4 ? 1 : 0 }}
      >
        <div
          className="flex items-center gap-2.5 font-extrabold text-xs tracking-wide transition-transform"
          style={{ transform: `scale(${0.85 + swipeProgress * 0.25})` }}
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            {isDone ? <RotateCcw className="w-4 h-4" /> : <Check className="w-4 h-4 stroke-[3]" />}
          </div>
          <span>
            {swipeProgress >= 1
              ? isDone ? 'Release to Undo' : 'Release to Ignite!'
              : isDone ? 'Swipe to Undo' : 'Swipe to Complete'}
          </span>
        </div>
      </div>

      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          transform: `translateX(${dragX}px)`,
          transition: isDragging ? 'none' : 'transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)'
        }}
        className={`group relative rounded-3xl p-4 border transition-colors duration-300 ${
          shockwaveActive ? 'ring-2 ring-amber-400/80' : ''
        } ${
          isDone
            ? isDark
              ? 'bg-gradient-to-r from-emerald-950/45 via-[#131822] to-[#131822] border-emerald-500/35'
              : 'bg-gradient-to-r from-emerald-50/95 via-white to-white border-emerald-300/80 shadow-sm'
            : isDark
            ? 'bg-[#131722] border-slate-800/90 hover:border-slate-700 shadow-lg shadow-black/25'
            : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-sm'
        }`}
      >
        {shockwaveActive && !reducedMotion && (
          <span
            className="ember-card-shockwave pointer-events-none absolute inset-0 rounded-3xl border-2"
            style={{ borderColor: accentTheme.primary }}
          />
        )}

        <div className="flex items-center justify-between gap-3">
          <div onClick={() => onOpenDetail(habit.id)} className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
              style={{ backgroundColor: accent.bg, border: `1px solid ${accent.border}`, color: accent.primary }}
            >
              {renderHabitVectorIcon(habit.iconId, 'w-6 h-6')}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className={`font-extrabold text-sm truncate ${isDone ? 'line-through opacity-75' : ''}`}>
                  {habit.name}
                </h3>
                {!stats.isScheduledToday && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                    Rest Day
                  </span>
                )}
              </div>

              {isOneAwayFromMilestone ? (
                <p className="text-[11px] font-extrabold text-amber-500 flex items-center gap-1 mt-0.5">
                  <Target className="w-3 h-3" />1 day to {nextMilestone}d milestone!
                </p>
              ) : (
                <p className={`text-xs truncate mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {habit.target} • {habit.description || 'Daily consistency goal'}
                </p>
              )}

              <div className="flex items-center gap-2.5 mt-1.5 flex-wrap">
                <div
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-extrabold"
                  style={{ backgroundColor: accentTheme.softBg, color: accentTheme.primary }}
                >
                  <StreakFlame streak={stats.currentStreak} size={16} reducedMotion={reducedMotion} />
                  <RollingNumber value={stats.currentStreak} />
                  <span>d</span>
                </div>

                <span className={`text-[11px] font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  <Trophy className="w-3 h-3 text-amber-500" />
                  Best {stats.bestStreak}d
                </span>

                {stats.usedFreezeRecently && (
                  <span className="text-[11px] font-semibold text-sky-400 flex items-center gap-1">
                    <Snowflake className="w-3 h-3" />
                    Shielded
                  </span>
                )}
              </div>
            </div>
          </div>

          <TactileButton
            onClick={triggerCompletionWithShockwave}
            ariaLabel={isDone ? `Undo ${habit.name}` : `Complete ${habit.name}`}
            hapticsEnabled={hapticsEnabled}
            hapticType="tap"
            className={`flex-shrink-0 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 shadow-md ${
              isDone ? 'bg-emerald-500 text-white shadow-emerald-500/20 hover:bg-emerald-600' : `bg-gradient-to-r ${accentTheme.btnGradient} text-white`
            }`}
            style={!isDone ? { boxShadow: `0 8px 20px -4px ${accentTheme.glow}` } : undefined}
          >
            {isDone ? (
              <><Check className="w-4 h-4 stroke-[3]" /><span>Done</span></>
            ) : (
              <><Flame className="w-3.5 h-3.5 fill-white/90" /><span>Complete</span></>
            )}
          </TactileButton>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 7. CUSTOM MULTI-LAYERED ANIMATED SVG FLAME COMPONENT
// ============================================================================

function getFlameTier(streak) {
  if (streak <= 0) return { id: 'dormant', label: 'Dormant Spark', outer: '#64748B', mid: '#94A3B8', inner: '#CBD5E1', core: '#F8FAFC', glow: 'rgba(148, 163, 184, 0.25)' };
  if (streak < 3) return { id: 'spark', label: 'Kindled Spark', outer: '#EA580C', mid: '#F97316', inner: '#FACC15', core: '#FEF9C3', glow: 'rgba(249, 115, 22, 0.45)' };
  if (streak < 7) return { id: 'blaze', label: 'Rising Blaze', outer: '#DC2626', mid: '#F97316', inner: '#FDE047', core: '#FFFFFF', glow: 'rgba(249, 115, 22, 0.58)' };
  if (streak < 14) return { id: 'inferno', label: 'Solar Inferno', outer: '#E11D48', mid: '#FB923C', inner: '#FEF08A', core: '#FFFFFF', glow: 'rgba(251, 146, 60, 0.68)' };
  if (streak < 30) return { id: 'supernova', label: 'Supernova Flame', outer: '#D946EF', mid: '#F97316', inner: '#FDE047', core: '#FFFFFF', glow: 'rgba(244, 63, 94, 0.72)' };
  if (streak < 100) return { id: 'legendary', label: 'Royal Phoenix', outer: '#F59E0B', mid: '#EF4444', inner: '#FEF08A', core: '#FFFFFF', glow: 'rgba(245, 158, 11, 0.8)' };
  return { id: 'mythic', label: 'Mythic Blue Star', outer: '#2563EB', mid: '#06B6D4', inner: '#A5F3FC', core: '#FFFFFF', glow: 'rgba(6, 182, 212, 0.85)' };
}

const StreakFlame = ({ streak = 0, size = 48, burst = false, frozen = false, reducedMotion = false, className = '' }) => {
  const tier = frozen
    ? { id: 'frozen', label: 'Frozen Shield', outer: '#0284C7', mid: '#38BDF8', inner: '#BAE6FD', core: '#FFFFFF', glow: 'rgba(56, 189, 248, 0.6)' }
    : getFlameTier(streak);

  const isAlive = streak > 0 || frozen;
  const uid = useRef(`flame_${Math.random().toString(36).slice(2, 9)}`).current;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none transition-transform duration-300 ${
        burst && !reducedMotion ? 'scale-125' : 'scale-100'
      } ${className}`}
      style={{ width: size, height: size }}
    >
      {isAlive && (
        <div
          className={`absolute inset-0 rounded-full blur-md pointer-events-none ${!reducedMotion ? 'ember-aura-pulse' : ''}`}
          style={{ background: `radial-gradient(circle, ${tier.glow} 0%, transparent 72%)`, transform: burst ? 'scale(1.45)' : 'scale(1.12)' }}
        />
      )}

      {isAlive && !frozen && !reducedMotion && size >= 40 && (
        <>
          <span className="ember-spark-1 absolute w-1.5 h-1.5 rounded-full pointer-events-none" style={{ backgroundColor: tier.inner, left: '28%', bottom: '35%' }} />
          <span className="ember-spark-2 absolute w-1 h-1 rounded-full pointer-events-none" style={{ backgroundColor: tier.mid, right: '26%', bottom: '40%' }} />
          {streak >= 7 && <span className="ember-spark-3 absolute w-1.5 h-1.5 rounded-full pointer-events-none" style={{ backgroundColor: tier.core, left: '52%', bottom: '45%' }} />}
        </>
      )}

      <svg viewBox="0 0 100 120" width={size} height={size} className="overflow-visible relative z-10" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}_outer`} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor={tier.outer} />
            <stop offset="65%" stopColor={tier.mid} />
            <stop offset="100%" stopColor={tier.inner} />
          </linearGradient>
          <linearGradient id={`${uid}_inner`} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor={tier.mid} />
            <stop offset="55%" stopColor={tier.inner} />
            <stop offset="100%" stopColor={tier.core} />
          </linearGradient>
          <filter id={`${uid}_glow`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation={isAlive ? '3.5' : '0'} result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g className={isAlive && !reducedMotion ? 'ember-flame-outer' : ''} style={{ transformOrigin: '50px 104px' }} filter={isAlive ? `url(#${uid}_glow)` : undefined}>
          <path d="M50 10 C50 10 86 42 86 74 C86 96 69 110 50 110 C31 110 14 96 14 74 C14 55 26 39 33 32 C31 43 37 49 41 49 C37 33 50 10 50 10 Z" fill={`url(#${uid}_outer)`} />
        </g>

        <g className={isAlive && !reducedMotion ? 'ember-flame-mid' : ''} style={{ transformOrigin: '50px 105px' }}>
          <path d="M50 32 C50 32 74 55 74 78 C74 95 63 106 50 106 C37 106 26 95 26 78 C26 64 35 53 40 48 C39 56 44 60 47 60 C44 48 50 32 50 32 Z" fill={`url(#${uid}_inner)`} opacity="0.95" />
        </g>

        {isAlive && (
          <g className={!reducedMotion ? 'ember-flame-core' : ''} style={{ transformOrigin: '50px 104px' }}>
            <path d="M50 58 C50 58 63 72 63 86 C63 97 57 103 50 103 C43 103 37 97 37 86 C37 72 50 58 50 58 Z" fill={tier.core} opacity="0.92" />
          </g>
        )}
      </svg>
    </div>
  );
};

// ============================================================================
// 8. CONFETTI BURST & ROLLING NUMBER COMPONENTS
// ============================================================================

const ConfettiOverlay = ({ burstEvent, reducedMotion }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!burstEvent || reducedMotion) return;
    const isMega = burstEvent.isMilestone || burstEvent.isAchievement;
    const count = isMega ? 72 : 34;
    const palette = ['#F97316', '#FACC15', '#FB923C', '#10B981', '#38BDF8', '#F43F5E', '#A855F7'];

    const next = Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const velocity = (isMega ? 150 : 95) + Math.random() * (isMega ? 190 : 100);
      return {
        id: `${burstEvent.id}_${i}`,
        tx: Math.cos(angle) * velocity,
        ty: Math.sin(angle) * velocity - (isMega ? 85 : 50),
        rot: Math.random() * 720 - 360,
        scale: 0.65 + Math.random() * 0.75,
        color: palette[i % palette.length],
        shape: i % 3 === 0 ? 'circle' : i % 3 === 1 ? 'rect' : 'diamond',
        delay: Math.random() * 90
      };
    });

    setParticles(next);
    const timer = setTimeout(() => setParticles([]), 1500);
    return () => clearTimeout(timer);
  }, [burstEvent, reducedMotion]);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="ember-confetti-piece absolute"
          style={{
            '--tx': `${p.tx}px`, '--ty': `${p.ty}px`, '--rot': `${p.rot}deg`, '--scale': p.scale,
            animationDelay: `${p.delay}ms`, backgroundColor: p.color,
            width: p.shape === 'rect' ? '10px' : '8px', height: p.shape === 'rect' ? '6px' : '8px',
            borderRadius: p.shape === 'circle' ? '9999px' : p.shape === 'diamond' ? '2px' : '1px'
          }}
        />
      ))}
    </div>
  );
};

const RollingNumber = ({ value, className = '' }) => {
  const [display, setDisplay] = useState(value);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (value !== display) {
      setAnimating(true);
      const t1 = setTimeout(() => setDisplay(value), 110);
      const t2 = setTimeout(() => setAnimating(false), 320);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [value, display]);

  return (
    <span className={`inline-block transition-all duration-200 ${animating ? '-translate-y-1 scale-110' : 'translate-y-0 scale-100'} ${className}`}>
      {display}
    </span>
  );
};

// ============================================================================
// 9. WELCOME ONBOARDING SCREEN
// ============================================================================

const WelcomeScreen = ({ isDark, accentTheme, initialName, hapticsEnabled, soundEnabled, onComplete }) => {
  const [nameInput, setNameInput] = useState(initialName === 'Builder' ? '' : initialName || '');

  const handleGetStarted = (e) => {
    e.preventDefault();
    const cleaned = nameInput.trim() || 'Builder';
    sensory.playMilestoneSound(soundEnabled);
    sensory.triggerHaptic('milestone', hapticsEnabled);
    onComplete(cleaned);
  };

  return (
    <div className={`min-h-[100dvh] flex flex-col justify-between px-5 py-8 max-w-md mx-auto relative overflow-hidden ${isDark ? 'bg-[#0B0D14] text-slate-100' : 'bg-[#F8F7F4] text-slate-900'}`}>
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-45" style={{ background: `radial-gradient(circle, ${accentTheme.glow}, transparent 70%)` }} />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <EmberAppIcon size={34} accentTheme={accentTheme} />
          <span className="font-black text-base tracking-tight">Ember</span>
        </div>
        <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border" style={{ backgroundColor: accentTheme.softBg, borderColor: accentTheme.softBorder, color: accentTheme.primary }}>
          Offline-First PWA
        </span>
      </div>

      <form onSubmit={handleGetStarted} className="relative z-10 my-auto py-6 space-y-6">
        <div className="text-center space-y-3 ember-modal-pop">
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute inset-0 rounded-3xl blur-xl opacity-50" style={{ backgroundColor: accentTheme.primary }} />
            <EmberAppIcon size={92} accentTheme={accentTheme} className="relative z-10 shadow-2xl" />
          </div>

          <h1 className="text-3xl font-black tracking-tight leading-tight pt-1">
            Forge Unstoppable{' '}
            <span className={`bg-gradient-to-r ${accentTheme.gradient} bg-clip-text text-transparent`}>
              Daily Streaks
            </span>
          </h1>
          <p className={`text-xs leading-relaxed max-w-xs mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            A tactile, zero-clutter habit companion engineered for momentum, milestone celebrations, and 100% on-device privacy.
          </p>
        </div>

        <div className={`rounded-3xl p-4 border space-y-2.5 ${isDark ? 'bg-[#131722]/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
          <label className="flex items-center gap-1.5 text-xs font-extrabold opacity-85">
            <User className="w-3.5 h-3.5" style={{ color: accentTheme.primary }} />
            <span>What should we call you?</span>
          </label>
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Enter your name (e.g., Alex)"
            maxLength={28}
            className={`w-full px-3.5 py-3 rounded-2xl text-sm font-bold border outline-none transition-colors ${
              isDark ? 'bg-slate-900 border-slate-700 focus:border-orange-500 text-white' : 'bg-slate-50 border-slate-200 focus:border-orange-500 text-slate-900'
            }`}
          />
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          {[
            { icon: Flame, title: 'Live Flame', desc: 'Evolves with your streak' },
            { icon: Snowflake, title: 'Freeze Shield', desc: 'Protects busy days' },
            { icon: WifiOff, title: '100% Local', desc: 'Private & works offline' }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className={`rounded-2xl p-3 border ${isDark ? 'bg-[#131722]/75 border-slate-800/80' : 'bg-white/90 border-slate-200/80'}`}>
                <div className="w-8 h-8 rounded-xl mx-auto mb-1.5 flex items-center justify-center" style={{ backgroundColor: accentTheme.softBg, color: accentTheme.primary }}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-[11px] font-extrabold">{feat.title}</p>
                <p className="text-[10px] opacity-65 mt-0.5 leading-tight">{feat.desc}</p>
              </div>
            );
          })}
        </div>

        <TactileButton
          type="submit"
          hapticsEnabled={hapticsEnabled}
          hapticType="complete"
          className={`w-full py-4 rounded-2xl text-sm font-black text-white bg-gradient-to-r ${accentTheme.btnGradient} flex items-center justify-center gap-2 shadow-xl`}
          style={{ boxShadow: `0 12px 28px -6px ${accentTheme.glow}` }}
        >
          <span>Ignite My Journey</span>
          <ArrowRight className="w-4 h-4" />
        </TactileButton>
      </form>

      <p className="relative z-10 text-center text-[11px] opacity-60 flex items-center justify-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
        <span>Zero accounts • Zero cloud tracking • Stored locally on device</span>
      </p>
    </div>
  );
};

// ============================================================================
// 10. UNIT TEST SUITE FOR STREAK ENGINE
// ============================================================================

function runStreakEngineTests() {
  const results = [];
  const assert = (name, actual, expected) => results.push({ name, passed: actual === expected, actual, expected });

  const r1 = calculateHabitStreak({ activeDays: [0, 1, 2, 3, 4, 5, 6], completedDates: ['2026-11-24', '2026-11-25', '2026-11-26'], frozenDates: [], bestStreak: 2 }, '2026-11-26');
  assert('Consecutive 3-day daily streak increments accurately', r1.currentStreak, 3);
  assert('Personal best updates automatically when exceeded', r1.bestStreak, 3);

  const r2 = calculateHabitStreak({ activeDays: [1, 2, 3, 4, 5], completedDates: ['2026-11-19', '2026-11-20', '2026-11-23'], frozenDates: [], bestStreak: 3 }, '2026-11-23');
  assert('Inactive weekend days skip cleanly without breaking Mon-Fri streak', r2.currentStreak, 3);

  const r3 = calculateHabitStreak({ activeDays: [0, 1, 2, 3, 4, 5, 6], completedDates: ['2026-11-23', '2026-11-24', '2026-11-26'], frozenDates: ['2026-11-25'], bestStreak: 3 }, '2026-11-26');
  assert('Streak Freeze preserves continuity across missed day without inflating count', r3.currentStreak, 3);

  const r4 = calculateHabitStreak({ activeDays: [0, 1, 2, 3, 4, 5, 6], completedDates: ['2026-11-20', '2026-11-21', '2026-11-22', '2026-11-23'], frozenDates: [], bestStreak: 12 }, '2026-11-26');
  assert('Unprotected missed scheduled day resets current streak to 0', r4.currentStreak, 0);
  assert('Personal best streak (12) is preserved after streak break', r4.bestStreak, 12);

  const r5 = calculateHabitStreak({ activeDays: [0, 1, 2, 3, 4, 5, 6], completedDates: ['2026-11-23', '2026-11-24', '2026-11-25'], frozenDates: [], bestStreak: 3 }, '2026-11-26');
  assert('Uncompleted today keeps yesterday’s 3-day streak intact until end of day', r5.currentStreak, 3);

  const r6 = calculateHabitStreak({ activeDays: [0, 1, 2, 3, 4, 5, 6], completedDates: ['2026-11-20', '2026-11-21', '2026-11-26'], frozenDates: [], bestStreak: 5 }, '2026-11-26');
  assert('Completing after a broken gap starts a fresh 1-day streak', r6.currentStreak, 1);

  return results;
}

// ============================================================================
// 11. MAIN APPLICATION COMPONENT
// ============================================================================

const MAIN_TABS = ['today', 'history', 'awards', 'settings'];

function App() {
  const [appState, setAppState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.habits)) return parsed;
      }
    } catch (e) {}
    const defaultTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    return generateInitialState(defaultTz);
  });

  const [activeTab, setActiveTab] = useState('today');
  const [todaySubView, setTodaySubView] = useState('checklist');
  const [burstEvent, setBurstEvent] = useState(null);
  const [toastBanner, setToastBanner] = useState(null);
  const [milestoneModal, setMilestoneModal] = useState(null);
  const [habitModal, setHabitModal] = useState({ open: false, mode: 'create', habit: null });
  const [detailHabitId, setDetailHabitId] = useState(null);
  const [hapticVisualPulse, setHapticVisualPulse] = useState(null);
  const [testResultsModal, setTestResultsModal] = useState(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [privacySheetOpen, setPrivacySheetOpen] = useState(false);

  const [historyHabitFilter, setHistoryHabitFilter] = useState('all');
  const [calendarMonthOffset, setCalendarMonthOffset] = useState(0);
  const [selectedDayKey, setSelectedDayKey] = useState(null);
  const [habitFilterStatus, setHabitFilterStatus] = useState('active');

  const [systemPrefersDark, setSystemPrefersDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)').matches : true
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (e) => setSystemPrefersDark(e.matches);
    mq.addEventListener?.('change', listener);
    return () => mq.removeEventListener?.('change', listener);
  }, []);

  const { settings } = appState;
  const isDark = settings.themeMode === 'system' ? systemPrefersDark : settings.themeMode !== 'light';

  const accentTheme = useMemo(
    () => APP_ACCENT_THEMES.find((t) => t.id === settings.accentThemeId) || APP_ACCENT_THEMES[0],
    [settings.accentThemeId]
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (e) {}
  }, [appState]);

  const todayKey = useMemo(() => getDateKeyInTimezone(new Date(), settings.timeZone), [settings.timeZone]);

  useEffect(() => {
    if (!selectedDayKey) setSelectedDayKey(todayKey);
  }, [todayKey, selectedDayKey]);

  const triggerHapticWithFeedback = useCallback((type) => {
    sensory.triggerHaptic(type, settings.hapticsEnabled, (pulseType, nativeSupported) => {
      setHapticVisualPulse({ type: pulseType, nativeSupported, id: Date.now() });
      setTimeout(() => setHapticVisualPulse(null), 650);
    });
  }, [settings.hapticsEnabled]);

  const showToast = useCallback((message, variant = 'success', subtext = '') => {
    const id = Date.now();
    setToastBanner({ id, message, variant, subtext });
    setTimeout(() => setToastBanner((curr) => (curr && curr.id === id ? null : curr)), 3400);
  }, []);

  useEffect(() => {
    if (!settings.autoFreezeEnabled || appState.lastAutoFreezeCheckDate === todayKey) return;
    const yesterdayKey = addDaysToKey(todayKey, -1);
    const yesterdayWd = getWeekdayOfKey(yesterdayKey);

    setAppState((prev) => {
      let freezesLeft = prev.freezesAvailable;
      let frozeAny = false;
      const updatedHabits = prev.habits.map((h) => {
        if (h.paused || freezesLeft <= 0) return h;
        const isScheduledYesterday = (h.activeDays || [0, 1, 2, 3, 4, 5, 6]).includes(yesterdayWd);
        const completedYesterday = (h.completedDates || []).includes(yesterdayKey);
        const frozenYesterday = (h.frozenDates || []).includes(yesterdayKey);
        const streakBeforeYesterday = calculateHabitStreak(h, addDaysToKey(yesterdayKey, -1)).currentStreak;
        if (isScheduledYesterday && !completedYesterday && !frozenYesterday && streakBeforeYesterday > 0) {
          freezesLeft -= 1;
          frozeAny = true;
          return { ...h, frozenDates: [...(h.frozenDates || []), yesterdayKey].sort() };
        }
        return h;
      });
      if (frozeAny) showToast('Streak Freeze activated to protect your missed habit yesterday.', 'freeze');
      return { ...prev, habits: updatedHabits, freezesAvailable: freezesLeft, lastAutoFreezeCheckDate: todayKey };
    });
  }, [todayKey, settings.autoFreezeEnabled, appState.lastAutoFreezeCheckDate, showToast]);

  const enrichedHabits = useMemo(() => {
    return appState.habits.map((h) => {
      const stats = calculateHabitStreak(h, todayKey);
      const accent = HABIT_CARD_COLORS.find((c) => c.id === h.colorId) || HABIT_CARD_COLORS[0];
      return { ...h, stats, accent };
    });
  }, [appState.habits, todayKey]);

  const activeHabits = useMemo(() => enrichedHabits.filter((h) => !h.paused), [enrichedHabits]);
  const pausedHabits = useMemo(() => enrichedHabits.filter((h) => h.paused), [enrichedHabits]);
  const overallStreak = useMemo(() => calculateOverallStreak(appState.habits, todayKey), [appState.habits, todayKey]);

  const levelInfo = useMemo(() => {
    const xpPerLevel = 300;
    const level = Math.floor(appState.xp / xpPerLevel) + 1;
    const currentLevelXp = appState.xp % xpPerLevel;
    const progressPct = Math.round((currentLevelXp / xpPerLevel) * 100);
    const titles = ['Ember Initiate', 'Spark Seeker', 'Flame Keeper', 'Blaze Runner', 'Inferno Adept', 'Solar Warden', 'Phoenix Master', 'Mythic Legend'];
    return { level, currentLevelXp, xpPerLevel, progressPct, rankTitle: titles[Math.min(level - 1, titles.length - 1)] };
  }, [appState.xp]);

  const achievementContext = useMemo(() => {
    const maxStreak = enrichedHabits.reduce((acc, h) => Math.max(acc, h.stats.bestStreak, h.stats.currentStreak), 0);
    const totalCompletions = enrichedHabits.reduce((acc, h) => acc + h.stats.totalCompletions, 0);
    return { maxStreak, totalCompletions, overallStreak: overallStreak.current, activeHabitsCount: activeHabits.length };
  }, [enrichedHabits, overallStreak.current, activeHabits.length]);

  useEffect(() => {
    if (!appState.hasCompletedWelcome) return;
    const newlyUnlocked = [];
    ACHIEVEMENTS_CATALOG.forEach((ach) => {
      if (!appState.unlockedAchievements[ach.id]) {
        const { current, target } = ach.getProgress(achievementContext);
        if (current >= target) newlyUnlocked.push(ach);
      }
    });
    if (newlyUnlocked.length > 0) {
      const bonusXp = newlyUnlocked.reduce((sum, a) => sum + a.xp, 0);
      setAppState((prev) => {
        const nextUnlocked = { ...prev.unlockedAchievements };
        newlyUnlocked.forEach((a) => { nextUnlocked[a.id] = todayKey; });
        return { ...prev, xp: prev.xp + bonusXp, unlockedAchievements: nextUnlocked };
      });
      const first = newlyUnlocked[0];
      sensory.playAchievementSound(settings.soundEnabled);
      triggerHapticWithFeedback('achievement');
      setBurstEvent({ id: Date.now(), isAchievement: true });
      showToast(`Achievement Unlocked: ${first.title}`, 'achievement', `+${first.xp} Bonus XP earned`);
    }
  }, [appState.hasCompletedWelcome, achievementContext, appState.unlockedAchievements, todayKey, settings.soundEnabled, triggerHapticWithFeedback, showToast]);

  const switchTabWithFeedback = (nextTab) => {
    if (nextTab === activeTab) return;
    setActiveTab(nextTab);
    sensory.triggerHaptic('tap', settings.hapticsEnabled);
    sensory.playTapSound(settings.soundEnabled);
  };

  const tabTouchStartRef = useRef({ x: 0, y: 0 });
  const handleMainTouchStart = (e) => {
    if (e.touches.length === 1) tabTouchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const handleMainTouchEnd = (e) => {
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - tabTouchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - tabTouchStartRef.current.y;
    if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      const currIdx = MAIN_TABS.indexOf(activeTab);
      if (dx < 0 && currIdx < MAIN_TABS.length - 1) switchTabWithFeedback(MAIN_TABS[currIdx + 1]);
      else if (dx > 0 && currIdx > 0) switchTabWithFeedback(MAIN_TABS[currIdx - 1]);
    }
  };

  const handleToggleCompleteToday = (habitId) => {
    const targetHabit = enrichedHabits.find((h) => h.id === habitId);
    if (!targetHabit) return;

    if (targetHabit.stats.completedToday) {
      setAppState((prev) => ({
        ...prev,
        xp: Math.max(0, prev.xp - 25),
        habits: prev.habits.map((h) => h.id === habitId ? { ...h, completedDates: (h.completedDates || []).filter((d) => d !== todayKey) } : h)
      }));
      sensory.playUndoSound(settings.soundEnabled);
      triggerHapticWithFeedback('tap');
      showToast(`Unmarked "${targetHabit.name}" for today`, 'neutral');
      return;
    }

    const updatedCompletedDates = [...new Set([...(targetHabit.completedDates || []), todayKey])].sort();
    const updatedFrozenDates = (targetHabit.frozenDates || []).filter((d) => d !== todayKey);
    const nextStats = calculateHabitStreak({ ...targetHabit, completedDates: updatedCompletedDates, frozenDates: updatedFrozenDates }, todayKey);
    const newStreak = nextStats.currentStreak;
    const isMilestone = MILESTONE_DAYS.includes(newStreak);
    const xpGain = isMilestone ? 125 : 25;
    const earnedFreeze = newStreak === 14 || newStreak === 30 || newStreak === 50 || newStreak === 100;

    setAppState((prev) => ({
      ...prev,
      xp: prev.xp + xpGain,
      freezesAvailable: earnedFreeze ? Math.min(prev.maxFreezes, prev.freezesAvailable + 1) : prev.freezesAvailable,
      habits: prev.habits.map((h) =>
        h.id === habitId
          ? { ...h, completedDates: updatedCompletedDates, frozenDates: updatedFrozenDates, bestStreak: Math.max(h.bestStreak || 0, nextStats.bestStreak) }
          : h
      )
    }));

    setBurstEvent({ id: Date.now(), isMilestone, streak: newStreak });

    if (isMilestone) {
      sensory.playMilestoneSound(settings.soundEnabled);
      triggerHapticWithFeedback('milestone');
      setMilestoneModal({ habitName: targetHabit.name, iconId: targetHabit.iconId, streak: newStreak, xpGain, earnedFreeze });
    } else {
      sensory.playCompletionSound(settings.soundEnabled);
      triggerHapticWithFeedback('complete');
      const quote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
      showToast(quote, 'fire', `${targetHabit.name} • ${newStreak}-day streak • +${xpGain} XP`);
    }
  };

  const handleSaveHabit = (formData) => {
    if (habitModal.mode === 'create') {
      const newHabit = {
        id: `hab_${Date.now()}`,
        name: formData.name.trim(),
        description: formData.description.trim(),
        iconId: formData.iconId,
        colorId: formData.colorId,
        target: formData.target.trim() || '1 session',
        activeDays: formData.activeDays.length > 0 ? formData.activeDays : [0, 1, 2, 3, 4, 5, 6],
        reminderTime: formData.reminderTime || '20:00',
        paused: false,
        createdAt: todayKey,
        completedDates: [],
        frozenDates: [],
        bestStreak: 0
      };
      setAppState((prev) => ({ ...prev, habits: [newHabit, ...prev.habits] }));
      sensory.playCompletionSound(settings.soundEnabled);
      triggerHapticWithFeedback('complete');
      showToast(`Created "${newHabit.name}"! Light your first spark today.`, 'fire');
    } else if (habitModal.mode === 'edit' && habitModal.habit) {
      setAppState((prev) => ({
        ...prev,
        habits: prev.habits.map((h) =>
          h.id === habitModal.habit.id
            ? {
                ...h,
                name: formData.name.trim(),
                description: formData.description.trim(),
                iconId: formData.iconId,
                colorId: formData.colorId,
                target: formData.target.trim() || '1 session',
                activeDays: formData.activeDays.length > 0 ? formData.activeDays : [0, 1, 2, 3, 4, 5, 6],
                reminderTime: formData.reminderTime || '20:00'
              }
            : h
        )
      }));
      triggerHapticWithFeedback('tap');
      showToast(`Updated "${formData.name.trim()}"`, 'success');
    }
    setHabitModal({ open: false, mode: 'create', habit: null });
  };

  const handleTogglePauseHabit = (habitId) => {
    const target = appState.habits.find((h) => h.id === habitId);
    if (!target) return;
    setAppState((prev) => ({ ...prev, habits: prev.habits.map((h) => (h.id === habitId ? { ...h, paused: !h.paused } : h)) }));
    triggerHapticWithFeedback('tap');
    showToast(target.paused ? `Resumed "${target.name}"` : `Paused "${target.name}" — streak preserved`, 'neutral');
  };

  const handleDeleteHabit = (habitId) => {
    const target = appState.habits.find((h) => h.id === habitId);
    setAppState((prev) => ({ ...prev, habits: prev.habits.filter((h) => h.id !== habitId) }));
    if (detailHabitId === habitId) setDetailHabitId(null);
    triggerHapticWithFeedback('tap');
    showToast(`Deleted "${target?.name || 'Habit'}"`, 'neutral');
  };

  const handleApplyManualFreezeYesterday = (habitId) => {
    if (appState.freezesAvailable <= 0) {
      showToast('No Streak Freezes available! Earn more at 14-day milestones.', 'neutral');
      return;
    }
    const yesterdayKey = addDaysToKey(todayKey, -1);
    setAppState((prev) => ({
      ...prev,
      freezesAvailable: Math.max(0, prev.freezesAvailable - 1),
      habits: prev.habits.map((h) => (h.id === habitId ? { ...h, frozenDates: [...new Set([...(h.frozenDates || []), yesterdayKey])].sort() } : h))
    }));
    sensory.playAchievementSound(settings.soundEnabled);
    triggerHapticWithFeedback('milestone');
    showToast('Streak Freeze applied to yesterday!', 'freeze');
  };

  const timeGreetingInfo = useMemo(() => {
    let h = new Date().getHours();
    try {
      const hourStr = new Intl.DateTimeFormat('en-US', { timeZone: settings.timeZone || undefined, hour: 'numeric', hour12: false }).format(new Date());
      h = parseInt(hourStr, 10);
    } catch (e) {}
    if (h < 12) return { text: 'Good morning', Icon: Sunrise };
    if (h < 17) return { text: 'Good afternoon', Icon: Sun };
    return { text: 'Good evening', Icon: Sunset };
  }, [settings.timeZone]);

  const currentWeekDays = useMemo(() => {
    const todayWd = getWeekdayOfKey(todayKey);
    const startOffset = settings.weekStart === 'sunday' ? -todayWd : todayWd === 0 ? -6 : -(todayWd - 1);
    return Array.from({ length: 7 }).map((_, i) => {
      const key = addDaysToKey(todayKey, startOffset + i);
      const wd = getWeekdayOfKey(key);
      const dayLabel = ['S', 'M', 'T', 'W', 'T', 'F', 'S'][wd];
      const dayNum = parseInt(key.split('-')[2], 10);
      const completedCount = activeHabits.filter((h) => (h.completedDates || []).includes(key)).length;
      const frozenCount = activeHabits.filter((h) => (h.frozenDates || []).includes(key)).length;
      const scheduledCount = activeHabits.filter((h) => (h.activeDays || [0, 1, 2, 3, 4, 5, 6]).includes(wd)).length;
      return { key, dayLabel, dayNum, isToday: key === todayKey, isFuture: key > todayKey, completedCount, frozenCount, scheduledCount, allDone: scheduledCount > 0 && completedCount >= scheduledCount };
    });
  }, [todayKey, settings.weekStart, activeHabits]);

  const analyticsData = useMemo(() => {
    const totalCompletions = enrichedHabits.reduce((sum, h) => sum + h.stats.totalCompletions, 0);
    const last7Days = Array.from({ length: 7 }).map((_, idx) => {
      const key = addDaysToKey(todayKey, -(6 - idx));
      const wd = getWeekdayOfKey(key);
      const label = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][wd];
      const completed = activeHabits.filter((h) => (h.completedDates || []).includes(key)).length;
      const scheduled = Math.max(1, activeHabits.filter((h) => (h.activeDays || [0, 1, 2, 3, 4, 5, 6]).includes(wd)).length);
      return { key, label, completed, scheduled, pct: Math.min(100, Math.round((completed / scheduled) * 100)) };
    });

    let scheduled30 = 0;
    let completed30 = 0;
    for (let i = 0; i < 30; i++) {
      const k = addDaysToKey(todayKey, -i);
      const wd = getWeekdayOfKey(k);
      activeHabits.forEach((h) => {
        if ((h.activeDays || [0, 1, 2, 3, 4, 5, 6]).includes(wd)) {
          scheduled30 += 1;
          if ((h.completedDates || []).includes(k) || (h.frozenDates || []).includes(k)) completed30 += 1;
        }
      });
    }
    const monthlyConsistencyPct = scheduled30 > 0 ? Math.round((completed30 / scheduled30) * 100) : 0;
    const weeklyConsistencyPct = last7Days.length > 0 ? Math.round(last7Days.reduce((s, d) => s + d.pct, 0) / last7Days.length) : 0;
    return { totalCompletions, last7Days, monthlyConsistencyPct, weeklyConsistencyPct };
  }, [enrichedHabits, activeHabits, todayKey]);

  const dailyProgressPct =
    overallStreak.scheduledTodayCount > 0
      ? Math.min(100, Math.round((overallStreak.completedTodayCount / overallStreak.scheduledTodayCount) * 100))
      : 0;

  if (!appState.hasCompletedWelcome) {
    return (
      <WelcomeScreen
        isDark={isDark}
        accentTheme={accentTheme}
        initialName={appState.userName}
        hapticsEnabled={settings.hapticsEnabled}
        soundEnabled={settings.soundEnabled}
        onComplete={(chosenName) => setAppState((prev) => ({ ...prev, userName: chosenName, hasCompletedWelcome: true }))}
      />
    );
  }

  const GreetingIcon = timeGreetingInfo.Icon;

  return (
    <div className={`min-h-[100dvh] transition-colors duration-300 font-sans antialiased overflow-x-hidden ${isDark ? 'bg-[#0B0D14] text-slate-100' : 'bg-[#F8F7F4] text-slate-900'}`}>
      <style>{`
        @keyframes flameSwayOuter { 0%, 100% { transform: scaleY(1) scaleX(1) skewX(0deg); } 25% { transform: scaleY(1.05) scaleX(0.97) skewX(-2.2deg); } 50% { transform: scaleY(0.97) scaleX(1.03) skewX(1.8deg); } 75% { transform: scaleY(1.04) scaleX(0.98) skewX(-1.2deg); } }
        @keyframes flameSwayMid { 0%, 100% { transform: scaleY(1) skewX(0deg); } 33% { transform: scaleY(1.07) skewX(2.5deg); } 66% { transform: scaleY(0.95) skewX(-2.5deg); } }
        @keyframes flameCorePulse { 0%, 100% { transform: scale(1); opacity: 0.9; } 50% { transform: scale(1.08, 1.12); opacity: 1; } }
        @keyframes auraBreath { 0%, 100% { opacity: 0.72; transform: scale(1.08); } 50% { opacity: 1; transform: scale(1.22); } }
        @keyframes sparkRise1 { 0% { transform: translateY(0) scale(1); opacity: 0; } 25% { opacity: 1; } 100% { transform: translateY(-28px) translateX(-6px) scale(0.2); opacity: 0; } }
        @keyframes sparkRise2 { 0% { transform: translateY(0) scale(1); opacity: 0; } 30% { opacity: 0.95; } 100% { transform: translateY(-32px) translateX(7px) scale(0.2); opacity: 0; } }
        @keyframes confettiBurst { 0% { transform: translate(0, 0) rotate(0deg) scale(var(--scale)); opacity: 1; } 75% { opacity: 1; } 100% { transform: translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(0.3); opacity: 0; } }
        @keyframes rippleExpand { 0% { transform: scale(0.2); opacity: 0.65; } 100% { transform: scale(9); opacity: 0; } }
        @keyframes cardShockwave { 0% { transform: scale(0.98); opacity: 0.85; } 100% { transform: scale(1.04, 1.14); opacity: 0; } }
        @keyframes slideDownFade { 0% { transform: translateY(-18px) scale(0.95); opacity: 0; } 100% { transform: translateY(0) scale(1); opacity: 1; } }
        @keyframes popIn { 0% { transform: scale(0.9); opacity: 0; } 70% { transform: scale(1.02); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
        @keyframes tabFadeSlide { 0% { opacity: 0; transform: translateY(8px); } 100% { opacity: 1; transform: translateY(0); } }
        .ember-flame-outer { animation: flameSwayOuter 2.4s ease-in-out infinite; }
        .ember-flame-mid { animation: flameSwayMid 1.85s ease-in-out infinite; }
        .ember-flame-core { animation: flameCorePulse 1.4s ease-in-out infinite; }
        .ember-aura-pulse { animation: auraBreath 2.8s ease-in-out infinite; }
        .ember-spark-1 { animation: sparkRise1 2.1s ease-out infinite; }
        .ember-spark-2 { animation: sparkRise2 2.6s ease-out infinite 0.7s; }
        .ember-spark-3 { animation: sparkRise1 1.9s ease-out infinite 1.2s; }
        .ember-confetti-piece { animation: confettiBurst 1.35s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .ember-ripple-wave { animation: rippleExpand 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .ember-card-shockwave { animation: cardShockwave 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .ember-toast-enter { animation: slideDownFade 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .ember-modal-pop { animation: popIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .ember-tab-enter { animation: tabFadeSlide 0.24s ease-out forwards; }
      `}</style>

      <ConfettiOverlay burstEvent={burstEvent} reducedMotion={settings.reducedMotion} />

      {toastBanner && (
        <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
          <div
            className={`ember-toast-enter pointer-events-auto max-w-md w-full rounded-2xl px-4 py-3 shadow-2xl border backdrop-blur-xl flex items-center gap-3 ${
              toastBanner.variant === 'fire'
                ? `bg-gradient-to-r ${accentTheme.btnGradient} text-white border-white/25`
                : toastBanner.variant === 'achievement'
                ? 'bg-gradient-to-r from-violet-700/95 via-indigo-700/95 to-amber-600/95 text-white border-amber-300/40'
                : toastBanner.variant === 'freeze'
                ? 'bg-gradient-to-r from-sky-700/95 to-cyan-600/95 text-white border-cyan-300/40'
                : isDark ? 'bg-slate-800/95 text-slate-100 border-slate-700' : 'bg-white/95 text-slate-900 border-slate-200'
            }`}
          >
            <div className="flex-shrink-0">
              {toastBanner.variant === 'fire' ? <Flame className="w-5 h-5 text-white fill-white animate-bounce" /> :
               toastBanner.variant === 'achievement' ? <Trophy className="w-5 h-5 text-yellow-300" /> :
               toastBanner.variant === 'freeze' ? <Snowflake className="w-5 h-5 text-cyan-200" /> :
               <Sparkles className="w-5 h-5" style={{ color: accentTheme.primary }} />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-extrabold leading-snug">{toastBanner.message}</p>
              {toastBanner.subtext && <p className="text-[11px] opacity-90 font-semibold mt-0.5">{toastBanner.subtext}</p>}
            </div>
            <button onClick={() => setToastBanner(null)} className="p-1 rounded-lg opacity-75 hover:opacity-100" aria-label="Dismiss notification">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div onTouchStart={handleMainTouchStart} onTouchEnd={handleMainTouchEnd} className="max-w-md mx-auto min-h-[100dvh] flex flex-col pb-24 relative">
        <header className={`sticky top-0 z-30 backdrop-blur-xl border-b transition-colors ${isDark ? 'bg-[#0B0D14]/88 border-slate-800/80' : 'bg-[#F8F7F4]/88 border-slate-200/80'}`}>
          <div className="px-4 py-2.5 flex items-center justify-between gap-2">
            <button onClick={() => switchTabWithFeedback('today')} className="flex items-center gap-2.5 group focus:outline-none">
              <EmberAppIcon size={36} accentTheme={accentTheme} className="group-hover:scale-105 transition-transform shadow-md rounded-xl" />
              <div className="text-left">
                <span className={`font-black text-base tracking-tight bg-gradient-to-r ${accentTheme.gradient} bg-clip-text text-transparent`}>Ember</span>
                <span className="block text-[10px] font-bold opacity-55 leading-none">{appState.userName}</span>
              </div>
            </button>

            <div className="flex items-center gap-2">
              {hapticVisualPulse && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-extrabold animate-pulse" style={{ backgroundColor: accentTheme.softBg, color: accentTheme.primary }}>
                  <Smartphone className="w-3 h-3" /><span>Pulse</span>
                </span>
              )}

              <TactileButton
                onClick={() => switchTabWithFeedback('awards')}
                hapticsEnabled={settings.hapticsEnabled}
                title="Streak Freeze Inventory"
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold border ${isDark ? 'bg-sky-500/10 border-sky-500/25 text-sky-400' : 'bg-sky-50 border-sky-200 text-sky-700'}`}
              >
                <Snowflake className="w-3.5 h-3.5 text-sky-400" />
                <span>{appState.freezesAvailable}</span>
              </TactileButton>

              <TactileButton
                onClick={() => switchTabWithFeedback('settings')}
                hapticsEnabled={settings.hapticsEnabled}
                ariaLabel="Open Settings"
                className={`p-2 rounded-xl border ${activeTab === 'settings' ? 'text-white border-transparent' : isDark ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'}`}
                style={activeTab === 'settings' ? { backgroundColor: accentTheme.primary } : undefined}
              >
                <SettingsIcon className="w-4 h-4" />
              </TactileButton>
            </div>
          </div>
        </header>

        <main key={activeTab} className="ember-tab-enter flex-1 px-4 pt-4 space-y-5">
          {activeTab === 'today' && (
            <>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1" style={{ color: accentTheme.primary }}>
                    <GreetingIcon className="w-3.5 h-3.5" />
                    <span>{formatDisplayDate(todayKey, true)}</span>
                  </p>
                  <h1 className="text-xl font-black tracking-tight truncate mt-0.5">
                    {timeGreetingInfo.text}, {appState.userName}
                  </h1>
                </div>

                <TactileButton
                  onClick={() => setHabitModal({ open: true, mode: 'create', habit: null })}
                  hapticsEnabled={settings.hapticsEnabled}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r ${accentTheme.btnGradient} shadow-lg flex-shrink-0`}
                  style={{ boxShadow: `0 8px 20px -4px ${accentTheme.glow}` }}
                >
                  <Plus className="w-4 h-4" />
                  <span>New Habit</span>
                </TactileButton>
              </div>

              <section className={`relative overflow-hidden rounded-3xl p-4 sm:p-5 border transition-all ${isDark ? 'bg-gradient-to-br from-[#151926] via-[#171B29] to-[#1C1822] border-slate-800 shadow-2xl' : 'bg-white border-slate-200/90 shadow-lg shadow-slate-200/50'}`}>
                <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full blur-3xl pointer-events-none opacity-45" style={{ backgroundColor: accentTheme.primary }} />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className={`p-1.5 rounded-2xl border ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200/80'}`}>
                      <StreakFlame streak={overallStreak.current} size={60} burst={Boolean(burstEvent)} reducedMotion={settings.reducedMotion} />
                    </div>

                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold mb-1" style={{ backgroundColor: accentTheme.softBg, color: accentTheme.primary }}>
                        {getFlameTier(overallStreak.current).label}
                      </span>
                      <div className="text-3xl font-black tracking-tight leading-none flex items-baseline gap-1.5">
                        <RollingNumber value={overallStreak.current} className="tabular-nums" />
                        <span className={`bg-gradient-to-r ${accentTheme.gradient} bg-clip-text text-transparent`}>
                          Day{overallStreak.current === 1 ? '' : 's'}
                        </span>
                      </div>
                      <p className={`text-[11px] mt-1 font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Level {levelInfo.level} • {levelInfo.rankTitle} ({appState.xp} XP)
                      </p>
                    </div>
                  </div>
                </div>

                <div className={`mt-4 pt-3.5 border-t ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>
                      Today's Goal ({overallStreak.completedTodayCount}/{overallStreak.scheduledTodayCount})
                    </span>
                    <span style={{ color: accentTheme.primary }}>{dailyProgressPct}%</span>
                  </div>
                  <div className={`w-full h-2 rounded-full overflow-hidden mb-3.5 ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                    <div className={`h-full rounded-full bg-gradient-to-r ${accentTheme.gradient} transition-all duration-500`} style={{ width: `${dailyProgressPct}%` }} />
                  </div>

                  <div className="grid grid-cols-7 gap-1.5">
                    {currentWeekDays.map((day) => {
                      const hasFire = day.completedCount > 0;
                      const hasFreeze = !hasFire && day.frozenCount > 0;
                      return (
                        <button
                          key={day.key}
                          onClick={() => { setSelectedDayKey(day.key); switchTabWithFeedback('history'); }}
                          className={`flex flex-col items-center py-1.5 px-1 rounded-2xl border transition-all active:scale-95 ${
                            day.isToday
                              ? isDark ? 'bg-slate-900/90 text-white shadow-sm' : 'bg-slate-50 text-slate-900 shadow-sm'
                              : isDark ? 'bg-slate-900/45 border-slate-800/80 text-slate-400' : 'bg-slate-50/70 border-slate-200/70 text-slate-600'
                          }`}
                          style={day.isToday ? { borderColor: accentTheme.primary } : undefined}
                        >
                          <span className="text-[10px] font-bold uppercase">{day.dayLabel}</span>
                          <div className="my-1 w-6 h-6 rounded-full flex items-center justify-center">
                            {hasFire ? (
                              <div
                                className={`w-6 h-6 rounded-full flex items-center justify-center ${day.allDone ? `bg-gradient-to-br ${accentTheme.btnGradient} text-white` : ''}`}
                                style={!day.allDone ? { backgroundColor: accentTheme.softBg, color: accentTheme.primary } : undefined}
                              >
                                <Flame className="w-3.5 h-3.5 fill-current" />
                              </div>
                            ) : hasFreeze ? (
                              <div className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center">
                                <Snowflake className="w-3.5 h-3.5" />
                              </div>
                            ) : (
                              <span className={`text-[11px] font-bold ${day.isFuture ? 'opacity-35' : 'opacity-70'}`}>{day.dayNum}</span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-black tracking-tight">Your Habits</h2>
                    <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200/80 text-slate-700'}`}>
                      {activeHabits.length}
                    </span>
                  </div>

                  <div className={`inline-flex p-0.5 rounded-xl border text-[11px] font-extrabold ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <button
                      onClick={() => setTodaySubView('checklist')}
                      className={`px-2.5 py-1 rounded-lg transition-colors ${todaySubView === 'checklist' ? 'text-white' : 'opacity-65'}`}
                      style={todaySubView === 'checklist' ? { backgroundColor: accentTheme.primary } : undefined}
                    >
                      Today
                    </button>
                    <button
                      onClick={() => setTodaySubView('manage')}
                      className={`px-2.5 py-1 rounded-lg transition-colors ${todaySubView === 'manage' ? 'text-white' : 'opacity-65'}`}
                      style={todaySubView === 'manage' ? { backgroundColor: accentTheme.primary } : undefined}
                    >
                      Manage
                    </button>
                  </div>
                </div>

                {todaySubView === 'checklist' ? (
                  activeHabits.length === 0 ? (
                    <div className={`rounded-3xl p-6 text-center border border-dashed space-y-4 ${isDark ? 'border-slate-800 bg-slate-900/40' : 'border-slate-300 bg-white/80'}`}>
                      <div>
                        <StreakFlame streak={0} size={52} className="mx-auto mb-2" />
                        <h3 className="font-extrabold text-base">Start Your First Streak</h3>
                        <p className="text-xs opacity-70 max-w-xs mx-auto mt-1">
                          Create a custom daily habit or tap a quick-start template below. Everything is saved locally on your device.
                        </p>
                      </div>

                      <TactileButton
                        onClick={() => setHabitModal({ open: true, mode: 'create', habit: null })}
                        hapticsEnabled={settings.hapticsEnabled}
                        className={`w-full py-3 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r ${accentTheme.btnGradient} shadow-lg`}
                        style={{ boxShadow: `0 8px 20px -4px ${accentTheme.glow}` }}
                      >
                        + Create Custom Habit
                      </TactileButton>

                      <div className="pt-2 border-t border-slate-500/15 text-left">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider opacity-60 mb-2">Quick-Start Templates</p>
                        <div className="grid grid-cols-2 gap-2">
                          {QUICK_STARTER_HABITS.map((tpl) => {
                            const cardAccent = HABIT_CARD_COLORS.find((c) => c.id === tpl.colorId) || HABIT_CARD_COLORS[0];
                            return (
                              <TactileButton
                                key={tpl.name}
                                onClick={() =>
                                  handleSaveHabit({
                                    name: tpl.name, description: tpl.description, iconId: tpl.iconId,
                                    colorId: tpl.colorId, target: tpl.target, activeDays: [0, 1, 2, 3, 4, 5, 6],
                                    reminderTime: settings.dailyReminderTime || '20:00'
                                  })
                                }
                                hapticsEnabled={settings.hapticsEnabled}
                                className={`p-2.5 rounded-2xl border text-left flex items-center gap-2 ${isDark ? 'bg-[#131722] border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300'}`}
                              >
                                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: cardAccent.bg, color: cardAccent.primary }}>
                                  {renderHabitVectorIcon(tpl.iconId, 'w-4 h-4')}
                                </div>
                                <div className="min-w-0">
                                  <p className="text-[11px] font-extrabold truncate">{tpl.name}</p>
                                  <p className="text-[10px] opacity-60 truncate">{tpl.target}</p>
                                </div>
                              </TactileButton>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <p className="text-[11px] opacity-55 font-semibold px-1">
                        Tip: Swipe right on any habit card or tap Complete to log today.
                      </p>
                      {activeHabits.map((habit) => (
                        <SwipeableHabitCard
                          key={habit.id}
                          habit={habit}
                          isDark={isDark}
                          accentTheme={accentTheme}
                          reducedMotion={settings.reducedMotion}
                          hapticsEnabled={settings.hapticsEnabled}
                          onToggleComplete={handleToggleCompleteToday}
                          onOpenDetail={(id) => setDetailHabitId(id)}
                        />
                      ))}
                    </div>
                  )
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5">
                      {[
                        { id: 'active', label: `Active (${activeHabits.length})` },
                        { id: 'paused', label: `Paused (${pausedHabits.length})` },
                        { id: 'all', label: `All (${enrichedHabits.length})` }
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setHabitFilterStatus(tab.id)}
                          className={`px-3 py-1 rounded-xl text-[11px] font-extrabold transition-all ${habitFilterStatus === tab.id ? 'text-white' : isDark ? 'bg-slate-900 text-slate-400' : 'bg-white text-slate-600 border border-slate-200'}`}
                          style={habitFilterStatus === tab.id ? { backgroundColor: accentTheme.primary } : undefined}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {enrichedHabits
                      .filter((h) => (habitFilterStatus === 'all' ? true : habitFilterStatus === 'paused' ? h.paused : !h.paused))
                      .map((habit) => {
                        const { stats, accent } = habit;
                        const dayLabels = settings.weekStart === 'sunday' ? WEEKDAY_LABELS_SUN : WEEKDAY_LABELS_MON;
                        return (
                          <div key={habit.id} className={`rounded-3xl p-4 border space-y-3 ${habit.paused ? (isDark ? 'bg-slate-900/40 border-slate-800/70 opacity-75' : 'bg-slate-100/70 border-slate-200 opacity-80') : isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                            <div className="flex items-center justify-between gap-2.5">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: accent.bg, border: `1px solid ${accent.border}`, color: accent.primary }}>
                                  {renderHabitVectorIcon(habit.iconId, 'w-5 h-5')}
                                </div>
                                <div className="min-w-0">
                                  <h3 className="font-extrabold text-sm truncate">{habit.name}</h3>
                                  <p className="text-[11px] opacity-65 truncate">{habit.target} • Reminder {habit.reminderTime}</p>
                                </div>
                              </div>

                              <div className="flex items-center gap-1">
                                <TactileButton onClick={() => setHabitModal({ open: true, mode: 'edit', habit })} hapticsEnabled={settings.hapticsEnabled} ariaLabel="Edit habit" className={`p-2 rounded-xl border ${isDark ? 'border-slate-800 text-slate-300' : 'border-slate-200 text-slate-700'}`}>
                                  <Edit3 className="w-3.5 h-3.5" />
                                </TactileButton>
                                <TactileButton onClick={() => handleTogglePauseHabit(habit.id)} hapticsEnabled={settings.hapticsEnabled} ariaLabel={habit.paused ? 'Resume habit' : 'Pause habit'} className={`p-2 rounded-xl border text-amber-500 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                                  {habit.paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                                </TactileButton>
                                <TactileButton onClick={() => handleDeleteHabit(habit.id)} hapticsEnabled={settings.hapticsEnabled} ariaLabel="Delete habit" className={`p-2 rounded-xl border text-rose-500 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                                  <Trash2 className="w-3.5 h-3.5" />
                                </TactileButton>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-slate-500/15">
                              <div className="flex items-center gap-1">
                                {dayLabels.map((d) => {
                                  const active = (habit.activeDays || []).includes(d.day);
                                  return (
                                    <span key={d.day} className={`w-6 h-6 rounded-lg text-[10px] font-extrabold flex items-center justify-center ${active ? 'text-white' : isDark ? 'bg-slate-800 text-slate-500' : 'bg-slate-100 text-slate-400'}`} style={active ? { backgroundColor: accent.primary } : undefined}>
                                      {d.short}
                                    </span>
                                  );
                                })}
                              </div>
                              <span className="text-[11px] font-bold opacity-70">{stats.currentStreak}d streak • Best {stats.bestStreak}d</span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </section>
            </>
          )}

          {activeTab === 'history' && (
            <HistoryCalendarView
              isDark={isDark} accentTheme={accentTheme} todayKey={todayKey} habits={enrichedHabits}
              habitFilter={historyHabitFilter} setHabitFilter={setHistoryHabitFilter}
              monthOffset={calendarMonthOffset} setMonthOffset={setCalendarMonthOffset}
              selectedDayKey={selectedDayKey || todayKey} setSelectedDayKey={setSelectedDayKey}
              weekStart={settings.weekStart} freezesAvailable={appState.freezesAvailable}
              onApplyFreeze={handleApplyManualFreezeYesterday}
            />
          )}

          {activeTab === 'awards' && (
            <section className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <div className={`rounded-3xl p-4 border ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-70">Rank & XP</span>
                    <Zap className="w-4 h-4" style={{ color: accentTheme.primary }} />
                  </div>
                  <p className="text-xl font-black mt-1">Level {levelInfo.level}</p>
                  <p className="text-[11px] font-semibold opacity-70">{levelInfo.rankTitle}</p>
                  <div className={`w-full h-1.5 rounded-full mt-2.5 overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                    <div className={`h-full rounded-full bg-gradient-to-r ${accentTheme.gradient}`} style={{ width: `${levelInfo.progressPct}%` }} />
                  </div>
                </div>

                <div className={`rounded-3xl p-4 border ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-400">Freeze Vault</span>
                    <Snowflake className="w-4 h-4 text-sky-400" />
                  </div>
                  <p className="text-xl font-black mt-1">{appState.freezesAvailable} / {appState.maxFreezes}</p>
                  <p className="text-[11px] font-semibold opacity-70">Active streak shields</p>
                  <div className="flex gap-1 mt-2.5">
                    {Array.from({ length: appState.maxFreezes }).map((_, idx) => (
                      <div key={idx} className={`h-1.5 flex-1 rounded-full ${idx < appState.freezesAvailable ? 'bg-sky-400' : isDark ? 'bg-slate-800' : 'bg-slate-200'}`} />
                    ))}
                  </div>
                </div>
              </div>

              <div className={`rounded-3xl p-4 border ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-extrabold text-sm">7-Day Consistency</h3>
                    <p className="text-[11px] opacity-65">30d adherence: {analyticsData.monthlyConsistencyPct}% • Total logs: {analyticsData.totalCompletions}</p>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-xl" style={{ backgroundColor: accentTheme.softBg, color: accentTheme.primary }}>
                    {analyticsData.weeklyConsistencyPct}%
                  </span>
                </div>

                <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
                  {analyticsData.last7Days.map((d) => (
                    <div key={d.key} className="flex flex-col items-center h-full justify-end gap-1.5">
                      <div className={`w-full h-20 rounded-xl p-0.5 flex items-end ${isDark ? 'bg-slate-800/80' : 'bg-slate-100'}`}>
                        <div className={`w-full rounded-lg bg-gradient-to-t ${accentTheme.btnGradient} transition-all duration-500`} style={{ height: `${Math.max(10, d.pct)}%` }} />
                      </div>
                      <span className="text-[10px] font-bold opacity-70">{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-black">
                  Milestones & Badges ({Object.keys(appState.unlockedAchievements).length}/{ACHIEVEMENTS_CATALOG.length})
                </h3>

                <div className="space-y-2.5">
                  {ACHIEVEMENTS_CATALOG.map((ach) => {
                    const unlockedDate = appState.unlockedAchievements[ach.id];
                    const isUnlocked = Boolean(unlockedDate);
                    const { current, target } = ach.getProgress(achievementContext);
                    const pct = Math.min(100, Math.round((current / target) * 100));

                    return (
                      <div
                        key={ach.id}
                        onClick={() => {
                          if (isUnlocked) {
                            sensory.playAchievementSound(settings.soundEnabled);
                            triggerHapticWithFeedback('achievement');
                            setBurstEvent({ id: Date.now(), isAchievement: true });
                            showToast(`${ach.title} — Unlocked on ${formatDisplayDate(unlockedDate)}`, 'achievement');
                          }
                        }}
                        className={`rounded-3xl p-4 border transition-all ${
                          isUnlocked
                            ? isDark ? 'bg-[#151A28] border-amber-500/35 cursor-pointer active:scale-[0.98]' : 'bg-white border-amber-300 cursor-pointer active:scale-[0.98] shadow-sm'
                            : isDark ? 'bg-[#12151E] border-slate-800/80 opacity-75' : 'bg-white/70 border-slate-200 opacity-80'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: isUnlocked ? `${ach.color}22` : isDark ? '#1E293B' : '#F1F5F9', color: isUnlocked ? ach.color : '#64748B' }}>
                            {renderAchievementIcon(ach.iconId, 'w-6 h-6')}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-extrabold text-sm truncate">{ach.title}</h4>
                              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full flex-shrink-0 ${isUnlocked ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-500'}`}>
                                {isUnlocked ? 'Unlocked' : `+${ach.xp} XP`}
                              </span>
                            </div>
                            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{ach.description}</p>

                            <div className="mt-2.5 flex items-center gap-2">
                              <div className={`flex-1 h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                                <div className={`h-full rounded-full transition-all duration-500 ${isUnlocked ? 'bg-emerald-400' : `bg-gradient-to-r ${accentTheme.btnGradient}`}`} style={{ width: `${pct}%` }} />
                              </div>
                              <span className="text-[10px] font-extrabold opacity-75">{current}/{target}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {activeTab === 'settings' && (
            <SettingsPage
              isDark={isDark} accentTheme={accentTheme} appState={appState} setAppState={setAppState}
              showToast={showToast} triggerHapticWithFeedback={triggerHapticWithFeedback}
              onRunTests={() => setTestResultsModal(runStreakEngineTests())}
              onOpenReset={() => setConfirmResetOpen(true)}
              onOpenPrivacy={() => setPrivacySheetOpen(true)}
              onReplayWelcome={() => setAppState((prev) => ({ ...prev, hasCompletedWelcome: false }))}
            />
          )}
        </main>
      </div>

      <nav className={`fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl px-3 py-1.5 ${isDark ? 'bg-[#0B0D14]/92 border-slate-800' : 'bg-white/92 border-slate-200'}`}>
        <div className="max-w-md mx-auto grid grid-cols-4 gap-1.5">
          {[
            { id: 'today', label: 'Today', icon: Flame },
            { id: 'history', label: 'Calendar', icon: CalendarIcon },
            { id: 'awards', label: 'Awards', icon: Trophy },
            { id: 'settings', label: 'Settings', icon: SettingsIcon }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <TactileButton
                key={item.id}
                onClick={() => switchTabWithFeedback(item.id)}
                hapticsEnabled={settings.hapticsEnabled}
                hapticType="tap"
                className={`flex flex-col items-center justify-center py-2 rounded-2xl transition-all ${active ? 'font-extrabold' : isDark ? 'text-slate-400 hover:text-slate-200 font-semibold' : 'text-slate-500 hover:text-slate-900 font-semibold'}`}
                style={active ? { backgroundColor: accentTheme.softBg, color: accentTheme.primary } : undefined}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] mt-0.5">{item.label}</span>
              </TactileButton>
            );
          })}
        </div>
      </nav>

      {milestoneModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className={`ember-modal-pop max-w-sm w-full rounded-3xl p-6 text-center border shadow-2xl relative overflow-hidden ${isDark ? 'bg-gradient-to-b from-[#1E1A24] to-[#12151F] border-amber-500/40 text-white' : 'bg-gradient-to-b from-amber-50 to-white border-amber-300 text-slate-900'}`}>
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3" style={{ backgroundColor: accentTheme.softBg, color: accentTheme.primary }}>
                <Sparkles className="w-3.5 h-3.5" /><span>Streak Milestone</span>
              </span>
              <div className="my-2 flex justify-center">
                <StreakFlame streak={milestoneModal.streak} size={100} burst={true} reducedMotion={settings.reducedMotion} />
              </div>
              <h2 className={`text-4xl font-black bg-gradient-to-r ${accentTheme.gradient} bg-clip-text text-transparent`}>
                {milestoneModal.streak} Days!
              </h2>
              <div className="inline-flex items-center gap-1.5 font-extrabold text-sm mt-1.5">
                <span style={{ color: accentTheme.primary }}>{renderHabitVectorIcon(milestoneModal.iconId, 'w-4 h-4')}</span>
                <span>{milestoneModal.habitName}</span>
              </div>
              <p className={`text-xs mt-2 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Your discipline is compounding every single day. Keep your flame alive!
              </p>
              <div className="mt-4 flex items-center justify-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-amber-500/15 text-amber-500">+{milestoneModal.xpGain} XP</span>
                {milestoneModal.earnedFreeze && (
                  <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-sky-500/15 text-sky-400 flex items-center gap-1">
                    <Snowflake className="w-3.5 h-3.5" /> +1 Streak Freeze
                  </span>
                )}
              </div>
              <TactileButton onClick={() => setMilestoneModal(null)} hapticsEnabled={settings.hapticsEnabled} className={`mt-6 w-full py-3.5 rounded-2xl text-sm font-extrabold text-white bg-gradient-to-r ${accentTheme.btnGradient} shadow-lg`}>
                Continue Streak
              </TactileButton>
            </div>
          </div>
        </div>
      )}

      {privacySheetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div className={`ember-modal-pop max-w-md w-full rounded-3xl p-6 border shadow-2xl space-y-4 my-auto ${isDark ? 'bg-[#131722] border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base">Privacy & Offline Guarantee</h3>
                  <p className="text-[11px] opacity-65">Zero cloud • 100% local-first architecture</p>
                </div>
              </div>
              <button onClick={() => setPrivacySheetOpen(false)} className="p-1.5 rounded-xl opacity-70 hover:opacity-100"><X className="w-5 h-5" /></button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className={`p-3.5 rounded-2xl border flex items-start gap-3 ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'}`}>
                <Database className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold">Strictly On-Device Storage</p>
                  <p className="opacity-75 mt-0.5">All habits, completion logs, streak freezes, and preferences reside exclusively inside your browser's local storage on this device. Nothing is ever uploaded to external servers.</p>
                </div>
              </div>
              <div className={`p-3.5 rounded-2xl border flex items-start gap-3 ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'}`}>
                <WifiOff className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold">Works 100% Offline</p>
                  <p className="opacity-75 mt-0.5">Ember is built as an offline-capable Progressive Web App. Every animation, sound synthesizer, streak calculation, and reminder check operates without an internet connection.</p>
                </div>
              </div>
              <div className={`p-3.5 rounded-2xl border flex items-start gap-3 ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'}`}>
                <Lock className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold">No Accounts, No Trackers, No Telemetry</p>
                  <p className="opacity-75 mt-0.5">We do not collect emails, device identifiers, advertising cookies, or usage analytics. You retain full sovereignty over your data via JSON Backup Export and Reset controls in Settings.</p>
                </div>
              </div>
            </div>

            <TactileButton onClick={() => setPrivacySheetOpen(false)} hapticsEnabled={settings.hapticsEnabled} className={`w-full py-3 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r ${accentTheme.btnGradient}`}>
              Got It
            </TactileButton>
          </div>
        </div>
      )}

      {habitModal.open && (
        <HabitFormModal
          isDark={isDark} accentTheme={accentTheme} mode={habitModal.mode} initialHabit={habitModal.habit}
          weekStart={settings.weekStart} hapticsEnabled={settings.hapticsEnabled}
          onClose={() => setHabitModal({ open: false, mode: 'create', habit: null })} onSave={handleSaveHabit}
        />
      )}

      {detailHabitId && (
        <HabitDetailModal
          isDark={isDark} accentTheme={accentTheme} habit={enrichedHabits.find((h) => h.id === detailHabitId)}
          todayKey={todayKey} freezesAvailable={appState.freezesAvailable} hapticsEnabled={settings.hapticsEnabled}
          onClose={() => setDetailHabitId(null)} onToggleComplete={handleToggleCompleteToday}
          onApplyFreezeYesterday={handleApplyManualFreezeYesterday}
          onEdit={(h) => { setDetailHabitId(null); setHabitModal({ open: true, mode: 'edit', habit: h }); }}
        />
      )}

      {testResultsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className={`ember-modal-pop max-w-md w-full rounded-3xl p-5 border shadow-2xl ${isDark ? 'bg-[#131722] border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center"><FlaskConical className="w-5 h-5" /></div>
                <div>
                  <h3 className="font-extrabold text-sm">Streak Engine Unit Tests</h3>
                  <p className="text-[11px] opacity-70">{testResultsModal.filter((t) => t.passed).length}/{testResultsModal.length} assertions passed</p>
                </div>
              </div>
              <button onClick={() => setTestResultsModal(null)} className="p-1.5 rounded-xl opacity-70"><X className="w-4 h-4" /></button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {testResultsModal.map((res, idx) => (
                <div key={idx} className={`p-2.5 rounded-2xl border text-xs ${res.passed ? (isDark ? 'bg-emerald-950/25 border-emerald-500/30' : 'bg-emerald-50 border-emerald-200') : 'bg-rose-950/30 border-rose-500/40'}`}>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-bold text-[11px]">{res.name}</span>
                    <span className="px-2 py-0.5 rounded-full font-extrabold text-[10px] bg-emerald-500 text-white">{res.passed ? 'PASS' : 'FAIL'}</span>
                  </div>
                  <p className="opacity-70 text-[10px] mt-0.5">Expected: <code>{String(res.expected)}</code> • Actual: <code>{String(res.actual)}</code></p>
                </div>
              ))}
            </div>

            <TactileButton onClick={() => setTestResultsModal(null)} hapticsEnabled={settings.hapticsEnabled} className={`mt-4 w-full py-3 rounded-2xl text-xs font-extrabold bg-gradient-to-r ${accentTheme.btnGradient} text-white`}>
              Done
            </TactileButton>
          </div>
        </div>
      )}

      {confirmResetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className={`ember-modal-pop max-w-sm w-full rounded-3xl p-6 border shadow-2xl ${isDark ? 'bg-[#131722] border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}>
            <h3 className="font-extrabold text-base">Reset Application Data?</h3>
            <p className="text-xs opacity-75 mt-1.5 leading-relaxed">
              This clears all locally saved habits, streaks, XP, and achievements back to a clean slate. Export a JSON backup first if you wish to keep your records.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button onClick={() => setConfirmResetOpen(false)} className={`py-2.5 rounded-2xl text-xs font-bold border ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}>Cancel</button>
              <button
                onClick={() => {
                  setAppState(generateInitialState(settings.timeZone));
                  setConfirmResetOpen(false);
                  showToast('Local app data cleared to a clean slate', 'neutral');
                }}
                className="py-2.5 rounded-2xl text-xs font-extrabold bg-rose-600 hover:bg-rose-700 text-white"
              >
                Reset Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 12. HISTORY CALENDAR & HEATMAP VIEW
// ============================================================================

function HistoryCalendarView({
  isDark, accentTheme, todayKey, habits, habitFilter, setHabitFilter,
  monthOffset, setMonthOffset, selectedDayKey, setSelectedDayKey,
  weekStart, freezesAvailable, onApplyFreeze
}) {
  const filteredHabits = useMemo(() => (habitFilter === 'all' ? habits : habits.filter((h) => h.id === habitFilter)), [habits, habitFilter]);

  const calendarGrid = useMemo(() => {
    const [ty, tm] = todayKey.split('-').map(Number);
    const baseDate = new Date(Date.UTC(ty, tm - 1 + monthOffset, 1, 12, 0, 0));
    const year = baseDate.getUTCFullYear();
    const month = baseDate.getUTCMonth();
    const monthTitle = baseDate.toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', year: 'numeric' });

    const firstDayKey = `${year}-${String(month + 1).padStart(2, '0')}-01`;
    const firstWd = getWeekdayOfKey(firstDayKey);
    const leadingBlanks = weekStart === 'sunday' ? firstWd : firstWd === 0 ? 6 : firstWd - 1;
    const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const cells = [];

    for (let b = 0; b < leadingBlanks; b++) cells.push({ type: 'blank', id: `blank_${b}` });

    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const wd = getWeekdayOfKey(key);
      let completedCount = 0;
      let frozenCount = 0;
      let scheduledCount = 0;

      filteredHabits.forEach((h) => {
        if ((h.completedDates || []).includes(key)) completedCount += 1;
        if ((h.frozenDates || []).includes(key)) frozenCount += 1;
        if ((h.activeDays || [0, 1, 2, 3, 4, 5, 6]).includes(wd) && key >= h.createdAt) scheduledCount += 1;
      });

      const isFuture = key > todayKey;
      const isToday = key === todayKey;
      const isMissed = !isFuture && !isToday && scheduledCount > 0 && completedCount === 0 && frozenCount === 0;
      cells.push({ type: 'day', key, dayNum: d, completedCount, frozenCount, scheduledCount, isFuture, isToday, isMissed });
    }

    return { monthTitle, cells };
  }, [todayKey, monthOffset, weekStart, filteredHabits]);

  const heatmapWeeks = useMemo(() => {
    const weeksCount = 20;
    const totalDays = weeksCount * 7;
    const todayWd = getWeekdayOfKey(todayKey);
    const endOffset = weekStart === 'sunday' ? 6 - todayWd : todayWd === 0 ? 0 : 7 - todayWd;
    const endKey = addDaysToKey(todayKey, endOffset);
    const startKey = addDaysToKey(endKey, -(totalDays - 1));

    const weeks = [];
    let cursor = startKey;
    for (let w = 0; w < weeksCount; w++) {
      const col = [];
      for (let r = 0; r < 7; r++) {
        let count = 0;
        let frozen = 0;
        filteredHabits.forEach((h) => {
          if ((h.completedDates || []).includes(cursor)) count += 1;
          if ((h.frozenDates || []).includes(cursor)) frozen += 1;
        });
        col.push({ key: cursor, count, frozen, isFuture: cursor > todayKey });
        cursor = addDaysToKey(cursor, 1);
      }
      weeks.push(col);
    }
    return weeks;
  }, [todayKey, weekStart, filteredHabits]);

  const selectedDayDetails = useMemo(() => {
    const key = selectedDayKey || todayKey;
    const wd = getWeekdayOfKey(key);
    return filteredHabits.map((h) => ({
      habit: h,
      completed: (h.completedDates || []).includes(key),
      frozen: (h.frozenDates || []).includes(key),
      scheduled: (h.activeDays || [0, 1, 2, 3, 4, 5, 6]).includes(wd)
    }));
  }, [selectedDayKey, todayKey, filteredHabits]);

  const weekdayHeaders = weekStart === 'sunday' ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const yesterdayKey = addDaysToKey(todayKey, -1);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-black tracking-tight">Streak Calendar</h1>
          <p className="text-[11px] opacity-65">Tap any day to inspect completion logs</p>
        </div>
        <select value={habitFilter} onChange={(e) => setHabitFilter(e.target.value)} className={`max-w-[165px] px-3 py-2 rounded-2xl text-xs font-extrabold border outline-none ${isDark ? 'bg-[#131722] border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}>
          <option value="all">All Habits ({habits.length})</option>
          {habits.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
        </select>
      </div>

      <div className={`rounded-3xl p-4 border ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => setMonthOffset((m) => m - 1)} className={`p-2 rounded-xl border ${isDark ? 'border-slate-800 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`} aria-label="Previous Month">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="text-center">
            <h2 className="font-extrabold text-sm">{calendarGrid.monthTitle}</h2>
            {monthOffset !== 0 && (
              <button onClick={() => setMonthOffset(0)} className="text-[10px] font-extrabold hover:underline" style={{ color: accentTheme.primary }}>
                Back to Today
              </button>
            )}
          </div>
          <button onClick={() => setMonthOffset((m) => m + 1)} className={`p-2 rounded-xl border ${isDark ? 'border-slate-800 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`} aria-label="Next Month">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
          {weekdayHeaders.map((w) => <span key={w} className="text-[10px] font-bold opacity-60">{w}</span>)}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {calendarGrid.cells.map((cell) => {
            if (cell.type === 'blank') return <div key={cell.id} className="aspect-square" />;
            const isSelected = selectedDayKey === cell.key;
            const hasCompletion = cell.completedCount > 0;
            const hasFreeze = !hasCompletion && cell.frozenCount > 0;

            return (
              <button
                key={cell.key}
                onClick={() => setSelectedDayKey(cell.key)}
                className={`aspect-square rounded-2xl flex flex-col items-center justify-center relative text-xs font-extrabold transition-all active:scale-90 ${
                  hasCompletion ? `bg-gradient-to-br ${accentTheme.btnGradient} text-white shadow-sm` :
                  hasFreeze ? 'bg-sky-500/20 text-sky-400 border border-sky-500/40' :
                  cell.isMissed ? (isDark ? 'bg-slate-800/65 text-slate-500' : 'bg-slate-100 text-slate-400') :
                  cell.isFuture ? 'opacity-35' :
                  isDark ? 'bg-slate-900/60 text-slate-300' : 'bg-slate-50 text-slate-700'
                } ${cell.isToday ? 'ring-2 ring-amber-400' : ''} ${isSelected ? 'scale-105 ring-2 ring-white' : ''}`}
              >
                <span>{cell.dayNum}</span>
                {hasCompletion && <Flame className="w-2.5 h-2.5 fill-white mt-0.5" />}
                {hasFreeze && <Snowflake className="w-2.5 h-2.5 mt-0.5" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`rounded-3xl p-4 border ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <h3 className="font-extrabold text-xs mb-2.5">Log • {formatDisplayDate(selectedDayKey || todayKey, true)}</h3>
        <div className="space-y-2">
          {selectedDayDetails.map(({ habit, completed, frozen, scheduled }) => (
            <div key={habit.id} className={`flex items-center justify-between p-2.5 rounded-2xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200/70'}`}>
              <div className="flex items-center gap-2.5 min-w-0">
                <span style={{ color: habit.accent.primary }}>{renderHabitVectorIcon(habit.iconId, 'w-4 h-4')}</span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold truncate">{habit.name}</p>
                  <p className="text-[10px] opacity-65">
                    {completed ? 'Completed' : frozen ? 'Protected by Streak Freeze' : scheduled ? (selectedDayKey > todayKey ? 'Upcoming' : 'Missed scheduled day') : 'Rest day'}
                  </p>
                </div>
              </div>
              {completed ? (
                <span className="px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-emerald-500/15 text-emerald-500">Done</span>
              ) : frozen ? (
                <span className="px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-sky-500/15 text-sky-400">Frozen</span>
              ) : selectedDayKey === yesterdayKey && scheduled && freezesAvailable > 0 ? (
                <button onClick={() => onApplyFreeze(habit.id)} className="px-2.5 py-1 rounded-xl text-[10px] font-extrabold bg-sky-500 text-white">Apply Freeze</button>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className={`rounded-3xl p-4 border ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="font-extrabold text-xs">20-Week Consistency Matrix</h3>
          <span className="text-[10px] opacity-60">Tap square to inspect</span>
        </div>
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex gap-1.5">
            {heatmapWeeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1.5">
                {week.map((cell) => {
                  const opacity = cell.isFuture ? 0.12 : cell.count >= 3 ? 1 : cell.count === 2 ? 0.72 : cell.count === 1 ? 0.42 : 0;
                  return (
                    <button
                      key={cell.key}
                      onClick={() => setSelectedDayKey(cell.key)}
                      title={`${formatDisplayDate(cell.key)}: ${cell.count} completed`}
                      className={`w-3.5 h-3.5 rounded-[4px] transition-transform active:scale-125 ${cell.count === 0 && cell.frozen > 0 ? 'bg-sky-400/70' : isDark ? 'bg-slate-800' : 'bg-slate-200'} ${selectedDayKey === cell.key ? 'ring-2 ring-white' : ''}`}
                      style={cell.count > 0 ? { backgroundColor: accentTheme.primary, opacity } : undefined}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 13. SETTINGS PAGE
// ============================================================================

function SettingsPage({
  isDark, accentTheme, appState, setAppState, showToast, triggerHapticWithFeedback,
  onRunTests, onOpenReset, onOpenPrivacy, onReplayWelcome
}) {
  const { settings } = appState;
  const fileInputRef = useRef(null);
  const [nameDraft, setNameDraft] = useState(appState.userName || 'Builder');
  const [notifPermission, setNotifPermission] = useState(() =>
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported'
  );

  const updateSetting = (key, value) => {
    setAppState((prev) => ({ ...prev, settings: { ...prev.settings, [key]: value } }));
  };

  const handleSaveName = (e) => {
    e.preventDefault();
    const cleaned = nameDraft.trim() || 'Builder';
    setNameDraft(cleaned);
    setAppState((prev) => ({ ...prev, userName: cleaned }));
    triggerHapticWithFeedback('complete');
    showToast(`Display name updated to "${cleaned}"`, 'success');
  };

  const handleRequestNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      showToast('Browser notifications are not supported in this environment.', 'neutral');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      setNotifPermission(perm);
      if (perm === 'granted') {
        updateSetting('notificationsEnabled', true);
        new Notification('Ember Streak Reminders Active', {
          body: `Hi ${appState.userName}, we'll remind you at ${settings.dailyReminderTime} to protect your streak!`,
          icon: EMBER_APP_ICON_DATA_URI
        });
        showToast('Notification permission granted!', 'success');
      } else {
        updateSetting('notificationsEnabled', false);
        showToast('Notification permission was not granted.', 'neutral');
      }
    } catch (e) {
      showToast('Unable to request notification permission.', 'neutral');
    }
  };

  const handleSendTestNotification = () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      showToast('Notifications unavailable on this browser.', 'neutral');
      return;
    }
    if (Notification.permission === 'granted') {
      new Notification('Ember Daily Check-In', {
        body: `Keep your flame alive, ${appState.userName}! Tap to complete today's habits.`,
        icon: EMBER_APP_ICON_DATA_URI
      });
      showToast('Test notification dispatched!', 'success');
    } else {
      handleRequestNotifications();
    }
  };

  const handleExportJson = () => {
    const dataStr = JSON.stringify(appState, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ember-streak-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('JSON backup downloaded!', 'success');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed && Array.isArray(parsed.habits) && parsed.settings) {
          setAppState(parsed);
          setNameDraft(parsed.userName || 'Builder');
          showToast('Backup restored successfully!', 'success');
        } else {
          showToast('Invalid Ember backup file.', 'neutral');
        }
      } catch (err) {
        showToast('Could not parse JSON backup.', 'neutral');
      }
    };
    reader.readAsText(file);
  };

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-xl font-black tracking-tight">Settings</h1>
        <p className="text-[11px] opacity-65">Personalize your profile, themes, haptics & local privacy</p>
      </div>

      <form onSubmit={handleSaveName} className={`rounded-3xl p-4 border space-y-3 ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider opacity-75">
          <User className="w-3.5 h-3.5" style={{ color: accentTheme.primary }} />
          <span>Profile & Greeting Name</span>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            placeholder="Your name"
            maxLength={28}
            className={`flex-1 px-3.5 py-2.5 rounded-2xl text-sm font-bold border outline-none ${isDark ? 'bg-slate-900 border-slate-700 focus:border-orange-500 text-white' : 'bg-slate-50 border-slate-200 focus:border-orange-500 text-slate-900'}`}
          />
          <TactileButton type="submit" hapticsEnabled={settings.hapticsEnabled} className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r ${accentTheme.btnGradient}`}>
            Save
          </TactileButton>
        </div>
      </form>

      <div className={`rounded-3xl p-4 border space-y-4 ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider opacity-75">
          <Palette className="w-3.5 h-3.5" style={{ color: accentTheme.primary }} />
          <span>Theme & Accent Colors</span>
        </div>

        <div className={`grid grid-cols-3 gap-1.5 p-1 rounded-2xl ${isDark ? 'bg-slate-900' : 'bg-slate-100'}`}>
          {[
            { id: 'light', label: 'Light', icon: Sun },
            { id: 'dark', label: 'Dark', icon: Moon },
            { id: 'system', label: 'System', icon: Monitor }
          ].map((mode) => {
            const Icon = mode.icon;
            const active = settings.themeMode === mode.id;
            return (
              <TactileButton
                key={mode.id}
                onClick={() => updateSetting('themeMode', mode.id)}
                hapticsEnabled={settings.hapticsEnabled}
                className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${active ? 'text-white shadow-sm' : 'opacity-70 hover:opacity-100'}`}
                style={active ? { backgroundColor: accentTheme.primary } : undefined}
              >
                <Icon className="w-3.5 h-3.5" /><span>{mode.label}</span>
              </TactileButton>
            );
          })}
        </div>

        <div>
          <p className="text-xs font-bold mb-2 opacity-80">Accent Palette ({accentTheme.name})</p>
          <div className="grid grid-cols-5 gap-2">
            {APP_ACCENT_THEMES.map((theme) => {
              const selected = settings.accentThemeId === theme.id;
              return (
                <TactileButton
                  key={theme.id}
                  onClick={() => { updateSetting('accentThemeId', theme.id); showToast(`Theme switched to ${theme.name}`, 'neutral'); }}
                  hapticsEnabled={settings.hapticsEnabled}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-2xl border transition-all ${
                    selected ? (isDark ? 'bg-slate-900 border-white/60 scale-105' : 'bg-slate-50 border-slate-900 scale-105') : isDark ? 'border-slate-800 opacity-80' : 'border-slate-200 opacity-80'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full bg-gradient-to-br ${theme.btnGradient} shadow-sm`} />
                  <span className="text-[9px] font-extrabold truncate w-full text-center">{theme.name.split(' ')[0]}</span>
                </TactileButton>
              );
            })}
          </div>
        </div>
      </div>

      <div className={`rounded-3xl p-4 border space-y-3.5 ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider opacity-75">
          <Sliders className="w-3.5 h-3.5" style={{ color: accentTheme.primary }} />
          <span>Haptics & Sound Feedback</span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold">Tactile Vibrations</p>
            <p className="text-[11px] opacity-65">Pulses on taps, swipes & milestones</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => triggerHapticWithFeedback('milestone')} className="px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold" style={{ backgroundColor: accentTheme.softBg, color: accentTheme.primary }}>Test</button>
            <button onClick={() => updateSetting('hapticsEnabled', !settings.hapticsEnabled)} className={`w-11 h-6 rounded-full p-0.5 transition-colors ${settings.hapticsEnabled ? '' : 'bg-slate-600'}`} style={settings.hapticsEnabled ? { backgroundColor: accentTheme.primary } : undefined}>
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings.hapticsEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-500/15">
          <div>
            <p className="text-xs font-extrabold">Procedural Audio Chimes</p>
            <p className="text-[11px] opacity-65">Offline Web Audio feedback</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => sensory.playMilestoneSound(true)} className="px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold" style={{ backgroundColor: accentTheme.softBg, color: accentTheme.primary }}>Test</button>
            <button onClick={() => updateSetting('soundEnabled', !settings.soundEnabled)} className={`w-11 h-6 rounded-full p-0.5 transition-colors ${settings.soundEnabled ? '' : 'bg-slate-600'}`} style={settings.soundEnabled ? { backgroundColor: accentTheme.primary } : undefined}>
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings.soundEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-500/15">
          <div>
            <p className="text-xs font-extrabold">Reduced Motion</p>
            <p className="text-[11px] opacity-65">Minimize flame sway & particle bursts</p>
          </div>
          <button onClick={() => updateSetting('reducedMotion', !settings.reducedMotion)} className={`w-11 h-6 rounded-full p-0.5 transition-colors ${settings.reducedMotion ? '' : 'bg-slate-600'}`} style={settings.reducedMotion ? { backgroundColor: accentTheme.primary } : undefined}>
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings.reducedMotion ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>

      <div className={`rounded-3xl p-4 border space-y-3.5 ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider opacity-75">
            <BellRing className="w-3.5 h-3.5" style={{ color: accentTheme.primary }} />
            <span>Notifications & Reminders</span>
          </div>
          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${notifPermission === 'granted' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-amber-500/15 text-amber-500'}`}>
            {notifPermission === 'granted' ? 'Permitted' : 'Permission Needed'}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold">Daily Reminder Time</p>
            <p className="text-[11px] opacity-65">Nudge when habits remain incomplete</p>
          </div>
          <input type="time" value={settings.dailyReminderTime} onChange={(e) => updateSetting('dailyReminderTime', e.target.value)} className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`} />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <TactileButton onClick={handleRequestNotifications} hapticsEnabled={settings.hapticsEnabled} className={`py-2.5 px-3 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r ${accentTheme.btnGradient}`}>
            {notifPermission === 'granted' ? 'Notifications Enabled' : 'Allow Notifications'}
          </TactileButton>
          <TactileButton onClick={handleSendTestNotification} hapticsEnabled={settings.hapticsEnabled} className={`py-2.5 px-3 rounded-2xl text-xs font-extrabold border ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}>
            Test Reminder
          </TactileButton>
        </div>
      </div>

      <div className={`rounded-3xl p-4 border space-y-3.5 ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold flex items-center gap-1.5"><Snowflake className="w-3.5 h-3.5 text-sky-400" /> Auto-Apply Streak Freeze</p>
            <p className="text-[11px] opacity-65">Shield missed scheduled days automatically</p>
          </div>
          <button onClick={() => updateSetting('autoFreezeEnabled', !settings.autoFreezeEnabled)} className={`w-11 h-6 rounded-full p-0.5 transition-colors ${settings.autoFreezeEnabled ? 'bg-sky-500' : 'bg-slate-600'}`}>
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings.autoFreezeEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-500/15">
          <span className="text-xs font-extrabold">Week Starts On</span>
          <select value={settings.weekStart} onChange={(e) => updateSetting('weekStart', e.target.value)} className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <option value="monday">Monday</option>
            <option value="sunday">Sunday</option>
          </select>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-500/15">
          <span className="text-xs font-extrabold">Local Timezone</span>
          <select value={settings.timeZone} onChange={(e) => updateSetting('timeZone', e.target.value)} className={`max-w-[165px] px-3 py-1.5 rounded-xl text-xs font-bold border ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            {TIMEZONE_OPTIONS.map((tz) => <option key={tz} value={tz}>{tz}</option>)}
          </select>
        </div>
      </div>

      <TactileButton onClick={onOpenPrivacy} hapticsEnabled={settings.hapticsEnabled} className={`w-full rounded-3xl p-4 border flex items-center justify-between text-left ${isDark ? 'bg-gradient-to-r from-emerald-950/35 to-[#131722] border-emerald-500/30' : 'bg-gradient-to-r from-emerald-50 to-white border-emerald-200 shadow-sm'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center flex-shrink-0"><ShieldCheck className="w-5 h-5" /></div>
          <div>
            <p className="text-xs font-extrabold">Privacy Policy & Offline Architecture</p>
            <p className="text-[11px] opacity-70">100% local storage • Zero servers • Works offline</p>
          </div>
        </div>
        <ChevronRightIcon className="w-4 h-4 opacity-60" />
      </TactileButton>

      <div className={`rounded-3xl p-4 border space-y-2.5 ${isDark ? 'bg-[#131722] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="grid grid-cols-2 gap-2">
          <TactileButton onClick={handleExportJson} hapticsEnabled={settings.hapticsEnabled} className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-extrabold border ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}>
            <Download className="w-3.5 h-3.5 text-emerald-500" /><span>Export Backup</span>
          </TactileButton>
          <TactileButton onClick={() => fileInputRef.current?.click()} hapticsEnabled={settings.hapticsEnabled} className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-extrabold border ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}>
            <Upload className="w-3.5 h-3.5 text-sky-400" /><span>Import Backup</span>
          </TactileButton>
          <input ref={fileInputRef} type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
          <TactileButton onClick={onReplayWelcome} hapticsEnabled={settings.hapticsEnabled} className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-extrabold border ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}>
            <Sparkles className="w-3.5 h-3.5" style={{ color: accentTheme.primary }} /><span>Welcome Screen</span>
          </TactileButton>
          <TactileButton onClick={onRunTests} hapticsEnabled={settings.hapticsEnabled} className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-extrabold border ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}>
            <FlaskConical className="w-3.5 h-3.5 text-emerald-500" /><span>Verify Engine</span>
          </TactileButton>
        </div>
        <TactileButton onClick={onOpenReset} hapticsEnabled={settings.hapticsEnabled} className={`w-full flex items-center justify-center gap-1.5 py-2.5 rounded-2xl text-xs font-extrabold border ${isDark ? 'border-rose-500/30 bg-rose-500/10 text-rose-400' : 'border-rose-200 bg-rose-50 text-rose-600'}`}>
          <RotateCcw className="w-3.5 h-3.5" /><span>Reset All App Data</span>
        </TactileButton>
      </div>
    </section>
  );
}

// ============================================================================
// 14. CREATE / EDIT HABIT MODAL & HABIT DETAIL MODAL
// ============================================================================

function HabitFormModal({ isDark, accentTheme, mode, initialHabit, weekStart, hapticsEnabled, onClose, onSave }) {
  const [name, setName] = useState(initialHabit?.name || '');
  const [description, setDescription] = useState(initialHabit?.description || '');
  const [iconId, setIconId] = useState(initialHabit?.iconId || 'flame');
  const [colorId, setColorId] = useState(initialHabit?.colorId || 'ember');
  const [target, setTarget] = useState(initialHabit?.target || '1 session');
  const [activeDays, setActiveDays] = useState(initialHabit?.activeDays || [0, 1, 2, 3, 4, 5, 6]);
  const [reminderTime, setReminderTime] = useState(initialHabit?.reminderTime || '20:00');
  const [error, setError] = useState('');

  const dayOptions = weekStart === 'sunday' ? WEEKDAY_LABELS_SUN : WEEKDAY_LABELS_MON;

  const toggleDay = (dayVal) => {
    sensory.triggerHaptic('tap', hapticsEnabled);
    setActiveDays((prev) => (prev.includes(dayVal) ? (prev.length > 1 ? prev.filter((d) => d !== dayVal) : prev) : [...prev, dayVal]));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) { setError('Please enter a habit name.'); return; }
    onSave({ name, description, iconId, colorId, target, activeDays, reminderTime });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <form onSubmit={handleSubmit} className={`ember-modal-pop max-w-md w-full rounded-3xl p-5 border shadow-2xl space-y-4 my-auto ${isDark ? 'bg-[#131722] border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}>
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-base">{mode === 'create' ? 'Create New Habit' : 'Edit Habit'}</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl opacity-70 hover:opacity-100"><X className="w-5 h-5" /></button>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1.5 opacity-80">Choose Vector Icon</label>
          <div className="grid grid-cols-5 gap-2 max-h-36 overflow-y-auto p-1">
            {VECTOR_ICONS.map((item) => {
              const IconComp = item.component;
              const selected = iconId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { setIconId(item.id); sensory.triggerHaptic('tap', hapticsEnabled); }}
                  title={item.label}
                  className={`h-10 rounded-xl flex items-center justify-center transition-all ${selected ? 'text-white scale-105 shadow-md' : isDark ? 'bg-slate-800/90 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                  style={selected ? { backgroundColor: accentTheme.primary } : undefined}
                >
                  <IconComp className="w-4 h-4" />
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1 opacity-80">Habit Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(''); }}
            placeholder="e.g., Solve 2 DSA Problems"
            className={`w-full px-3.5 py-2.5 rounded-2xl text-sm font-semibold border outline-none ${isDark ? 'bg-slate-900 border-slate-700 focus:border-orange-500' : 'bg-slate-50 border-slate-200 focus:border-orange-500'}`}
          />
          {error && <p className="text-xs text-rose-500 font-bold mt-1">{error}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1 opacity-80">Daily Target</label>
            <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="e.g., 20 pages" className={`w-full px-3 py-2 rounded-2xl text-xs font-semibold border outline-none ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`} />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1 opacity-80">Reminder</label>
            <input type="time" value={reminderTime} onChange={(e) => setReminderTime(e.target.value)} className={`w-full px-3 py-2 rounded-2xl text-xs font-semibold border outline-none ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`} />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1 opacity-80">Motivation Note</label>
          <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short focus note" className={`w-full px-3.5 py-2 rounded-2xl text-xs font-medium border outline-none ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`} />
        </div>

        <div>
          <label className="block text-xs font-bold mb-1.5 opacity-80">Icon Tint Color</label>
          <div className="flex items-center gap-2 flex-wrap">
            {HABIT_CARD_COLORS.map((c) => (
              <button key={c.id} type="button" onClick={() => setColorId(c.id)} className={`w-7 h-7 rounded-full transition-transform ${colorId === c.id ? 'scale-125 ring-2 ring-white' : 'opacity-80 hover:opacity-100'}`} style={{ backgroundColor: c.primary }} title={c.name} />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold opacity-80">Active Weekdays</label>
            <span className="text-[10px] opacity-60">Rest days never break streaks</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {dayOptions.map((d) => {
              const selected = activeDays.includes(d.day);
              return (
                <button key={d.day} type="button" onClick={() => toggleDay(d.day)} className={`py-2 rounded-xl text-xs font-extrabold transition-all ${selected ? 'text-white shadow-sm' : isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`} style={selected ? { backgroundColor: accentTheme.primary } : undefined}>
                  {d.short}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2 flex items-center gap-2.5">
          <button type="button" onClick={onClose} className={`flex-1 py-3 rounded-2xl text-xs font-bold border ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}>Cancel</button>
          <TactileButton type="submit" hapticsEnabled={hapticsEnabled} className={`flex-1 py-3 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r ${accentTheme.btnGradient} shadow-lg`}>
            {mode === 'create' ? 'Ignite Habit' : 'Save Changes'}
          </TactileButton>
        </div>
      </form>
    </div>
  );
}

function HabitDetailModal({ isDark, accentTheme, habit, todayKey, freezesAvailable, hapticsEnabled, onClose, onToggleComplete, onApplyFreezeYesterday, onEdit }) {
  if (!habit) return null;
  const { stats, accent } = habit;
  const yesterdayKey = addDaysToKey(todayKey, -1);
  const missedYesterday = !(habit.completedDates || []).includes(yesterdayKey) && !(habit.frozenDates || []).includes(yesterdayKey) && (habit.activeDays || [0, 1, 2, 3, 4, 5, 6]).includes(getWeekdayOfKey(yesterdayKey));

  const last14 = Array.from({ length: 14 }).map((_, i) => {
    const k = addDaysToKey(todayKey, -(13 - i));
    return { key: k, dayNum: k.split('-')[2], done: (habit.completedDates || []).includes(k), frozen: (habit.frozenDates || []).includes(k) };
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className={`ember-modal-pop max-w-md w-full rounded-3xl p-5 border shadow-2xl space-y-4 ${isDark ? 'bg-[#131722] border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: accent.bg, border: `1px solid ${accent.border}`, color: accent.primary }}>
              {renderHabitVectorIcon(habit.iconId, 'w-6 h-6')}
            </div>
            <div>
              <h3 className="font-extrabold text-base">{habit.name}</h3>
              <p className="text-xs opacity-70">{habit.target}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl opacity-70 hover:opacity-100"><X className="w-5 h-5" /></button>
        </div>

        <div className={`rounded-2xl p-3.5 border flex items-center justify-around text-center ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'}`}>
          <div>
            <div className="flex items-center justify-center gap-1">
              <StreakFlame streak={stats.currentStreak} size={24} />
              <span className="text-xl font-black" style={{ color: accentTheme.primary }}>{stats.currentStreak}</span>
            </div>
            <span className="text-[10px] font-bold opacity-70">Current</span>
          </div>
          <div className="h-7 w-px bg-slate-500/20" />
          <div>
            <p className="text-xl font-black text-amber-500">{stats.bestStreak}</p>
            <span className="text-[10px] font-bold opacity-70">Personal Best</span>
          </div>
          <div className="h-7 w-px bg-slate-500/20" />
          <div>
            <p className="text-xl font-black text-emerald-500">{stats.totalCompletions}</p>
            <span className="text-[10px] font-bold opacity-70">Total Logs</span>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold mb-2 opacity-80">Last 14 Days</p>
          <div className="grid grid-cols-7 gap-1.5">
            {last14.map((d) => (
              <div key={d.key} className={`py-1.5 rounded-xl text-center text-[11px] font-extrabold ${d.done ? 'text-white' : d.frozen ? 'bg-sky-500/25 text-sky-400 border border-sky-500/40' : isDark ? 'bg-slate-800 text-slate-500' : 'bg-slate-100 text-slate-400'}`} style={d.done ? { backgroundColor: accentTheme.primary } : undefined}>
                {d.dayNum}
              </div>
            ))}
          </div>
        </div>

        {missedYesterday && freezesAvailable > 0 && (
          <div className="p-3 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-between gap-2">
            <div className="text-xs">
              <p className="font-extrabold text-sky-400">Missed yesterday?</p>
              <p className="opacity-80 text-[11px]">Apply 1 Streak Freeze to bridge continuity.</p>
            </div>
            <TactileButton onClick={() => onApplyFreezeYesterday(habit.id)} hapticsEnabled={hapticsEnabled} className="px-3 py-2 rounded-xl text-xs font-extrabold bg-sky-500 text-white flex-shrink-0">
              Freeze
            </TactileButton>
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          <button onClick={() => onEdit(habit)} className={`px-4 py-3 rounded-2xl text-xs font-bold border ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}>Edit</button>
          <TactileButton onClick={() => { onToggleComplete(habit.id); onClose(); }} hapticsEnabled={hapticsEnabled} className={`flex-1 py-3 rounded-2xl text-xs font-extrabold text-white ${stats.completedToday ? 'bg-emerald-500 hover:bg-emerald-600' : `bg-gradient-to-r ${accentTheme.btnGradient}`}`}>
            {stats.completedToday ? 'Completed Today (Tap to Undo)' : 'Complete for Today'}
          </TactileButton>
        </div>
      </div>
    </div>
  );
}

// Mount Application
ReactDOM.createRoot(document.getElementById('root')).render(<App />);