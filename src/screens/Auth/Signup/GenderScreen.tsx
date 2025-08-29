import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../../../assests/colors';

const genderOptions = [
  { label: 'Male', value: 'male', icon: '♂️' },
  { label: 'female', value: 'female', icon: '♀️' },
  { label: 'Others', value: 'other', icon: '⚧️' },
];

const GenderScreen = ({ navigation, route }: any) => {
  const { username, password, question, answer, birthday, fullName } = route.params;
  const [gender, setGender] = useState<string | null>(null);

  const isValid = !!gender;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={40}
    >
      <View style={styles.container}>
        <Text style={styles.logo}>SKISHO</Text>
        <Text style={styles.subtitle}>What is your Gender?</Text>
        <Text style={styles.description}>
          Please choose your Gender. This will be{`\n`}used to identify your needs.
        </Text>
        <View style={styles.genderRow}>
          {genderOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.genderBox,
                gender === option.value && styles.genderBoxActive,
              ]}
              onPress={() => setGender(option.value)}
              activeOpacity={0.8}
            >
              <Text style={styles.genderIcon}>{option.icon}</Text>
              <Text style={styles.genderLabel}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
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
              onPress={() => { navigation.navigate('InterestScreen', { username, password, question, answer, birthday, gender, fullName }); }}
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
  genderRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 16,
  },
  genderBox: {
    width: '40%',
    minHeight: 150,
    borderWidth: 1,
    borderColor: '#D3D3D3',
    borderRadius: 12,
    margin: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  genderBoxActive: {
    borderColor: colors.primary,
    backgroundColor: '#F3E6F9',
  },
  genderIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  genderLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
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

export default GenderScreen; 