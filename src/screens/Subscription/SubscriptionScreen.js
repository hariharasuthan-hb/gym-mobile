import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Linking,
} from 'react-native';
import { getCurrentSubscription, getSubscriptions } from '../../api/subscription';
import { config } from '../../config/config';
import Loader from '../../components/Loader';

export default function SubscriptionScreen({ navigation }) {
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [subscriptionHistory, setSubscriptionHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubscriptionData();
  }, []);

  const loadSubscriptionData = async () => {
    try {
      setLoading(true);
      const [currentResponse, historyResponse] = await Promise.all([
        getCurrentSubscription(),
        getSubscriptions()
      ]);

      if (currentResponse.data?.status === 'active') {
        setCurrentSubscription(currentResponse.data);
      }

      if (historyResponse.data?.status) {
        setSubscriptionHistory(historyResponse.data.data || []);
      }
    } catch (error) {
      console.error('Subscription data loading error:', error);
      // Continue with empty data - UI will show subscribe button
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async () => {
    Alert.alert(
      'Subscribe Now',
      'You will be redirected to the subscription page to purchase or renew your plan.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Continue',
          onPress: () => openSubscriptionPage(),
        },
      ]
    );
  };

  const openSubscriptionPage = async () => {
    const subscribeUrl = config.website.subscribeUrl;
    try {
      await Linking.openURL(subscribeUrl);
    } catch (error) {
      console.error('Error opening subscription URL:', error);
      Alert.alert('Error', 'Could not open subscription page. Please try again.');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#16a34a';
      case 'expired': return '#dc2626';
      case 'cancelled': return '#d97706';
      default: return '#6b7280';
    }
  };

  const getStatusBgColor = (status) => {
    switch (status) {
      case 'active': return '#dcfce7';
      case 'expired': return '#fecaca';
      case 'cancelled': return '#fef3c7';
      default: return '#f3f4f6';
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Subscription</Text>
        <Text style={styles.subtitle}>Manage your membership</Text>
      </View>

      <View style={styles.content}>
        {/* Current Subscription Status */}
        <View style={styles.currentPlanCard}>
          <Text style={styles.sectionTitle}>Current Plan</Text>
          {currentSubscription ? (
            <View style={styles.activePlan}>
              <View style={styles.planHeader}>
                <Text style={styles.planName}>{currentSubscription.plan_name}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(currentSubscription.status) }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(currentSubscription.status) }]}>
                    {currentSubscription.status}
                  </Text>
                </View>
              </View>
              <View style={styles.planDetails}>
                <Text style={styles.planDetail}>
                  Expires: {new Date(currentSubscription.expires_at).toLocaleDateString()}
                </Text>
                <Text style={styles.planDetail}>
                  Started: {new Date(currentSubscription.start_date).toLocaleDateString()}
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.noPlan}>
              <Text style={styles.noPlanText}>No active subscription</Text>
              <TouchableOpacity style={styles.subscribeButton} onPress={handleSubscribe}>
                <Text style={styles.subscribeButtonText}>Subscribe Now</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsCard}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionButton} onPress={handleSubscribe}>
              <Text style={styles.actionButtonText}>Upgrade Plan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => Alert.alert('Coming Soon', 'Billing history will be available soon!')}>
              <Text style={styles.actionButtonText}>Billing History</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Subscription History */}
        <View style={styles.historyCard}>
          <Text style={styles.sectionTitle}>Subscription History</Text>
          {subscriptionHistory.length > 0 ? (
            subscriptionHistory.map((subscription) => (
              <View key={subscription.id} style={styles.historyItem}>
                <View style={styles.historyHeader}>
                  <Text style={styles.historyPlanName}>{subscription.plan_name}</Text>
                  <View style={[styles.historyStatusBadge, { backgroundColor: getStatusBgColor(subscription.status) }]}>
                    <Text style={[styles.historyStatusText, { color: getStatusColor(subscription.status) }]}>
                      {subscription.status}
                    </Text>
                  </View>
                </View>
                <View style={styles.historyDetails}>
                  <Text style={styles.historyDetail}>
                    {new Date(subscription.start_date).toLocaleDateString()} - {new Date(subscription.end_date).toLocaleDateString()}
                  </Text>
                  <Text style={styles.historyPrice}>${subscription.price}/{subscription.billing_cycle}</Text>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.noHistoryText}>No subscription history available</Text>
          )}
        </View>

        {/* Benefits */}
        <View style={styles.benefitsCard}>
          <Text style={styles.sectionTitle}>Membership Benefits</Text>
          <View style={styles.benefitsList}>
            <Text style={styles.benefit}>✅ Unlimited workout access</Text>
            <Text style={styles.benefit}>✅ Personalized diet plans</Text>
            <Text style={styles.benefit}>✅ Trainer consultations</Text>
            <Text style={styles.benefit}>✅ Progress tracking</Text>
            <Text style={styles.benefit}>✅ Community access</Text>
          </View>
        </View>
      </View>
    </ScrollView>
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
  content: {
    padding: 16,
  },
  currentPlanCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 16,
  },
  activePlan: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  planDetails: {
    gap: 4,
  },
  planDetail: {
    fontSize: 14,
    color: '#666',
  },
  noPlan: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  noPlanText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  subscribeButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    minWidth: 150,
  },
  subscribeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#1a1a2e',
    fontSize: 16,
    fontWeight: '600',
  },
  historyCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  historyItem: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  historyPlanName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  historyStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  historyStatusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  historyDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyDetail: {
    fontSize: 12,
    color: '#666',
  },
  historyPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  noHistoryText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    paddingVertical: 20,
  },
  benefitsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  benefitsList: {
    gap: 8,
  },
  benefit: {
    fontSize: 14,
    color: '#666',
  },
});
