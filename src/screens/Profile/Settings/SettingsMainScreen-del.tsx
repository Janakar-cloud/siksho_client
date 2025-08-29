import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const SettingsMainScreen = () => {
  const navigation = useNavigation();
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Settings</Text>
      <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('MyActivity')}>
        <Icon name="stats-chart-outline" size={22} style={styles.icon} />
        <Text style={styles.label}>My Activity</Text>
        <Icon name="chevron-forward" size={18} style={styles.chevron} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('AppSettings')}>
        <Icon name="settings-outline" size={22} style={styles.icon} />
        <Text style={styles.label}>App Settings</Text>
        <Icon name="chevron-forward" size={18} style={styles.chevron} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('PrivacySettings')}>
        <Icon name="lock-closed-outline" size={22} style={styles.icon} />
        <Text style={styles.label}>Privacy Settings</Text>
        <Icon name="chevron-forward" size={18} style={styles.chevron} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('PaymentHistory')}>
        <Icon name="card-outline" size={22} style={styles.icon} />
        <Text style={styles.label}>Payments History</Text>
        <Icon name="chevron-forward" size={18} style={styles.chevron} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('AccountSettings')}>
        <Icon name="person-outline" size={22} style={styles.icon} />
        <Text style={styles.label}>Account Management</Text>
        <Icon name="chevron-forward" size={18} style={styles.chevron} />
      </TouchableOpacity>
      {/* Add more options as needed */}
      <TouchableOpacity style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  icon: { marginRight: 14, color: '#7B2FF7' },
  label: { flex: 1, fontSize: 16, color: '#222' },
  chevron: { color: '#bbb' },
  logoutBtn: {
    marginTop: 32,
    backgroundColor: 'linear-gradient(90deg, #7B2FF7 0%, #F107A3 100%)',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

export default SettingsMainScreen; 