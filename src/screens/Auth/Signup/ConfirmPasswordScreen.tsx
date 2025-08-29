import React, { useState } from 'react';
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

const ConfirmPasswordScreen = ({ navigation, route }: any) => {
  const { username, password, fullName } = route.params;
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const isValid = confirmPassword.length >= 6 && confirmPassword === password;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={40}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>
          <Text style={styles.logo}>SKISHO</Text>
          <Text style={styles.subtitle}>Next Choose your password</Text>
          <Text style={styles.description}>
            Create a strong password with combination of{`\n`}letters, numbers & symbols
          </Text>
          <TextInput
            style={[
              styles.input,
              isFocused && styles.inputActive,
            ]}
            placeholder="Confirm Password"
            placeholderTextColor="#D3D3D3"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
          />
          {confirmPassword.length > 0 && confirmPassword !== password && (
            <Text style={styles.statusTaken}>Passwords do not match</Text>
          )}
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
                onPress={() => { navigation.navigate('AddSecretScreen', { username, password, fullName }); }}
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
  input: {
    width: '100%',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D3D3D3',
    borderBottomWidth: 0,
    paddingVertical: 8,
    paddingHorizontal: 0,
    textAlign: 'center',
    marginBottom: 8,
  },
  inputActive: {
    color: colors.primary,
  },
  statusTaken: {
    color: 'red',
    fontSize: 14,
    marginTop: 2,
    marginBottom: 0,
    alignSelf: 'flex-start',
    marginLeft: 0,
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

export default ConfirmPasswordScreen; 