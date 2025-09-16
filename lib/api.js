// Simulated API functions (replace with actual API calls)
export const api = {
  uploadImage: async (file) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { jobId: Math.random().toString(36).substr(2, 9) };
  },
  
  getJobStatus: async (jobId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const random = Math.random();
    if (random < 0.3) return { status: 'processing', progress: Math.floor(Math.random() * 100) };
    return {
      status: 'completed',
      result: {
        composited_image_url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjOWJiYzBmIi8+PHJlY3QgeD0iNDAiIHk9IjYwIiB3aWR0aD0iMTIwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjOGJhYzBmIi8+PHJlY3QgeD0iNjAiIHk9IjQwIiB3aWR0aD0iODAiIGhlaWdodD0iNDAiIGZpbGw9IiM4YmFjMGYiLz48cmVjdCB4PSI3MCIgeT0iNzAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MCIgZmlsbD0iIzU5NzMwZiIvPjxyZWN0IHg9Ijc1IiB5PSI1NSIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjMzA2MjMwIi8+PHJlY3QgeD0iMTE1IiB5PSI1NSIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjMzA2MjMwIi8+PHJlY3QgeD0iODUiIHk9IjEyMCIgd2lkdGg9IjMwIiBoZWlnaHQ9IjUiIGZpbGw9IiMzMDYyMzAiLz48L3N2Zz4=',
        creature: {
          name: 'TIDERILL',
          typing: ['WATER', 'FAIRY'],
          size: 'SMALL',
          temperament: 'PLAYFUL',
          fun_fact: 'LOVES TO COLLECT SHINY SHELLS!'
        }
      }
    };
  },
  
  getPokedexEntry: async (jobId) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      name: 'TIDERILL',
      typing: ['WATER', 'FAIRY'],
      height_cm: 58,
      weight_kg: 12,
      stats: { attack: 55, defense: 40, speed: 60, hp: 70 },
      behavior: 'HUMS SOFTLY NEAR THE TIDE TO ATTRACT CRABS AND SMALL FISH. KNOWN TO BE VERY FRIENDLY.',
      rarity: 'RARE',
      seen_in: 'COASTAL BEACH'
    };
  },
  
  regenerate: async (jobId) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return { jobId: Math.random().toString(36).substr(2, 9) };
  }
};
