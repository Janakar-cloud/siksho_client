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

const Onboarding = ({ navigation }: any) => {
  const [fullName, setFullName] = useState('');

  const isButtonEnabled = fullName.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={40}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>
          <Text style={styles.logo}>SKISHO</Text>
          <Text style={styles.subtitle}>Your Full name</Text>
          <Text style={styles.description}>
            It will be displayed on your profile and you will{`\n`}be able to change it later
          </Text>
          <TextInput
            style={[
              styles.input,
              isButtonEnabled && styles.inputActive,
            ]}
            placeholder="Your Full name"
            placeholderTextColor="#D3D3D3"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
            returnKeyType="done"
          />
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
                onPress={() => navigation.navigate('UsernameScreen', {fullName})}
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
    marginRight: 4,
  },
  input: {
    flex: 1,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D3D3D3',
    borderBottomWidth: 0,
    paddingVertical: 8,
    paddingHorizontal: 0,
    textAlign: 'left',
  },
  inputActive: {
    color: colors.primary,
  },
  statusAvailable: {
    color: 'green',
    fontSize: 14,
    marginTop: 2,
    marginBottom: 0,
    alignSelf: 'flex-start',
    marginLeft: 32,
  },
  statusTaken: {
    color: 'red',
    fontSize: 14,
    marginTop: 2,
    marginBottom: 0,
    alignSelf: 'flex-start',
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

export default Onboarding;
