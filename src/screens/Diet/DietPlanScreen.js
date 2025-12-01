import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { getDietPlans } from '../../api/diet';
import Loader from '../../components/Loader';

export default function DietPlanScreen({ navigation }) {
  const [dietPlans, setDietPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDietPlans();
  }, []);

  const loadDietPlans = async () => {
    try {
      setLoading(true);
      const response = await getDietPlans();
      if (response.data?.status) {
        setDietPlans(response.data.data);
      }
    } catch (error) {
      console.error('Diet plans loading error:', error);
      Alert.alert('Error', 'Failed to load diet plans');
    } finally {
      setLoading(false);
    }
  };

  const handleDietPress = (diet) => {
    Alert.alert('Coming Soon', `${diet.name} details will be available soon!`);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Diet Plans</Text>
        <Text style={styles.subtitle}>Choose your nutrition plan</Text>
      </View>

      <View style={styles.dietGrid}>
        {dietPlans.map((diet) => (
          <TouchableOpacity
            key={diet.id}
            style={styles.dietCard}
            onPress={() => handleDietPress(diet)}
          >
            <View style={styles.imageContainer}>
              <Text style={styles.dietIcon}>🥗</Text>
            </View>
            <View style={styles.dietInfo}>
              <Text style={styles.dietName}>{diet.name}</Text>
              <Text style={styles.dietDescription} numberOfLines={2}>
                {diet.description}
              </Text>
              <View style={styles.dietMeta}>
                <Text style={styles.metaText}>🎯 {diet.goal.replace('_', ' ')}</Text>
                <Text style={styles.metaText}>📅 {diet.duration_weeks} weeks</Text>
                <Text style={styles.metaText}>🔥 {diet.calories_per_day} cal/day</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
  dietGrid: {
    padding: 16,
  },
  dietCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f9ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  dietIcon: {
    fontSize: 24,
  },
  dietInfo: {
    flex: 1,
  },
  dietName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 4,
  },
  dietDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  dietMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  metaText: {
    fontSize: 12,
    color: '#888',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
});
