import axios from 'axios';
import { mockApi } from './mockData';

// Base URL for the API - update this to match your backend
const API_BASE_URL = 'http://localhost:3001/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Flag to switch between mock and real API
const USE_MOCK = true; // Set to false when you have a real backend

// API functions for tickets
export const getTickets = async () => {
  if (USE_MOCK) {
    return await mockApi.getTickets();
  }
  
  try {
    const response = await api.get('/tickets');
    return response.data;
  } catch (error) {
    console.error('Error fetching tickets:', error);
    throw error;
  }
};

export const getTicketById = async (id) => {
  if (USE_MOCK) {
    return await mockApi.getTicketById(id);
  }
  
  try {
    const response = await api.get(`/tickets/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching ticket ${id}:`, error);
    throw error;
  }
};

export const updateTicket = async (id, data) => {
  if (USE_MOCK) {
    return await mockApi.updateTicket(id, data);
  }
  
  try {
    const response = await api.put(`/tickets/${id}`, data);
    return response.data;
  } catch (error) {
    console.error(`Error updating ticket ${id}:`, error);
    throw error;
  }
};

export default api;
