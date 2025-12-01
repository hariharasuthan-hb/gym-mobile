import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';
import { getCurrentSubscription } from '../api/subscription';
import { config } from '../config/config';
import Loader from './Loader';

export default function SubscriptionCheck({ children, navigation }) {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkSubscription();
  }, []);

  const checkSubscription = async () => {
    try {
      setLoading(true);
      const response = await getCurrentSubscription();
      const subscriptionData = response.data;

      // Check if subscription exists and is active
      if (subscriptionData && subscriptionData.status === 'active') {
        setSubscription(subscriptionData);
      } else {
        // No active subscription, redirect to web
        showSubscriptionRequired();
      }
    } catch (error) {
      console.error('Subscription check error:', error);

      // For testing: if API fails, assume no subscription and redirect to web
      // This allows testing the redirect functionality even with API issues
      showSubscriptionRequired();
    } finally {
      setLoading(false);
    }
  };

  const showSubscriptionRequired = () => {
    Alert.alert(
      'Login Required',
      'You need to login to the website first to access or purchase a subscription. This will open the website where you can login.',
      [
        {
          text: 'Go to Website',
          onPress: () => openWebLogin(),
        },
        {
          text: 'Cancel',
          onPress: () => navigation.replace('Login'),
          style: 'cancel',
        },
      ],
      { cancelable: false }
    );
  };

  const openWebLogin = async () => {
    const loginUrl = config.website.loginUrl;
    try {
      await Linking.openURL(loginUrl);
      // After opening browser, redirect back to login
      navigation.replace('Login');
    } catch (error) {
      console.error('Error opening login URL:', error);
      Alert.alert('Error', 'Could not open login page. Please try again.');
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Loader />
        <Text style={styles.loadingText}>Checking subscription...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error checking subscription</Text>
        <TouchableOpacity style={styles.retryButton} onPress={checkSubscription}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // If subscription is active, render children
  return subscription ? children : null;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#dc3545',
    marginBottom: 20,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#1a1a2e',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 120,
  },
  retryText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
