// utils/PrivateRoute.tsx
import React, { useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

export default function PrivateRoute({ children }: { children: React.ReactNode }) {
  const navigation = useNavigation();
  const [isAllowed, setIsAllowed] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      const checkAccess = async () => {
        setIsChecking(true);
        console.log("Checking authentication...");
        const token = await AsyncStorage.getItem('access_token');
        if (token) {
          setIsAllowed(true);
        } else {
          setIsAllowed(false);
          (navigation as any).reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
        }
        setIsChecking(false);
      };
      checkAccess();
    }, [navigation])
  );

  // Show loading while checking authentication
  if (isChecking || isAllowed === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#A259C9" />
      </View>
    );
  }

  return isAllowed ? children : null;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
