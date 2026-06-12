import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://verisafe-ms-backend.onrender.com/api';

export const aiService = {
  async generateMatrix(scope, industry, sandboxToken) {
    try {
      console.log(`[Frontend AI Service] Requesting Matrix for ${industry} in scopes: ${scope}`);
      const response = await axios.post(`${API_BASE_URL}/ai/matrix`, {
        scope,
        industry,
        sandboxToken
      });
      return response.data.data;
    } catch (error) {
      console.error('[Frontend AI Service] Failed to generate matrix:', error);
      throw error;
    }
  }
};
