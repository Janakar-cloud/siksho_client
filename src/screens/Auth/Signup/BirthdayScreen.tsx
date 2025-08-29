import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Modal,
  FlatList,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../../../assests/colors';

const months = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'
];
const years = Array.from({ length: 2100 - 1900 + 1 }, (_, i) => 1900 + i);
const daysInMonth = (month: number, year: number) => {
  return new Date(year, month + 1, 0).getDate();
};

// Age calculation function
const getAge = (year: number, month: number, day: number) => {
  const today = new Date();
  let age = today.getFullYear() - year;
  if (
    today.getMonth() < month ||
    (today.getMonth() === month && today.getDate() < day)
  ) {
    age--;
  }
  return age;
};

const BirthdayScreen = ({ navigation, route }: any) => {
  const { username, password, question, answer, fullName } = route.params;
  const [year, setYear] = useState(2000);
  const [month, setMonth] = useState(0); // 0-indexed
  const [day, setDay] = useState(1);
  const [modal, setModal] = useState<'year' | 'month' | 'day' | null>(null);

  const days = Array.from({ length: daysInMonth(month, year) }, (_, i) => i + 1);
  const age = getAge(year, month, day);
  const isValid = year !== undefined && day !== undefined && month >= 0 && year >= 1900 && year <= 2100 && day >= 1 && day <= daysInMonth(month, year) && age >= 12;
  const formattedDate = `${months[month]} ${day.toString().padStart(2, '0')} ${year}`;

  const renderModal = (type: 'year' | 'month' | 'day', data: any[], value: number, setValue: (v: number) => void) => (
    <Modal visible={modal === type} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <FlatList
            data={data}
            keyExtractor={item => item.toString()}
            renderItem={({ item, index }) => (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => {
                  setValue(type === 'month' ? index : item);
                  setModal(null);
                }}
              >
                <Text style={[styles.modalItemText, (type === 'month' ? index : item) === value && styles.modalItemTextActive]}>
                  {type === 'month' ? item : item.toString()}
                </Text>
              </TouchableOpacity>
            )}
            initialScrollIndex={type === 'year' ? data.indexOf(value) : type === 'month' ? value : data.indexOf(value)}
            getItemLayout={(_, index) => ({ length: 40, offset: 40 * index, index })}
            style={{ maxHeight: 300 }}
            showsVerticalScrollIndicator={false}
          />
          <TouchableOpacity style={styles.closeModalBtn} onPress={() => setModal(null)}>
            <Text style={styles.closeModalText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={40}
    >
      <View style={styles.container}>
        <Text style={styles.logo}>SKISHO</Text>
        <Text style={styles.subtitle}>Hi user, when's your birthday?</Text>
        <Text style={styles.description}>
          Only to make sure you're old enough to use skisho.
        </Text>
        <Text style={[styles.date, isValid && styles.dateActive]}>{formattedDate}</Text>
        <View style={styles.pickerRow}>
          <TouchableOpacity style={styles.pickerBox} onPress={() => setModal('month')}>
            <Text style={styles.pickerText}>{months[month]}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.pickerBox} onPress={() => setModal('day')}>
            <Text style={styles.pickerText}>{day}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.pickerBox} onPress={() => setModal('year')}>
            <Text style={styles.pickerText}>{year}</Text>
          </TouchableOpacity>
        </View>
        {renderModal('month', months, month, setMonth)}
        {renderModal('day', days, day, setDay)}
        {renderModal('year', years, year, setYear)}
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
              onPress={() => {
                const birthday = new Date(year, month, day).toISOString();
                navigation.navigate('GenderScreen', { username, password, question, answer, birthday, fullName });
              }}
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
  date: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#A9A9A9',
    marginBottom: 8,
    textAlign: 'center',
  },
  dateActive: {
    color: colors.primary,
  },
  pickerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginBottom: 16,
  },
  pickerBox: {
    flex: 1,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#D3D3D3',
    borderRadius: 8,
    backgroundColor: '#F8F8F8',
    alignItems: 'center',
    paddingVertical: 10,
  },
  pickerText: {
    fontSize: 18,
    color: colors.primary,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: 250,
    maxHeight: 350,
    alignItems: 'center',
  },
  modalItem: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  modalItemText: {
    fontSize: 18,
    color: '#333',
  },
  modalItemTextActive: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  closeModalBtn: {
    marginTop: 10,
    padding: 8,
  },
  closeModalText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 16,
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

export default BirthdayScreen; 