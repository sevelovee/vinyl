import axios from 'axios';

// Базовый URL вашего бэкенда (Flask-сервер)
const API_BASE_URL = 'http://localhost:5000/api';

// Создаем экземпляр axios с настройками
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Все методы для работы с API
export const getRecords = async () => {
  try {
    const response = await api.get('/records');
    return response.data;
  } catch (error) {
    console.error('Error fetching records:', error);
    throw error;
  }
};

export const getRecord = async (id) => {
  const response = await api.get(`/records/${id}`);
  return response.data;
};

export const createRecord = async (record) => {
  try {
    const response = await api.post('/records', record);
    return response.data;
  } catch (error) {
    console.error('Error creating record:', error);
    throw error;
  }
};

export const updateRecord = async (id, record) => {
  try {
    const response = await api.put(`/records/${id}`, record);
    return response.data;
  } catch (error) {
    console.error('Error updating record:', error);
    throw error;
  }
};

export const deleteRecord = async (id) => {
  try {
    const response = await api.delete(`/records/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting record:', error);
    throw error;
  }
};

// Экспорт экземпляра axios для кастомных запросов
export default api;