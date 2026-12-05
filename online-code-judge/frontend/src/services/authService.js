import api from './api';

export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);

export const saveAuth = (data) => {
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify({ id: data.id, username: data.username, role: data.role }));
};

export const logout = () => localStorage.clear();
export const getUser = () => JSON.parse(localStorage.getItem('user'));
export const isLoggedIn = () => !!localStorage.getItem('token');
