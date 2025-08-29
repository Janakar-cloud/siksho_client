import axios, { AxiosResponse } from 'axios';
import config from '../config/apiConfig';
import { getUser } from '../utils/storage';

// Types
export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  message_type: 'text' | 'image' | 'video' | 'audio';
  created_at: string;
  updated_at: string;
  is_read: boolean;
}

export interface ChatHistoryResponse {
  data: any[];
  error: null | string;
  message: string;
  success: boolean;
}

// Fetch message history
export const fetchMessageHistory = async (
  receiverId: string,
  limit: number = 10,
  offset: number = 0
// ): Promise<ChatHistoryResponse> => {
): Promise<AxiosResponse<ChatHistoryResponse>> => {
  const access_token = await getUser('access_token');
  const refresh_token = await getUser('refresh_token');
  const response = await axios.get(`${config.BASE_URL}/api/messages/history?receiver_id=${receiverId}&limit=${limit}&offset=${offset}`, {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(access_token && { 'Authorization': `Bearer ${access_token}` }),
      ...(refresh_token && { 'Refresh-Token': refresh_token })
    }
  });
  return response;
  // try {
  // } catch (error: any) {
  //   console.error('Error fetching message history:', error);
  //   throw new Error('Failed to fetch message history');
  // }
};

// Send message
export const sendMessage = async (
  receiverId: string,
  content: string,
  messageType: string = 'text'
): Promise<any> => {
  try {
    const access_token = await getUser('access_token');
    const refresh_token = await getUser('refresh_token');
    
    const response = await axios.post(`${config.BASE_URL}/api/messages`, {
      receiver_id: receiverId,
      message: content,
      // message_type: messageType
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(access_token && { 'Authorization': `Bearer ${access_token}` }),
        ...(refresh_token && { 'Refresh-Token': refresh_token }),
      }
    });

    return response.data;
  } catch (error: any) {
    console.error('Error sending message:', error);
    throw new Error('Failed to send message');
  }
};

// Mark messages as read
export const markMessagesAsRead = async (senderId: string): Promise<boolean> => {
  try {
    const access_token = await getUser('access_token');
    const refresh_token = await getUser('refresh_token');
    
    const response = await axios.put(`${config.BASE_URL}/api/messages/mark-read`, {
      sender_id: senderId
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(access_token && { 'Authorization': `Bearer ${access_token}` }),
        ...(refresh_token && { 'Refresh-Token': refresh_token }),
      }
    });

    return response.data.success;
  } catch (error: any) {
    console.error('Error marking messages as read:', error);
    return false;
  }
};

// Get users list
export const getUsersList = async (): Promise<any> => {
  const access_token = await getUser('access_token');
  const refresh_token = await getUser('refresh_token');
  
  const response = await axios.get(`${config.BASE_URL}/user_profile/users/list`, {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(access_token && { 'Authorization': `Bearer ${access_token}` }),
      ...(refresh_token && { 'Refresh-Token': refresh_token }),
    }
  });
  
  return response;
  // try {
  // } catch (error: any) {
  //   console.error('Error fetching users list:', error);
  //   throw new Error('Failed to fetch users list');
  // }
};