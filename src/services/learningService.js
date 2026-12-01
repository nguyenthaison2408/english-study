import api from '../utils/axios.config';
export const chatWithAI = messages => api.post('/gemini/chat', {messages}, {timeout: 35000});
export const sendContact = data => api.post('/contact', data);
export const getContacts = (page = 1, status = '') => api.get('/contact', {params: {page, ...(status ? {status} : {})}});
export const updateContact = (id, status) => api.patch(`/contact/${id}`, {status});
