import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Alert, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../../../assests/colors';
import { requestOtp, verifyOtp } from '../../../services/pingService';
import { StackNavigationProp } from '@react-navigation/stack';
import { storeUser } from '../../../utils/storage';

type Props = {
  navigation: StackNavigationProp<any>;
};
// import globalStyles from '../../../assests/globalStyles';

const COUNTRY_CODE = '+91';

const Signup: React.FC<Props> = ({ navigation }) => {
  const [step, setStep] = useState(1); // 1: phone input, 2: OTP
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpToken, setOtpToken] = useState('');
  const otpInputs = useRef<(TextInput | null)[]>([]);

  const handlePhoneChange = (text: string) => {
    // Only allow numbers, max 10 digits
    const cleaned = text.replace(/[^0-9]/g, '');
    setPhone(cleaned.slice(0, 10));
  };

  const handleGetOtp = async () => {
    try {
      const response = await requestOtp(phone, 'register_user');
      const res = response.data
      if(response.status === 200 && res?.message === "OTP sent successfully"){
        setOtpToken(res.token);
        setStep(2);
      }else{
        Alert.alert('Failed to send OTP');
      }
    } 
    catch (error : any) {
      if (error?.response?.status === 400) {
        Alert.alert('Invalid phone number', error?.response?.data?.message || 'Please enter a valid phone number.');
      } else {
        Alert.alert('Failed to send OTP', 'An unexpected error occurred. Please try again.');
      }
      // Optionally, show an error message to the user
    }
  };

  const handleOtpChange = (text: string, idx: number) => {
    if (/^[0-9]?$/.test(text)) {
      const newOtp = [...otp];
      newOtp[idx] = text;
      setOtp(newOtp);
      if (text && idx < 3) {
        otpInputs.current[idx + 1]?.focus();
      }
    }
  };

  const handleOtpBackspace = (e: any, idx: number) => {
    if (e.nativeEvent.key === 'Backspace' && otp[idx] === '' && idx > 0) {
      otpInputs.current[idx - 1]?.focus();
    }
  };

  const handleContinue = async () => {
    try {
      const otpCode = otp.join('');
      const response = await verifyOtp(otpCode, otpToken);
      const res = response.data
      if(response.status ===200 && res.message === "OTP verified successfully"){
        storeUser("onboarding_token", res.token);
        navigation.replace('Onboarding');
      }else{
        Alert.alert('Failed to verify OTP');
      }
      // Optionally, navigate to the next screen or show success
    } catch (error : any ) {
      if (error?.response?.status === 400) {
        Alert.alert('OTP', error?.response?.data?.error || 'Please enter a valid OTP.');
      } else {
        Alert.alert('Failed to send OTP', 'An unexpected error occurred. Please try again.');
      }
      // console.error('Failed to verify OTP:', error);
      // Optionally, show an error message to the user
    }
  };

  const handleResend = () => {
    setOtp(['', '', '', '']);
    otpInputs.current[0]?.focus();
  };

  const handleChangeNumber = () => {
    setStep(1);
    setOtp(['', '', '', '']);
  };

  // --- UI Components ---
  const renderPhoneInput = () => (
    <View style={styles.section}>
      <Text style={styles.logo}>SKISHO</Text>
      <Text style={styles.title}>What's your number ?</Text>
      <Text style={styles.subtitle}>This help us verify and avoid false profiles</Text>
      <View style={styles.inputRow}>
        <Text style={styles.countryCodeText}>
          <Text style={{color:'#000',fontSize:24,fontWeight:'400'}}>+</Text><Text style={styles.countryCodeNumber}>91</Text>
          <Text style={styles.countryCodeArrow}> ▼</Text>
        </Text>
        <TextInput
          style={[
            styles.phoneInput,
            { color: phone.length === 0 ? '#D3D3D3' : colors.primary }
          ]}
          placeholder="1234567890"
          placeholderTextColor="#D3D3D3"
          keyboardType="number-pad"
          value={phone}
          onChangeText={handlePhoneChange}
          maxLength={10}
        />
      </View>
      <Text style={styles.infoText}>🔒 Skisho doesn't store or share your number</Text>
      <Text style={styles.termsText}>
        By continuing, you agree with our
        {'\n'}<Text style={styles.link}>Terms of Use</Text> and <Text style={styles.link}>Privacy Policy</Text>
      </Text>
      <TouchableOpacity
        disabled={phone.length !== 10}
        onPress={handleGetOtp}
        activeOpacity={0.8}
        style={{ width: '100%' }}
      >
        {phone.length === 10 ? (
          <LinearGradient
            colors={[colors.gradientcolor1, colors.gradientcolor2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientBtn}
          >
            <Text style={styles.btnText}>Get OTP</Text>
          </LinearGradient>
        ) : (
          <View style={[styles.gradientBtn, styles.disabledBtn]}>
            <Text style={styles.btnTextDisabled}>Get OTP</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );

  const renderOtpInput = () => (
    <View style={styles.section}>
      <Text style={styles.logo}>SKISHO</Text>
      <Text style={styles.title}>Verify your number</Text>
      <Text style={styles.subtitle2}>
        Enter the 4 digit code sent to <Text style={styles.boldText}>{COUNTRY_CODE} {phone}</Text>
      </Text>
      <View style={styles.otpRow}>
        {[0, 1, 2, 3].map((idx) => (
          <View key={idx} style={styles.otpInputWrapper}>
            <TextInput
              ref={ref => { otpInputs.current[idx] = ref; }}
              style={styles.otpInputUnderline}
              keyboardType="number-pad"
              maxLength={1}
              value={otp[idx]}
              onChangeText={text => handleOtpChange(text, idx)}
              onKeyPress={e => handleOtpBackspace(e, idx)}
              autoFocus={idx === 0}
            />
            <View style={styles.otpUnderline} />
          </View>
        ))}
      </View>
      <Text style={styles.resendText}>
        Didn't receive a code? <Text style={styles.resendLink} onPress={handleResend}>Resend Code</Text>
      </Text>
      <TouchableOpacity onPress={handleChangeNumber} style={styles.changeNumberBtn}>
        <Text style={styles.changeNumberText}>Change the phone number</Text>
      </TouchableOpacity>
      <TouchableOpacity
        disabled={otp.some(d => d === '')}
        onPress={handleContinue}
        activeOpacity={0.8}
        style={{ width: '100%' }}
      >
        {otp.every(d => d !== '') ? (
          <LinearGradient
            colors={[colors.gradientcolor1, colors.gradientcolor2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientBtn}
          >
            <Text style={styles.btnText}>Continue</Text>
          </LinearGradient>
        ) : (
          <View style={[styles.gradientBtn, styles.disabledBtn]}>
            <Text style={styles.btnTextDisabled}>Continue</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.white }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          {step === 1 ? renderPhoneInput() : renderOtpInput()}
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 130,
    paddingHorizontal: 24,
    backgroundColor: colors.white,
  },
  section: {
    alignItems: 'center',
    width: '100%',
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.gradientcolor2,
    marginBottom: 8,
    marginTop: 0,
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#444',
    marginBottom: 24,
    textAlign: 'center',
  },
  subtitle2: {
    fontSize: 14,
    color: '#444',
    marginBottom: 24,
    textAlign: 'center',
    marginTop: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
    marginTop: 8,
    marginLeft: '15%',
  },
  countryCodeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginRight: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryCodeNumber: {
    color: colors.gradientcolor1, // purple
    fontWeight: 'bold',
  },
  countryCodeArrow: {
    color: '#000',
    fontWeight: 'normal',
    fontSize: 20,
  },
  phoneInput: {
    flex: 1,
    fontSize: 28,
    fontWeight: 'bold',
    borderColor: colors.primary,
    paddingVertical: 4,
    paddingHorizontal: 8,
    letterSpacing: 2,
    backgroundColor: 'transparent',
  },
  infoText: {
    fontSize: 10,
    color: '#000',
    marginTop: 4,
    marginBottom: 16,
    textAlign: 'center',
  },
  termsText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    marginBottom: 6,
    marginTop: 98,
  },
  link: {
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  gradientBtn: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    width: '100%',
  },
  btnText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  btnTextDisabled: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
    opacity: 0.6,
  },
  disabledBtn: {
    backgroundColor: colors.grey,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
    marginTop: 32,
  },
  otpInputWrapper: {
    alignItems: 'center',
    marginHorizontal: 12,
  },
  otpInputUnderline: {
    fontSize: 28,
    color: '#222',
    textAlign: 'center',
    fontWeight: 'bold',
    padding: 0,
    margin: 0,
    width: 40,
    height: 40,
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  otpUnderline: {
    width: 40,
    height: 2,
    backgroundColor: '#222',
    marginTop: 2,
    borderRadius: 1,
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
  changeNumberBtn: {
    marginBottom: 1,
    marginTop: '20%',
  },
  changeNumberText: {
    color: '#444',
    fontSize: 14,
    textAlign: 'center',
  },
  boldText: {
    fontWeight: 'bold',
  },
});

export default Signup;
