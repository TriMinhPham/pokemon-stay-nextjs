const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

export const api = {
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Upload failed');
    }
    
    return response.json();
  },
  
  getJobStatus: async (jobId) => {
    const response = await fetch(`${API_BASE_URL}/jobs/${jobId}`);
    
    if (!response.ok) {
      throw new Error('Failed to get job status');
    }
    
    return response.json();
  },
  
  getPokedexEntry: async (jobId) => {
    const response = await fetch(`${API_BASE_URL}/jobs/${jobId}?detail=pokedex`);
    
    if (!response.ok) {
      throw new Error('Failed to get Pokedex entry');
    }
    
    return response.json();
  },
  
  regenerate: async (jobId) => {
    const response = await fetch(`${API_BASE_URL}/jobs/${jobId}/regenerate`, {
      method: 'POST',
    });
    
    if (!response.ok) {
      throw new Error('Regeneration failed');
    }
    
    return response.json();
  }
};
