import axios from 'axios';

// API Base URL - this points to your ASP.NET Core backend
const API_BASE_URL = '/api';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Family Member API Service
export const familyService = {
  // Get all family members
  getAllMembers: async () => {
    try {
      const response = await apiClient.get('/family');
      return response.data;
    } catch (error) {
      console.error('Error fetching family members:', error);
      throw error;
    }
  },

  // Get single family member by ID
  getMemberById: async (id) => {
    try {
      const response = await apiClient.get(`/family/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching family member ${id}:`, error);
      throw error;
    }
  },

  // Add new family member
  addMember: async (memberData) => {
    try {
      const response = await apiClient.post('/family', memberData);
      return response.data;
    } catch (error) {
      console.error('Error adding family member:', error);
      throw error;
    }
  },

  // Update existing family member
  updateMember: async (id, memberData) => {
    try {
      const response = await apiClient.put(`/family/${id}`, memberData);
      return response.data;
    } catch (error) {
      console.error(`Error updating family member ${id}:`, error);
      throw error;
    }
  },

  // Delete family member
  deleteMember: async (id) => {
    try {
      await apiClient.delete(`/family/${id}`);
      return true;
    } catch (error) {
      console.error(`Error deleting family member ${id}:`, error);
      throw error;
    }
  }
};

export default familyService; 