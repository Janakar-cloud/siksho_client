import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
// import { Ionicons } from '@expo/vector-icons';

// Define the navigation type for this stack
// Replace 'RootStackParamList' with your actual stack param list if available
// For now, use 'any' to avoid linter error
const CompeteScreen = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Main', { screen: 'Home_feed' })}>
          {/* Replace with a simple left arrow text or image if Ionicons is not available */}
          <Text style={styles.backArrow}>{'\u2039'}</Text>
      </TouchableOpacity>
    </View>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>
          Welcome To Skisho{"\n"}Compete Zone
        </Text>
        <Image
          source={require('../../assests/images/compete/compete.png')}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.subtitle}>
          Enjoy Unrestricted Access To{"\n"}
          Participate In All Zone,{"\n"}
          Ensuring Endless Skill{"\n"}
          Competition
        </Text>
      </View>
      <View style={styles.buttonContainer}>
        <LinearGradient
          colors={["#A259C9", "#6A82FB"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}
        >
          <TouchableOpacity style={styles.buttonTouchable} onPress={() => navigation.navigate('CompeteDescription')}>
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        </LinearGradient>
  </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    marginLeft: 8,
  },
  backButton: {
    marginTop: 4,
    marginLeft: 4,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backArrow: {
    fontSize: 32,
    color: '#4B4B4B',
    marginLeft: 2,
    marginTop: -2,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    fontFamily: 'SpaceMono-Regular',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 16,
    color: '#000',
    lineHeight: 44,
  },
  image: {
    width: 320,
    height: 220,
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111',
    textAlign: 'left',
    alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 10,
    lineHeight: 36,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 32,
    right: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  gradientButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  buttonTouchable: {
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
});

export default CompeteScreen;