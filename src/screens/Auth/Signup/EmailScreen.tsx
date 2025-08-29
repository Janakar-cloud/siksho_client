import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../../../assests/colors';

const EmailScreen = ({ navigation, route }: any) => {
  const { username, password, question, answer, birthday, gender, fullName } = route.params;
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const isValid = /^\S+@\S+\.\S+$/.test(email);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={40}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }} />
            <TouchableOpacity onPress={() => navigation.navigate('InterestScreen', { username, password, question, answer, birthday, gender, email: null, fullName })}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.logo}>SKISHO</Text>
          <Text style={styles.subtitle}>What's your Email ?</Text>
          <Text style={styles.description}>
            This help us verify and avoid false profiles
          </Text>
          <TextInput
            style={[
              styles.input,
              isFocused && styles.inputActive,
              isValid && styles.inputValid,
            ]}
            placeholder="123@gmail.com"
            placeholderTextColor="#D3D3D3"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            returnKeyType="done"
          />
          <Text style={styles.privacyNote}>🔒 Skisho doesn't store or share your Details</Text>
          <View style={styles.spacer} />
          <Text style={styles.termsText}>
            By continuing, you agree with our{''}
            <Text style={styles.link}>Terms of Use</Text> and <Text style={styles.link}>Privacy Policy</Text>
          </Text>
          {isValid ? (
            <LinearGradient
              colors={["#A4508B", "#5F0A87"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <TouchableOpacity
                style={styles.buttonTouchable}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('OtpScreen', { username, password, question, answer, birthday, gender, email, fullName })}
              >
                <Text style={styles.buttonText}>Get OTP</Text>
              </TouchableOpacity>
            </LinearGradient>
          ) : (
            <View style={styles.buttonDisabled}>
              <Text style={styles.buttonText}>Get OTP</Text>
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
    paddingTop: 20,
  },
  headerRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  skipText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 8,
    marginRight: 4,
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
    marginBottom: 20,
    lineHeight: 20,
  },
  referenceEmail: {
    color: '#B0B0B0',
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 8,
    marginTop: 8,
    fontWeight: '400',
  },
  input: {
    width: '100%',
    fontSize: 28,
    fontWeight: 'bold',
    color: '#A4508B',
    borderBottomWidth: 0,
    paddingVertical: 8,
    paddingHorizontal: 16,
    textAlign: 'center',
    marginBottom: 8,
  },
  inputActive: {
    color: colors.primary,
  },
  inputValid: {
    color: colors.primary,
  },
  privacyNote: {
    fontSize: 12,
    color: '#888',
    marginBottom: 8,
    textAlign: 'center',
  },
  termsText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'left',
    marginBottom: 8,
    marginTop: 8,
  },
  link: {
    color: colors.primary,
    textDecorationLine: 'underline',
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

export default EmailScreen; 