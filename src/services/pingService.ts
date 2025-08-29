import axios from 'axios';
import config from '../config/apiConfig';
import { Alert } from 'react-native';
import { getUser } from '../utils/storage';

export const fetchPing = async (): Promise<string> => {
  try {
    const response = await axios.get(`${config.BASE_URL}/ping`);
    return response.data;
  } catch (error) {
    console.error('Ping API Error:', error);
    throw new Error('Failed to fetch ping');
  }
};

// Simple network connectivity test
export const testBasicConnectivity = async () => {
  try {
    console.log('Testing basic network connectivity...');
    
    // Test with a simple, reliable endpoint
    const response = await axios.get('https://httpbin.org/get', { 
      timeout: 10000,
      headers: {
        'Accept': 'application/json',
      }
    });
    
    console.log('Basic connectivity test successful:', response.status);
    return true;
  } catch (error: any) {
    console.error('Basic connectivity test failed:', error.message);
    return false;
  }
};

// Test network connectivity
export const testNetwork = async () => {
  try {
    console.log('Testing network connectivity...');
    console.log('BASE_URL:', config.BASE_URL);
    
    // Test with a simple GET request
    const response = await axios.get(`${config.BASE_URL}/health`, { timeout: 10000 });
    console.log('Network test successful:', response.status);
    return true;
  } catch (error: any) {
    console.error('Network test failed:', error.message);
    console.error('Full error:', error);
    return false;
  }
};

export const requestOtp = async (phone: string, purpose: string) => {
  const fullUrl = `${config.BASE_URL}/api/request_otp`;
  const response = await axios.post(fullUrl, 
    { 'email_or_phone': phone, 'purpose': purpose, 'country_code': '+91' },
    { 
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    }
  );
  return response;
};
// try {
// } catch (error: any) {
//   console.error('Error message:', error.message);
//   throw new Error('Failed to request OTP');
// }

export const verifyOtp = async (otp: string, token: string) => {
  const response = await axios.post(`${config.BASE_URL}/api/verify_otp`, { otp },{
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`,
    }
  });
  return response;
  // try {
  // } catch (error) {
  //   console.error('Verify OTP API Error:', error);
  //   throw new Error('Failed to verify OTP');
  // }
};

export const UserLogin = async (email: any, password: string) => {
  try {
    const response = await axios.post(`${config.BASE_URL}/api/login`, { "email_or_username_or_mobilenumber":email, password });
    return response.data;
  } catch (error: any) {
    console.log('User Login API Error:', error);
    // Throw the error instead of showing Alert so the component can handle it
    if (error.response) {
      // Server responded with error status
      throw new Error(error.response.data?.message || 'Login failed');
    } else if (error.request) {
      // Network error
      throw new Error('Network error. Please check your internet connection.');
    } else {
      // Other error
      throw new Error('Login failed. Please try again.');
    }
  }
}

export const UserRegister = async (userData: any) => {
  const onboarding_token = await getUser('onboarding_token');
  const response = await axios.post(`${config.BASE_URL}/api/register`, userData, {
    headers:{
      "Authorization": `Bearer ${onboarding_token}`
    }
  });
  return response;
  // try {
  // } catch (error) {
  //   console.error('User Register API Error:', error);
  //   throw new Error('Failed to register');
  // }
}

// {
//   username: string;
//   full_name: string;
//   password: string;
//   security_question: string;
//   security_answer: string;
//   dob: string;
//   gender: string;
//   interest: string[];
// }