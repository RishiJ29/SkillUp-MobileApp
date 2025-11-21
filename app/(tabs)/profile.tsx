import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../store';
import { logoutUser } from '../../store/authSlice';

export default function ProfileScreen() {
  const user = useSelector((state: any) => state.auth.user);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changing, setChanging] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [k: string]: string }>({});
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const handleChangePassword = () => {
    // Clear errors
    setFormErrors({});
    const errors: { [k: string]: string } = {};
    if (!oldPassword) errors.oldPassword = 'Enter current password';
    if (!newPassword) errors.newPassword = 'Enter a new password';
    if (newPassword && newPassword.length < 6) errors.newPassword = 'New password must be at least 6 characters';
    if (newPassword !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Simulate password change with feedback
    setChanging(true);
    setTimeout(() => {
      setChanging(false);
      Alert.alert('Success', 'Password changed successfully');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setFormErrors({});
    }, 800);
  };

  const handleLogout = async () => {
    try {
      // rely on the logout thunk to clear storage
      await dispatch(logoutUser()).unwrap();
    } catch (e) {
      // ignore
    } finally {
      router.replace('/(auth)/login');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.username ? String(user.username).charAt(0).toUpperCase() : 'U'}</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.title}>{user?.username || 'User'}</Text>
          {user?.email && <Text style={styles.email}>{user.email}</Text>}
          {user?.id && <Text style={styles.small}>ID: {user.id}</Text>}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Change Password</Text>
        <Text style={styles.fieldLabel}>Current password</Text>
        <TextInput
          value={oldPassword}
          onChangeText={setOldPassword}
          placeholder="Enter current password"
          secureTextEntry
          style={styles.input}
        />
        {formErrors.oldPassword && <Text style={styles.errorText}>{formErrors.oldPassword}</Text>}

        <Text style={styles.fieldLabel}>New password</Text>
        <TextInput
          value={newPassword}
          onChangeText={setNewPassword}
          placeholder="Choose a new password"
          secureTextEntry
          style={styles.input}
        />
        {formErrors.newPassword && <Text style={styles.errorText}>{formErrors.newPassword}</Text>}

        <Text style={styles.fieldLabel}>Confirm new password</Text>
        <TextInput
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Repeat new password"
          secureTextEntry
          style={styles.input}
        />
        {formErrors.confirmPassword && <Text style={styles.errorText}>{formErrors.confirmPassword}</Text>}

        <TouchableOpacity
          style={[styles.primaryButton, changing ? styles.primaryButtonDisabled : null]}
          onPress={handleChangePassword}
          disabled={changing}
        >
          <Text style={styles.primaryButtonText}>{changing ? 'Saving...' : 'Change Password'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 2,
  },
  headerCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
  headerInfo: {
    flex: 1,
  },
  email: {
    color: '#666',
    marginTop: 4,
  },
  small: {
    color: '#888',
    marginTop: 6,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 6,
    color: '#333',
  },
  errorText: {
    color: '#cc3131',
    marginBottom: 6,
  },
  primaryButtonDisabled: {
    opacity: 0.6,
  },
  section: {
    width: '100%',
    marginTop: 18,
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  sectionTitle: {
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 8,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  logoutBtn: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    color: '#ff3b30',
    fontWeight: '700',
    marginLeft: 6,
  },
});
