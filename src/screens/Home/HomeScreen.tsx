import React, { useCallback } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { StackNavigationProp } from '@react-navigation/stack';
import { removeUser } from '../../utils/storage';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import MessageScreen from '../Messages/message';
import ProfileScreen from '../Profile/ViewProfile';
import Home_feed from './Home_Feed';
import PostUploadScreen from '../Post/PostUploadScreen';
import CompeteScreen from '../CompeteScreen/CompeteScreen';
// import Button from '../../components/Button';

// Dummy placeholder screens
type Props = {
  navigation: StackNavigationProp<any>;
};

// function HomeFeed( ) {
//     const route = useRoute();

//   useFocusEffect(
//     useCallback(() => {
//       console.log('Focused tab:', route.name);
//     }, [route.name])
//   );
//   const handleLogout = () => {
//     removeUser();
//     navigation.replace('Login');
//   };
//   return (
//     <View style={styles.screen}>
//       <Text style={styles.text}>Home Feed</Text>
//       <Button title="Logout" onPress={handleLogout} />
//     </View>
//   );
// }

// function CompeteScreen() {
//     const route = useRoute();

//   useFocusEffect(
//     useCallback(() => {
//       console.log('Focused tab:', 'Compete');
//     }, [])
//   );
//   return (
//     <View style={styles.screen}>
//       <Text style={styles.text}>Achievements</Text>
//     </View>
//   );
// }

const Tab = createBottomTabNavigator();

export default function HomeScreen() {
  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: styles.tabBar,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: string = '';

            if (route.name === 'Home') {
              iconName = 'home-outline';
            } else if (route.name === 'Messages') {
              iconName = 'chatbubble-ellipses-outline';
            } else if (route.name === 'Achievements' || route.name === 'Achievements1') {
              iconName = 'trophy-outline';
            } else if (route.name === 'Profile') {
              iconName = 'person-outline';
            }

            return <Ionicons name={iconName} size={28} color={focused ? '#ffffff' : '#aaaaaa'} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={Home_feed} />
        <Tab.Screen name="Messages" component={MessageScreen} />
        <Tab.Screen name="Achievements" component={CompeteScreen} />
        <Tab.Screen name="Achievements1" component={PostUploadScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#1e1e1e',
    borderTopWidth: 0,
    height: 50,
    borderRadius: 20,
    margin: 8
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
  },
  text: {
    fontSize: 20,
    fontWeight: '500',
  },
});
