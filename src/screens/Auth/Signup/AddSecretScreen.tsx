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

const AddSecretScreen = ({ navigation, route }: any) => {
  const { username, password, fullName } = route.params;
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const isValid = question.length > 0 && answer.length > 0;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={40}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>
          <Text style={styles.logo}>SKISHO</Text>
          <Text style={styles.subtitle}>Add New Secret</Text>
          <Text style={styles.description}>
            Create Your Own secret question and answer
          </Text>
          <TextInput
            style={styles.input}
            placeholder="(Enter question?)"
            placeholderTextColor="#D3D3D3"
            value={question}
            onChangeText={setQuestion}
            autoCapitalize="sentences"
            autoCorrect={false}
            returnKeyType="next"
          />
          <TextInput
            style={styles.input}
            placeholder="(You can enter answer for the question !)"
            placeholderTextColor="#D3D3D3"
            value={answer}
            onChangeText={setAnswer}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
          />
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
                onPress={() => { navigation.navigate('BirthdayScreen', { username, password, question, answer, fullName }); }}
              >
                <Text style={styles.buttonText}>Add Secret</Text>
              </TouchableOpacity>
            </LinearGradient>
          ) : (
            <View style={styles.buttonDisabled}>
              <Text style={styles.buttonText}>Add Secret</Text>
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
    fontSize: 18,
    color: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#D3D3D3',
    paddingVertical: 10,
    marginBottom: 16,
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

export default AddSecretScreen; 