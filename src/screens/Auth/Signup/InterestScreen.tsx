import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../../../assests/colors';
import { UserRegister } from '../../../services/pingService';

const categories = [
  { key: 'entertainment', label: 'ENTERTAINMENT', image: require('../../../assests/images/category/entertainment.png') },
  { key: 'food', label: 'FOOD', image: require('../../../assests/images/category/food.png') },
  { key: 'spirituals', label: 'SPIRITUALS', image: require('../../../assests/images/category/sprituals.png') },
  { key: 'spirituals2', label: 'SPIRITUALS', image: require('../../../assests/images/category/sprituals.png') },
  { key: 'entertainment2', label: 'ENTERTAINMENT', image: require('../../../assests/images/category/entertainment.png') },
  { key: 'food2', label: 'FOOD', image: require('../../../assests/images/category/food.png') },
  { key: 'food3', label: 'FOOD', image: require('../../../assests/images/category/food.png') },
  { key: 'entertainment3', label: 'ENTERTAINMENT', image: require('../../../assests/images/category/entertainment.png') },
  { key: 'spirituals3', label: 'SPIRITUALS', image: require('../../../assests/images/category/sprituals.png') },
];

const InterestScreen = ({ navigation, route }: any) => {
  const [selected, setSelected] = useState<string[]>([]);
  const params = route.params;

  const toggleSelect = (key: string) => {
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const registerUser = async () => {
    try {
      const data = {
        username: params.username,
        full_name: params.fullName,
        password: params.password,
        security_question: params.question,
        security_answer: params.answer,
        dob: params.birthday,
        gender: params.gender,
        interest: selected,
      }
      const response = await UserRegister(data);
      const res = response.data
      console.log("res :", res);
      
      if((response.status >= 200 && response.status < 300 )&& res.message === "User updated successfully"){
        navigation.replace('Main');
      }else{
        Alert.alert('Failed to register user', "Registration failed");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const renderItem = ({ item, index }: any) => (
    <TouchableOpacity
      style={[styles.item, selected.includes(item.key) && styles.selectedItem]}
      onPress={() => toggleSelect(item.key)}
      activeOpacity={0.8}
    >
      <Image source={item.image} style={styles.image} resizeMode="contain" />
      <Text style={[styles.label, selected.includes(item.key) && styles.selectedLabel]}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={40}
    >
      <View style={styles.container}>
        <Text style={styles.logo}>SKISHO</Text>
        <Text style={styles.subtitle}>Choose your Interest</Text>
        <FlatList
          data={categories}
          renderItem={renderItem}
          keyExtractor={item => item.key}
          numColumns={3}
          contentContainerStyle={styles.grid}
          scrollEnabled={false}
        />
        <View style={styles.spacer} />
        {selected.length > 0 ? (
          <LinearGradient
            colors={["#A4508B", "#5F0A87"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <TouchableOpacity
              style={styles.buttonTouchable}
              activeOpacity={0.8}
              onPress={registerUser}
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
    paddingHorizontal: 12,
    paddingTop: 40,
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
    marginBottom: 20,
    textAlign: 'center',
  },
  grid: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  item: {
    width: 110,
    height: 120,
    margin: 8,
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: '#F8F8F8',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedItem: {
    borderColor: colors.primary,
    backgroundColor: '#F3E6F9',
  },
  image: {
    width: 60,
    height: 60,
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginTop: 2,
    textTransform: 'uppercase',
  },
  selectedLabel: {
    color: colors.primary,
    backgroundColor: '#fff',
    borderRadius: 4,
    paddingVertical: 2,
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

export default InterestScreen; 