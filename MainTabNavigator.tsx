import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';

import Home_feed from './src/screens/Home/Home_Feed';
import MessageScreen from './src/screens/Messages/message';
import CompeteScreen from './src/screens/CompeteScreen/CompeteScreen';
import PostUploadScreen from './src/screens/Post/PostUploadScreen';
import HubScreen from './src/screens/Post/HubScreen';
import ProfileScreen from './src/screens/Profile/ViewProfile';
import ZoneDetailsScreen from './src/screens/CompeteScreen/ZoneDetailsScreen';
import CompeteDescription from './src/screens/CompeteScreen/CompeteDescription';
import BottomNavigationBar from './src/components/BottomNavigationBar';
import { getUserDetails } from './src/services/PostAndFeedService';
import { storeUser } from './src/utils/storage';

type TabScreenNames =
  | 'Home_feed'
  | 'MessageScreen'
  | 'CompeteScreen'
  | 'HubScreen'
  | 'ProfileScreen';

type MainRouteParamList = {
  Main: {
    screen: TabScreenNames;
  };
};

type MainRoute = RouteProp<MainRouteParamList, 'Main'>;

const screens: Record<TabScreenNames, React.ComponentType<any>> = {
  Home_feed,
  MessageScreen,
  CompeteScreen,
  // PostUploadScreen,
  HubScreen,
  ProfileScreen,
  // ZoneDetailsScreen,
  // CompeteDescription
};

const MainTabNavigator = () => {
  const route = useRoute<MainRoute>();
  const navigation = useNavigation();
  const screenName: TabScreenNames = route.params?.screen ?? 'Home_feed';
  const ScreenComponent = screens[screenName];
  const load_current_user = async () =>{
    try {
      const res = await getUserDetails();
      const user_data = res.data
      const current_user_data = {
        "profile_picture": user_data?.profile_picture,
        "username": user_data?.username,
        "user_id": user_data?._id
      }
      await storeUser("current_user_data", current_user_data)
    } catch (error) {
      console.log("Error loading current user:", error);
    }
  }
  useEffect(()=>{
    load_current_user()
  })

  return (
    <View style={styles.container}>
      <ScreenComponent navigation={navigation} />
      <BottomNavigationBar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default MainTabNavigator;