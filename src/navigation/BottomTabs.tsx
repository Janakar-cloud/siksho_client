import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Tab1Screen from '../screens/Home/Tab1Screen';
import Tab2Screen from '../screens/Home/Tab2Screen';
import Tab3Screen from '../screens/Home/Tab3Screen';
import Tab5Screen from '../screens/Home/Tab5Screen';
import PostUploadScreen from '../screens/Post/PostUploadScreen';
import ImageEditScreen from '../screens/Post/ImageEditScreen';
import PostEditScreen from '../screens/Post/PostEditScreen';
import PostPreviewScreen from '../screens/Post/PostPreviewScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Tab = createBottomTabNavigator();
const PostStackNav = createNativeStackNavigator();

const PostStack = () => (
  <PostStackNav.Navigator screenOptions={{ headerShown: false }}>
    <PostStackNav.Screen name="PostUploadScreen" component={PostUploadScreen} />
    <PostStackNav.Screen name="ImageEditScreen" component={ImageEditScreen} />
    <PostStackNav.Screen name="PostEditScreen" component={PostEditScreen} />
    <PostStackNav.Screen name="PostPreview" component={PostPreviewScreen} />
  </PostStackNav.Navigator>
);

const BottomTabs = () => (
  <Tab.Navigator screenOptions={{ headerShown: false }}>
    <Tab.Screen name="Tab1" component={Tab1Screen} />
    <Tab.Screen name="Tab2" component={Tab2Screen} />
    <Tab.Screen name="Tab3" component={Tab3Screen} />
    <Tab.Screen name="Post" component={PostStack} />
    <Tab.Screen name="Tab5" component={Tab5Screen} />
  </Tab.Navigator>
);

export default BottomTabs;
