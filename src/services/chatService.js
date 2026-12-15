// src/services/chat.service.js
import axiosInstance from '../utils/axios.config';

class ChatService {

  // gửi tin nhắn
  async sendChat(to, text, attachments = []) {
    const response = await axiosInstance.post('/chats', {to,text,attachments});
    return response.data;
  }

  // lấy danh sách chat
  async getChats() {
    const response = await axiosInstance.get('/chats');
    return response.data;
  }
}

const service = new ChatService();
export default service;
