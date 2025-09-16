const DAILY_POKEBALLS = 3;

export const getToday = () => {
  return new Date().toDateString();
};

export const getPokeBallData = () => {
  if (typeof window === 'undefined') {
    return { date: getToday(), remaining: DAILY_POKEBALLS, used: 0 };
  }

  const stored = localStorage.getItem('pokeball_data');
  if (!stored) {
    const initialData = {
      date: getToday(),
      remaining: DAILY_POKEBALLS,
      used: 0
    };
    localStorage.setItem('pokeball_data', JSON.stringify(initialData));
    return initialData;
  }
  
  const data = JSON.parse(stored);
  
  // Reset if it's a new day
  if (data.date !== getToday()) {
    const resetData = {
      date: getToday(),
      remaining: DAILY_POKEBALLS,
      used: 0
    };
    localStorage.setItem('pokeball_data', JSON.stringify(resetData));
    return resetData;
  }
  
  return data;
};

export const usePokeball = () => {
  const data = getPokeBallData();
  if (data.remaining > 0) {
    const newData = {
      ...data,
      remaining: data.remaining - 1,
      used: data.used + 1
    };
    localStorage.setItem('pokeball_data', JSON.stringify(newData));
    return newData;
  }
  return data;
};

// Game Boy Color Colors (kept for compatibility)
export const gbColors = {
  // Original Game Boy screen colors (for compatibility)
  darkest: '#0f380f',
  dark: '#306230', 
  light: '#8bac0f',
  lightest: '#9bbc0f',
  
  // Game Boy Color device colors
  gbcPurple: '#6B46C1',
  gbcLightPurple: '#8B5CF6',
  gbcDarkPurple: '#4C1D95',
  gbcScreen: '#C7D2CC',
  gbcScreenDark: '#8B9DC3',
  gbcBlack: '#1F2937',
  gbcGray: '#6B7280',
  gbcLightGray: '#9CA3AF',
  gbcSilver: '#E5E7EB',
  
  // Button colors
  gbcButtonA: '#EF4444',
  gbcButtonB: '#F59E0B',
  gbcButtonSelect: '#6B7280',
  gbcButtonStart: '#6B7280',
  gbcDPad: '#374151'
};
