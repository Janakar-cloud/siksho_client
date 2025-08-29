import React, { useRef, useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../assests/colors';
import LinearGradient from 'react-native-linear-gradient';

const { height } = Dimensions.get('window');

interface PasswordModalProps {
  visible: boolean;
  onClose: () => void;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ visible, onClose }) => {
  const slideAnim = useRef(new Animated.Value(height)).current;
  const [password, setPassword] = useState(['', '', '', '']);
  const [confirmPassword, setConfirmPassword] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1); // 1: intro, 2: password entry, 3: secret question, 4: success
  const [secretQuestion, setSecretQuestion] = useState('');
  const [secretAnswer, setSecretAnswer] = useState('');
  const passwordRefs = [useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null)];
  const confirmRefs = [useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null)];
  const insets = useSafeAreaInsets ? useSafeAreaInsets() : { bottom: 0 };

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 350,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  useEffect(() => {
    if (visible) {
      setStep(1);
      setPassword(['', '', '', '']);
      setConfirmPassword(['', '', '', '']);
      setSecretQuestion('');
      setSecretAnswer('');
      setError('');
    }
  }, [visible]);

  useEffect(() => {
    if (visible && step === 2) {
      setTimeout(() => passwordRefs[0].current?.focus(), 400);
    }
  }, [visible, step]);

  const handleInput = (val: string, idx: number, isConfirm = false) => {
    if (/^\d?$/.test(val)) {
      if (isConfirm) {
        const arr = [...confirmPassword];
        arr[idx] = val;
        setConfirmPassword(arr);
        if (val && idx < 3) confirmRefs[idx + 1].current?.focus();
        if (!val && idx > 0) confirmRefs[idx - 1].current?.focus();
      } else {
        const arr = [...password];
        arr[idx] = val;
        setPassword(arr);
        if (val && idx < 3) passwordRefs[idx + 1].current?.focus();
        if (!val && idx > 0) passwordRefs[idx - 1].current?.focus();
      }
    }
  };

  const handleKeyPress = (e: any, idx: number, isConfirm = false) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (isConfirm) {
        if (confirmPassword[idx] === '' && idx > 0) {
          confirmRefs[idx - 1].current?.focus();
        }
      } else {
        if (password[idx] === '' && idx > 0) {
          passwordRefs[idx - 1].current?.focus();
        }
      }
    }
  };

  const handleConfirm = () => {
    if (password.join('') !== confirmPassword.join('')) {
      setError('Passwords do not match');
      return;
    }
    if (password.join('').length < 4) {
      setError('Please enter a 4 digit password');
      return;
    }
    setError('');
    setStep(3); // Go to secret question step
  };

  const handleSaveSecret = () => {
    if (!secretQuestion.trim() || !secretAnswer.trim()) {
      setError('Please enter both question and answer');
      return;
    }
    setError('');
    setStep(4); // Go to success step
  };

  const handleDone = () => {
    setStep(1);
    setPassword(['', '', '', '']);
    setConfirmPassword(['', '', '', '']);
    setSecretQuestion('');
    setSecretAnswer('');
    setError('');
    onClose();
  };

  const renderInputs = (values: string[], refs: any[], isConfirm = false) => (
    <View style={styles.inputRow}>
      {values.map((val, idx) => (
        <TextInput
            key={idx}
            ref={refs[idx]}
            style={[styles.otpInput, val && styles.otpInputActive]}
            value={val}
            onChangeText={(t) => handleInput(t, idx, isConfirm)}
            keyboardType="number-pad"
            maxLength={1}
            returnKeyType="done"
            textAlign="center"
            secureTextEntry
        />
        // <TextInput
        //   key={idx}
        //   ref={refs[idx]}
        //   style={styles.digitInput}
        //   value={val}
        //   onChangeText={t => handleInput(t, idx, isConfirm)}
        //   onKeyPress={e => handleKeyPress(e, idx, isConfirm)}
        //   keyboardType="number-pad"
        //   maxLength={1}
        //   secureTextEntry
        //   textAlign="center"
        //   returnKeyType="done"
        // />
      ))}
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.background} activeOpacity={1} onPress={onClose} />
        <Animated.View style={[styles.sheet, { transform: [{ translateY: slideAnim }], paddingBottom: insets.bottom || 24 }]}>  
          <View style={styles.dragHandle} />
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{flex: 1}}>
            <View style={styles.flexGrowBetween}>
              <View style={styles.contentTop}>
                {step === 1 ? (
                  <View style={styles.lockIconWrapper}>
                    <View style={styles.lockCircle}>
                      <Text style={styles.lockIcon}>🔓</Text>
                    </View>
                  </View>
                ) : step === 2 ? (
                  <>
                    <Text style={styles.title}>CREATE A CHAT LOCK PASSWORD</Text>
                    <Text style={styles.label}>Enter 4 digit Password</Text>
                    {renderInputs(password, passwordRefs)}
                    <Text style={[styles.label, { marginTop: 40 }]}>Re-Enter the Password</Text>
                    {renderInputs(confirmPassword, confirmRefs, true)}
                    {error ? <Text style={styles.error}>{error}</Text> : null}
                  </>
                ) : step === 3 ? (
                  <>
                    <Text style={styles.title}>ADD YOUR SECRET QUESTION</Text>
                    <Text style={styles.label}>This helps you recover your password</Text>
                    <TextInput
                      style={styles.secretInput}
                      placeholder="Enter your secret question"
                      value={secretQuestion}
                      onChangeText={setSecretQuestion}
                      placeholderTextColor="#BDBDBD"
                    />
                    <TextInput
                      style={styles.secretInput}
                      placeholder="Enter your answer"
                      value={secretAnswer}
                      onChangeText={setSecretAnswer}
                      placeholderTextColor="#BDBDBD"
                      secureTextEntry
                    />
                    {error ? <Text style={styles.error}>{error}</Text> : null}
                  </>
                ) : (
                  <>
                    <View style={styles.lockIconWrapper}>
                      <View style={[styles.lockCircle] }>
                        <Text style={[styles.lockIcon]}>✔️</Text>
                      </View>
                    </View>
                    <Text style={styles.title}>Password Created Successfully!</Text>
                  </>
                )}
              </View>
              <View style={styles.buttonBottom}>
                {step === 1 ? (
                  <LinearGradient
                    colors={["#A4508B", "#5F0A87"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.buttonGradient}
                  >
                    <TouchableOpacity style={styles.confirmBtn} onPress={() => setStep(2)} activeOpacity={0.85}>
                      <Text style={styles.confirmText}>CREATE A CHAT PASSWORD</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                ) : step === 2 ? (
                  <LinearGradient
                    colors={["#A4508B", "#5F0A87"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.buttonGradient}
                  >
                    <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm} activeOpacity={0.85}>
                      <Text style={styles.confirmText}>CONFIRM PASSWORD</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                ) : step === 3 ? (
                  <LinearGradient
                    colors={["#A4508B", "#5F0A87"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.buttonGradient}
                  >
                    <TouchableOpacity style={styles.confirmBtn} onPress={handleSaveSecret} activeOpacity={0.85}>
                      <Text style={styles.confirmText}>SAVE</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                ) : (
                  <LinearGradient
                    colors={["#A4508B", "#5F0A87"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.buttonGradient}
                  >
                    <TouchableOpacity style={styles.confirmBtn} onPress={handleDone} activeOpacity={0.85}>
                      <Text style={styles.confirmText}>DONE</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                )}
              </View>
            </View>
          </KeyboardAvoidingView>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'flex-end',
  },
  background: {
    flex: 1,
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    padding: 24,
    height: height * 0.65,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
    width: '100%',
    position: 'absolute',
    left: 0,
    bottom: 0,
  },
  dragHandle: {
    width: 60,
    height: 6,
    backgroundColor: '#ccc',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 18,
    marginTop: 4,
  },
  label: {
    fontSize: 17,
    textAlign: 'center',
    marginBottom: 10,
    marginTop: 40,
  },
  inputRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 7
  },
  digitInput: {
    width: 48,
    height: 48,
    borderWidth: 2,
    borderColor: '#BDBDBD',
    borderRadius: 12,
    marginHorizontal: 8,
    fontSize: 28,
    color: '#7C3AED',
    backgroundColor: '#fff',
    textAlign: 'center',
    shadowColor: '#7C3AED22',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  confirmBtn: {
    // marginTop: 80,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    width: '100%',
  },
  confirmText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    letterSpacing: 1,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 10,
  },
  contentCenter: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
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
    borderColor: "black",
  },
  buttonGradient: {
    width: '90%',
    borderRadius: 12,
    alignSelf: 'center',
    marginTop: 40,
  },
  lockIconWrapper: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 24,
  },
  lockCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fff',
    borderWidth: 4,
    borderColor: 'gold',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  lockIcon: {
    fontSize: 54,
    color: 'gold',
  },
  flexGrowBetween: {
    flex: 1,
    justifyContent: 'space-between',
  },
  contentTop: {
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 1,
    paddingTop: 10,
  },
  buttonBottom: {
    width: '100%',
    marginBottom: 8,
  },
  secretInput: {
    width: '90%',
    borderWidth: 1.5,
    borderColor: '#D3D3D3',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginTop: 18,
    marginBottom: 8,
    color: '#222',
    backgroundColor: '#FAFAFA',
    alignSelf: 'center',
  },
});

export default PasswordModal; 