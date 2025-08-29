import React, { useState, useRef } from 'react';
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

const OtpScreen = ({ navigation, route }: any) => {
  const { username, password, question, answer, birthday, gender, email, fullName } = route.params;
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const handleChange = (text: string, idx: number) => {
    if (/^\d?$/.test(text)) {
      const newOtp = [...otp];
      newOtp[idx] = text;
      setOtp(newOtp);
      if (text && idx < 3) {
        (inputs[idx + 1].current as any)?.focus();
      }
      if (!text && idx > 0) {
        (inputs[idx - 1].current as any)?.focus();
      }
    }
  };

  const isValid = otp.every((d) => d.length === 1);
  const code = otp.join('');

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
            <TouchableOpacity onPress={() => navigation.navigate('InterestScreen', { username, password, question, answer, birthday, gender, email, otp: null, fullName })}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.logo}>SKISHO</Text>
          <Text style={styles.subtitle}>Verify your Email Address</Text>
          <Text style={styles.description}>
            Enter the 4 digit code sent to <Text style={styles.emailText}>{email || 'your email'}</Text>
          </Text>
          <View style={styles.otpRow}>
            {otp.map((digit, idx) => (
              <TextInput
                key={idx}
                ref={inputs[idx]}
                style={[styles.otpInput, digit && styles.otpInputActive]}
                value={digit}
                onChangeText={(text) => handleChange(text, idx)}
                keyboardType="number-pad"
                maxLength={1}
                returnKeyType="done"
                textAlign="center"
              />
            ))}
          </View>
          <Text style={styles.resendText}>
            Didn't receive a code? <Text style={styles.resendLink}>Resend Code</Text>
          </Text>
          <TouchableOpacity style={styles.changeEmailBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.changeEmailText}>Change the email address</Text>
          </TouchableOpacity>
          <View style={styles.spacer} />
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
                onPress={() => navigation.navigate('InterestScreen', { username, password, question, answer, birthday, gender, email, otp: code, fullName })}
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
  emailText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 16,
  },
  otpInput: {
    width: 48,
    borderBottomWidth: 2,
    borderColor: '#D3D3D3',
    fontSize: 28,
    fontWeight: 'bold',
    color: '#A4508B',
    marginHorizontal: 8,
    textAlign: 'center',
  },
  otpInputActive: {
    color: colors.primary,
    borderColor: colors.primary,
  },
  resendText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    marginBottom: 8,
  },
  resendLink: {
    color: colors.primary,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  changeEmailBtn: {
    marginBottom: 8,
  },
  changeEmailText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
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

export default OtpScreen; 