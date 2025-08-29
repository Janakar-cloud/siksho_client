import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { StackNavigationProp } from '@react-navigation/stack';
import { storeUser } from '../../utils/storage';
import { UserLogin } from '../../services/pingService';

type Props = {
  navigation: StackNavigationProp<any>;
};

export default function LoginScreen({ navigation }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    // Clear previous error messages
    setErrorMessage('');
    
    // Validate inputs
    if (!username.trim() || !password.trim()) {
      setErrorMessage('Please enter both username and password');
      return;
    }

    setIsLoading(true);
    
    try {
      // storeUser({ access_token: "response.access_token"});
      // navigation.replace('Main');
      const response = await UserLogin(username, password);
      if(response.message === "Login successful." ){
        storeUser('access_token', response.access_token);
        storeUser('refresh_token', response.refresh_token);
        storeUser('user_id', response.user_id);
        navigation.replace('Main');
      } 
      else {
        setErrorMessage('Invalid credentials');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      setErrorMessage(error.message || 'Failed to login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollView} keyboardShouldPersistTaps="handled">
      <View style={styles.container}>
        <Text style={styles.title}>
          <Text style={styles.titleGradient}>Welcome Back</Text>
        </Text>
        <Text style={styles.subtitle}>
          We've missed you! Please sign in to catch up on what you've missed
        </Text>
        <View style={{ height: 32 }} />
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Username , email or Mobile number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your login data"
            placeholderTextColor="#BDBDBD"
            value={username}
            onChangeText={(text) => {
              setUsername(text);
              setErrorMessage(''); // Clear error when user types
            }}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#BDBDBD"
            secureTextEntry
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setErrorMessage(''); // Clear error when user types
            }}
          />
        </View>
        {errorMessage ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : null}
        <LinearGradient
          colors={["#6D28D9", "#EC4899"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.loginButtonGradient}
        >
          <TouchableOpacity 
            style={[styles.loginButtonTouchable, isLoading && styles.loginButtonDisabled]} 
            onPress={handleLogin} 
            activeOpacity={0.8}
            disabled={isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'Logging in...' : 'Log in'}
            </Text>
          </TouchableOpacity>
        </LinearGradient>
        <TouchableOpacity onPress={() => {}} style={styles.forgotPasswordTouchable}>
          <Text style={styles.forgotPasswordText}>Forgot Password ?</Text>
        </TouchableOpacity>
        <View style={{ height: 60 }} />
        <TouchableOpacity
          style={styles.createAccountButton}
          onPress={() => navigation.navigate('Signup')}
          activeOpacity={0.8}
        >
          <Text style={styles.createAccountText}>Create new account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  titleGradient: {
    color: '#A21CAF', // fallback solid color for gradient text
    fontWeight: 'bold',
    fontSize: 32,
  },
  subtitle: {
    fontSize: 15,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 8,
    marginTop: 2,
  },
  inputGroup: {
    width: '100%',
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    color: '#222',
    marginBottom: 6,
    marginLeft: 2,
  },
  input: {
    height: 48,
    borderColor: '#E0E0E0',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: '#F8F8F8',
    fontSize: 15,
    color: '#222',
  },
  loginButtonGradient: {
    width: '100%',
    borderRadius: 24,
    marginTop: 10,
    marginBottom: 8,
    overflow: 'hidden',
  },
  loginButtonTouchable: {
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 24,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  forgotPasswordTouchable: {
    marginTop: 2,
    alignSelf: 'center',
  },
  forgotPasswordText: {
    color: '#EC4899',
    fontSize: 14,
    marginTop: 2,
  },
  createAccountButton: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#EC4899',
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  createAccountText: {
    color: '#EC4899',
    fontWeight: 'bold',
    fontSize: 17,
  },
  errorContainer: {
    width: '100%',
    padding: 12,
    backgroundColor: '#FFEBEE',
    borderWidth: 1,
    borderColor: '#FF3B30',
    borderRadius: 10,
    marginBottom: 10,
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 14,
    textAlign: 'center',
  },
});
