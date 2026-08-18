import axios from 'axios';

// Accessing environment variable set in .env
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getStudents = async (department = '', skill = '') => {
  const params = {};
  if (department) params.department = department;
  if (skill) params.skill = skill;

  const response = await apiClient.get('/students/', { params });
  return response.data;
};

export const getStudentById = async (id) => {
  const response = await apiClient.get(`/students/${id}/`);
  return response.data;
};

export const createStudent = async (studentData) => {
  const response = await apiClient.post('/students/', studentData);
  return response.data;
};

export const updateStudent = async (id, studentData) => {
  const response = await apiClient.put(`/students/${id}/`, studentData);
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await apiClient.delete(`/students/${id}/`);
  return response.data;
};

export const getStudentAnalytics = async (id) => {
  const response = await apiClient.get(`/students/${id}/analytics/`);
  return response.data;
};