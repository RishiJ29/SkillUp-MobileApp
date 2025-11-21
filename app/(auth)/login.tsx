// app/(auth)/login.tsx
import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as yup from 'yup'; // Import Yup
import { AppDispatch } from '../../store';
import { loginUser } from '../../store/authSlice';
import { loadFavouritesForUser } from '../../store/favouritesSlice';

// 1. Define the Validation Schema (Requirement 11)
const loginSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string | undefined }>({});
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { loading, error, token } = useSelector((state: any) => state.auth);

  useEffect(() => {
    if (token) {
      router.replace('/(tabs)');
    }
  }, [token, router]);

  const handleLogin = async () => {
    try {
      // Clear previous errors
      setErrors({}); 
      
      // 2. Validate the current state against the schema
      await loginSchema.validate({ username, password }, { abortEarly: false });

      // If validation succeeds:
      console.log('Validation successful! Attempting API login...');
      // Simulate login for demo - create a distinct id/token
      const id = username || `user_${Date.now()}`;
      const token = `token_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
      const user = { id, username, token };
      await AsyncStorage.setItem('token', user.token);
      await AsyncStorage.setItem('user', JSON.stringify(user));
      dispatch(loginUser.fulfilled(user, 'login', { username, password }));
      // load per-user favourites after login
      dispatch(loadFavouritesForUser(String(user.id)));
      router.replace('/(tabs)');
    } catch (validationErrors) {
      // If validation fails:
      if (validationErrors instanceof yup.ValidationError) {
        const newErrors: { [key: string]: string | undefined } = {};
        validationErrors.inner.forEach(error => {
          if (error.path) {
            newErrors[error.path] = error.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Feather name="book-open" size={48} color="#007AFF" />
          <Text style={styles.title}>SkillUp</Text>
          <Text style={styles.subtitle}>Sign in to your account</Text>

          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. student01"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
          {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Your password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

          {error && <Text style={styles.errorText}>{error}</Text>}

          <TouchableOpacity style={styles.primaryButton} onPress={handleLogin} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.primaryButtonText}>Login</Text>
            )}
          </TouchableOpacity>

          <View style={styles.row}>
            <Text style={styles.small}>Don't have an account?</Text>
            <Link href={"/register" as any} style={styles.linkInline}>
              <Text style={styles.linkText}> Register</Text>
            </Link>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  label: {
    alignSelf: 'flex-start',
    marginTop: 8,
    marginBottom: 6,
    color: '#333',
    fontWeight: '600',
  },
  input: {
    width: '100%',
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    marginBottom: 6,
  },
  errorText: {
    color: 'red',
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginBottom: 10,
  },
  primaryButton: {
    marginTop: 12,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    marginTop: 14,
    alignItems: 'center',
  },
  small: {
    color: '#666',
  },
  linkInline: {
    marginLeft: 6,
  },
  linkText: {
    color: '#007AFF',
    fontWeight: '600',
  },
});