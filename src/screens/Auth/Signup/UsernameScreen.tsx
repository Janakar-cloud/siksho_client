import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../../../assests/colors';

const mockCheckUsername = (username: string): Promise<'available' | 'taken' | 'empty'> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!username) resolve('empty');
      else if (username.toLowerCase() === 'taken' || username.length < 3) resolve('taken');
      else resolve('available');
    }, 600);
  });
};

const UsernameScreen = ({ navigation, route }: any) => {
  const [username, setUsername] = useState('');
  const [status, setStatus] = useState<'empty' | 'available' | 'taken'>('empty');
  const [checking, setChecking] = useState(false);

  const { fullName } = route.params;

  useEffect(() => {
    let active = true;
    setChecking(true);
    mockCheckUsername(username).then((result) => {
      if (active) {
        setStatus(result);
        setChecking(false);
      }
    });
    return () => { active = false; };
  }, [username]);

  const isButtonEnabled = status === 'available';

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={40}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>
          <Text style={styles.logo}>SKISHO</Text>
          <Text style={styles.subtitle}>Next create your Username</Text>
          <Text style={styles.description}>
            Your username is unique You can always{`\n`}change it later
          </Text>
          <View style={styles.inputRow}>
            <Text style={styles.atSign}>@</Text>
            <TextInput
              style={[
                styles.input,
                username.length > 0 && styles.inputActive,
              ]}
              placeholder="Your Skisho ID"
              placeholderTextColor="#D3D3D3"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
            />
          </View>
          {status === 'available' && (
            <Text style={styles.statusAvailable}>User name is available</Text>
          )}
          {status === 'taken' && (
            <Text style={styles.statusTaken}>Try other username</Text>
          )}
          <View style={styles.spacer} />
          {isButtonEnabled ? (
            <LinearGradient
              colors={["#A4508B", "#5F0A87"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <TouchableOpacity
                style={styles.buttonTouchable}
                activeOpacity={0.8}
                onPress={() => { navigation.navigate('PasswordScreen', { username, fullName }); }}
              >
                <Text style={styles.buttonText}>Continue</Text>
              </TouchableOpacity>
            </LinearGradient>
          ) : (
            <View style={styles.buttonDisabled}>
              <Text style={styles.buttonText}>Continue</Text>
            </View>
          )}
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.gradientcolor2,
    letterSpacing: 2,
    marginBottom: 8,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#000',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    marginBottom: 8,
  },
  atSign: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D3D3D3',
    marginRight:10,
    textAlign: 'center',
  },
  input: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D3D3D3',
    borderBottomWidth: 0,
    paddingVertical: 8,
    paddingHorizontal: 0,
    textAlign: 'center',
  },
  inputActive: {
    color: colors.primary,
  },
  statusAvailable: {
    color: 'green',
    fontSize: 14,
    marginTop: 2,
    marginBottom: 0,
    textAlign: 'center',
    marginLeft: 32,
  },
  statusTaken: {
    color: 'red',
    fontSize: 14,
    marginTop: 2,
    marginBottom: 0,
    textAlign: 'center',
    marginLeft: 32,
  },
  spacer: {
    flex: 1,
  },
  buttonGradient: {
    width: '100%',
    borderRadius: 12,
    marginBottom: 32,
  },
  buttonTouchable: {
    width: '100%',
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 12,
  },
  buttonDisabled: {
    width: '100%',
    backgroundColor: '#C0C0C0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 32,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default UsernameScreen; 