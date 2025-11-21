import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../store';
import { logoutUser } from '../../store/authSlice';

export default function LogoutScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  useEffect(() => {
    async function doLogout() {
      // optional confirmation
      Alert.alert('Logout', 'You will be signed out.', [
        {
          text: 'Cancel',
          style: 'cancel',
          onPress: () => {
            router.replace('/(tabs)');
          },
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('token');
            await AsyncStorage.removeItem('user');
            dispatch(logoutUser());
            router.replace('/(auth)/login');
          },
        },
      ]);
    }
    doLogout();
  }, [dispatch, router]);

  return (
    <View style={styles.container}>
      <Feather name="log-out" size={48} color="#ff3b30" />
      <Text style={styles.title}>Signing out...</Text>
      <ActivityIndicator style={{ marginTop: 16 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '600',
  },
});
