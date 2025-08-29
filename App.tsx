import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, ActivityIndicator, StatusBar, useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from 'react-native/Libraries/NewAppScreen';

import LoginScreen from './src/screens/Auth/LoginScreen';
import EditProfileStatic from './src/screens/Profile/EditProfile/EditProfileStatic';
import CompeteDescription from './src/screens/CompeteScreen/CompeteDescription';
import ZoneWinnersScreen from './src/screens/CompeteScreen/ZoneWinnersScreen';
import MyAchievementsScreen from './src/screens/CompeteScreen/MyAchievementsScreen';
import OverAllOptions from './src/screens/Profile/Settings/OverAllOptions';
import MainTabNavigator from './MainTabNavigator';
import Signup from './src/screens/Auth/Signup/Signup';
import Onboarding from './src/screens/Auth/Signup/Onboarding';
import UsernameScreen from './src/screens/Auth/Signup/UsernameScreen';
import ZoneDetailsScreen from './src/screens/CompeteScreen/ZoneDetailsScreen';
import PasswordScreen from './src/screens/Auth/Signup/PasswordScreen';
import ConfirmPasswordScreen from './src/screens/Auth/Signup/ConfirmPasswordScreen';
import AddSecretScreen from './src/screens/Auth/Signup/AddSecretScreen';
import BirthdayScreen from './src/screens/Auth/Signup/BirthdayScreen';
import GenderScreen from './src/screens/Auth/Signup/GenderScreen';
import EmailScreen from './src/screens/Auth/Signup/EmailScreen';
import OtpScreen from './src/screens/Auth/Signup/OtpScreen';
import SettingsMain from './src/screens/Profile/Settings/SettingsMainScreen-del';
import PostUploadScreen from './src/screens/Post/PostUploadScreen';
import ChatDetailScreen from './src/screens/Messages/Chat/ChatDetailScreen';
import ViewProfile from './src/screens/Messages/OtherProfile/ViewProfile';
// import OverAllOptions from './src/screens/Profile/Settings/OverAllOptions';
import InterestScreen from './src/screens/Auth/Signup/InterestScreen';
import PrivateRoute from './src/utils/PrivateRoute';
import ImageEditScreen from './src/screens/Post/ImageEditScreen';
import PostEditScreen from './src/screens/Post/PostEditScreen';
import PostPreviewScreen from './src/screens/Post/PostPreviewScreen';
import StoryScreen from './src/screens/Story/StoryUpload/StoryScreen';
import EditStory from './src/screens/Story/StoryUpload/EditStory';
import PostStory from './src/screens/Story/StoryUpload/PostStory';

import StoryViewer from './src/screens/Story/StoryViewer/StoryViewer';
import OthersStoryViewer from './src/screens/Story/StoryViewer/OtherStoryViewer';
import StoryUploadScreen from './src/screens/Story/StoryUpload/StoryUploadScreen';

import {SearchAll} from './src/screens/GlobalSearch/SearchAll';
import {SearchResultsScreen} from './src/screens/GlobalSearch/SearchResultsScreen';
import { NotificationData } from './src/Notification/NotificationData';
import MySpotScreen from './src/screens/Messages/Chat/MySpotScreen';
import ScheduledPost from './src/screens/Post/ScheduledPost';

const Stack = createStackNavigator();

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const [initialRoute, setInitialRoute] = useState<'Login' | 'Main' | null>(null);

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };

  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('access_token');
      setInitialRoute(token ? 'Main' : 'Login');
    };
    checkToken();
  }, []);

  if (!initialRoute) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }
  

  return (
    <NavigationContainer>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
        {/* Public route - allow */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="Onboarding" component={Onboarding} />
        <Stack.Screen name="UsernameScreen" component={UsernameScreen} />
        <Stack.Screen name="PasswordScreen" component={PasswordScreen} />
        <Stack.Screen name="ConfirmPasswordScreen" component={ConfirmPasswordScreen} />
        <Stack.Screen name="AddSecretScreen" component={AddSecretScreen} />
        <Stack.Screen name="BirthdayScreen" component={BirthdayScreen} />
        <Stack.Screen name="GenderScreen" component={GenderScreen} />
        <Stack.Screen name="EmailScreen" component={EmailScreen} />
        <Stack.Screen name="InterestScreen" component={InterestScreen} />
        <Stack.Screen name="OtpScreen" component={OtpScreen} />
        {/* <Stack.Screen name="SettingsMain" component={SettingsMain} /> */}

        {/* Private route - allow only stoken in session */}
        <Stack.Screen
          name="OverAllOptions"
          children={() => (
            <PrivateRoute>
              <OverAllOptions />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="Main"
          children={() => (
            <PrivateRoute>
              <MainTabNavigator />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="EditProfile"
          // children={({ navigation }) => (
          children={() => (
            <PrivateRoute>
              <EditProfileStatic />
              {/* <EditProfileStatic navigation={navigation} /> */}
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="CompeteDescription"
          children={() => (
            <PrivateRoute>
              <CompeteDescription />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="ZoneDetailsScreen"
          children={() => (
            <PrivateRoute>
              <ZoneDetailsScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="ZoneWinnersScreen"
          children={() => (
            <PrivateRoute>
              <ZoneWinnersScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="MyAchievementsScreen"
          children={() => (
            <PrivateRoute>
              <MyAchievementsScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="PostUploadScreen"
          children={() => (
            <PrivateRoute>
              <PostUploadScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="ImageEditScreen"
          children={() => (
            <PrivateRoute>
              <ImageEditScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="PostEditScreen"
          children={() => (
            <PrivateRoute>
              <PostEditScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="PostPreview"
          children={() => (
            <PrivateRoute>
              <PostPreviewScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="ChatDetailScreen"
          children={({ navigation, route }) => (
            <PrivateRoute>
              <ChatDetailScreen navigation={navigation} route={route} />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="ViewProfile"
          children={({ navigation, route }) => (
            <PrivateRoute>
              <ViewProfile navigation={navigation} route={route} />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="StoryScreen"
          children={() => (
            <PrivateRoute>
              <StoryScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="EditStory"
          children={() => (
            <PrivateRoute>
              <EditStory />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="PostStory"
          children={() => (
            <PrivateRoute>
              <PostStory />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="StoryViewer"
          children={() => (
            <PrivateRoute>
              <StoryViewer />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="OthersStoryViewer"
          children={() => (
            <PrivateRoute>
              <OthersStoryViewer />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="StoryUploadScreen"
          children={() => (
            <PrivateRoute>
              <StoryUploadScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="SearchAll"
          children={() => (
            <PrivateRoute>
              <SearchAll />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="SearchResults"
          children={() => (
            <PrivateRoute>
              <SearchResultsScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="NotificationData"
          children={() => (
            <PrivateRoute>
              <NotificationData />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="MySpotScreen"
          children={() => (
            <PrivateRoute>
              <MySpotScreen />
            </PrivateRoute>
          )}
        />
        <Stack.Screen
          name="ScheduledPost"
          children={() => (
            <PrivateRoute>
              <ScheduledPost />
            </PrivateRoute>
          )}
        />
        {/* <Stack.Screen name="OverAllOptions" component={OverAllOptions} /> */}
        {/* <Stack.Screen name="SettingsScreen" component={OverAllOptions} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;