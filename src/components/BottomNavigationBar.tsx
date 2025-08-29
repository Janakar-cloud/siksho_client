import React from 'react';
import { View, TouchableOpacity, StyleSheet, Image, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const profileImage = require('../assests/images/Profile/female.jpg'); // Placeholder profile image

const BottomNavigationBar = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const currentScreen = route.params?.screen ?? 'Home_feed';

  const tabs = [
    { name: 'Home_feed', image: require('../assests/Bottom_Images/Home_Feed.png'), type: 'image', badge: 12 },
    { name: 'MessageScreen', image: require('../assests/Bottom_Images/Message.png'), type: 'image', badge: 12 },
    { name: 'CompeteScreen', image: require('../assests/Bottom_Images/Compete.png'), type: 'image', badge: 12  },
    // { name: 'PostUploadScreen', image: require('../assests/Bottom_Images/Post.png'), type: 'image', badge: 12 },
    { name: 'HubScreen', image: require('../assests/Bottom_Images/Post.png'), type: 'image', badge: 0 }, // Use Post.png as placeholder for HubScreen icon
    { name: 'ProfileScreen', image: require('../assests/Bottom_Images/Profile.png'), type: 'image', badge: 12  },
  ];

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab, idx) => {
        const isActive = currentScreen === tab.name;
        return (
          <TouchableOpacity
            key={tab.name}
            style={[styles.tabButton, isActive && styles.activeTabButton]}
            onPress={() => (navigation as any).navigate('Main', { screen: tab.name })}
          >
            {tab.name === 'CompeteScreen' ? (
              <Image
                source={tab.image}
                style={styles.competeScreenIcon}
              />
            ) : tab.name === 'ProfileScreen' ? (
              <Image
                source={tab.image}
                style={styles.profileImage}
              />
            ) : (
              <Image
                source={tab.image}
                style={styles.tabImage}
              />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 5,
    left: 0,
    right: 0,
    height: 60,
    width: '93%',
    marginLeft: '2%',
    flexDirection: 'row',
    backgroundColor: 'rgba(30,30,30,0.7)',
    borderRadius: 30,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 999,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    position: 'relative',
  },
  activeIconCircle: {
    backgroundColor: '#fff',
  },
  activeTabButton: {},
  profileImage: {
    width: 48,
    height: 32,
    borderRadius: 16,
  },
  competeScreenIcon: {
    width: 68,
    height: 52,
    borderRadius: 16,
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#e23e8a',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    zIndex: 10,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  tabImage: {
    width: 58,
    height: 46,
    resizeMode: 'contain',
  },
});

export default BottomNavigationBar;