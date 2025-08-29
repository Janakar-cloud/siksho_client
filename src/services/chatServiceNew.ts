// import axios from 'axios';
// import config from '../config/apiConfig';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// // Types
// export interface Message {
//   id: string;
//   sender_id: string;
//   receiver_id: string;
//   content: string;
//   message_type: 'text' | 'image' | 'video' | 'audio';
//   created_at: string;
//   updated_at: string;
//   is_read: boolean;
// }

// export interface ChatHistoryResponse {
//   messages: Message[];
//   total_count: number;
//   has_more: boolean;
// }

// // Get stored tokens
// const getStoredTokens = async () => {
//   try {
//     const userData = await AsyncStorage.getItem('access_token');
//     if (userData) {
//       const parsed = JSON.parse(userData);
//       return {
//         accessToken: parsed.access_token,
//         refreshToken: parsed.refresh_token
//       };
//     }
//     return null;
//   } catch (error) {
//     console.error('Error getting stored tokens:', error);
//     return null;
//   }
// };

// // Create axios instance
// const createApiInstance = async () => {
//   const tokens = await getStoredTokens();
  
//   return axios.create({
//     baseURL: config.BASE_URL,
//     timeout: 15000,
//     headers: {
//       'Content-Type': 'application/json',
//       'Accept': 'application/json',
//       ...(tokens?.accessToken && { 'Authorization': `Bearer ${tokens.accessToken}` }),
//       ...(tokens?.refreshToken && { 'Refresh-Token': tokens.refreshToken }),
//     }
//   });
// };

// // Fetch message history
// export const fetchMessageHistory = async (
//   receiverId: string,
//   limit: number = 20,
//   offset: number = 0
// ): Promise<ChatHistoryResponse> => {
//   try {
//     const api = await createApiInstance();
    
//     const response = await api.get('/api/messages/history', {
//       params: {
//         receiver_id: receiverId,
//         limit,
//         offset
//       }
//     });

//     return response.data;
//   } catch (error: any) {
//     console.error('Error fetching message history:', error);
//     throw new Error('Failed to fetch message history');
//   }
// };

// // Send message
// export const sendMessage = async (
//   receiverId: string,
//   content: string,
//   messageType: string = 'text'
// ): Promise<any> => {
//   try {
//     const api = await createApiInstance();
    
//     const response = await api.post('/api/messages/send', {
//       receiver_id: receiverId,
//       content,
//       message_type: messageType
//     });

//     return response.data;
//   } catch (error: any) {
//     console.error('Error sending message:', error);
//     throw new Error('Failed to send message');
//   }
// };

// // Mark messages as read
// export const markMessagesAsRead = async (senderId: string): Promise<boolean> => {
//   try {
//     const api = await createApiInstance();
    
//     const response = await api.put('/api/messages/mark-read', {
//       sender_id: senderId
//     });

//     return response.data.success;
//   } catch (error: any) {
//     console.error('Error marking messages as read:', error);
//     return false;
//   }
// }; 