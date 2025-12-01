import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import SubscriptionCheck from '../../components/SubscriptionCheck';
import DashboardStats from '../../components/DashboardStats';
import { getProfile } from '../../api/auth';
import { getCurrentSubscription } from '../../api/subscription';

export default function DashboardScreen({ navigation }) {
  const [profile, setProfile] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  const menuItems = [
    { title: 'Workout Plans', screen: 'Workout' },
    { title: 'Diet Plans', screen: 'Diet' },
    { title: 'Attendance', screen: 'Attendance' },
    { title: 'Profile', screen: 'Profile' },
    { title: 'Subscription', screen: 'Subscription' },
  ];

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [profileResponse, subscriptionResponse] = await Promise.all([
        getProfile(),
        getCurrentSubscription()
      ]);

      if (profileResponse.data?.status) {
        setProfile(profileResponse.data.data);
      }

      if (subscriptionResponse.data?.status === 'active') {
        setSubscription(subscriptionResponse.data);
      }
    } catch (error) {
      console.error('Dashboard data loading error:', error);
      // Continue with empty data - dashboard will show defaults
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    navigation.replace('Login');
  };

  return (
    <SubscriptionCheck navigation={navigation}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Gym Dashboard</Text>
          <Text style={styles.subtitle}>
            {profile?.name ? `Welcome back, ${profile.name}!` : 'Welcome to your fitness journey!'}
          </Text>
        </View>

        {/* Dashboard Stats */}
        <DashboardStats
          subscription={subscription}
          profile={profile}
          stats={profile?.stats}
        />

        <View style={styles.grid}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => {
              if (item.screen) {
                navigation.navigate(item.screen);
              } else {
                Alert.alert('Info', `${item.title} feature coming soon!`);
              }
            }}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>Manage your {item.title.toLowerCase()}</Text>
          </TouchableOpacity>
        ))}
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SubscriptionCheck>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1a1a2e',
    padding: 30,
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#ddd',
  },
  grid: {
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  logoutButton: {
    backgroundColor: '#dc3545',
    margin: 20,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
