import { Platform } from 'react-native';

// Use production URL for all environments
const getBaseUrl = () => {
  // Use 10.0.2.2 for Android emulator to access host machine's localhost
  // const url = 'http://10.0.2.2:5000';
  // const url = 'https://skisho-server.onrender.com';
  // const url = 'http://127.0.0.1:5000';
  // const url = 'http://10.169.120.161:5000';
  const url = 'https://skisho.nithi.xyz';
  console.log('Using emulator-friendly URL:', url);
  return url;
};

const BASE_URL = getBaseUrl();

export default {
  BASE_URL,
};
