import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { getWorkoutPlanDetails } from '../../api/workout';
import { markAttendance } from '../../api/attendance';
import Loader from '../../components/Loader';

export default function WorkoutDetailScreen({ navigation, route }) {
  const { workoutId } = route.params;
  const [workout, setWorkout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWorkoutDetails();
  }, [workoutId]);

  const loadWorkoutDetails = async () => {
    try {
      setLoading(true);
      const response = await getWorkoutPlanDetails(workoutId);
      if (response.data?.status) {
        setWorkout(response.data.data);
      }
    } catch (error) {
      console.error('Workout details loading error:', error);
      Alert.alert('Error', 'Failed to load workout details');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleStartWorkout = async () => {
    Alert.alert(
      'Start Workout',
      `Ready to start "${workout.name}"? This will mark your attendance.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Start Workout',
          onPress: () => startWorkout(),
        },
      ]
    );
  };

  const startWorkout = async () => {
    try {
      // Mark attendance for this workout
      await markAttendance(workoutId);
      Alert.alert('Success', 'Workout started! Good luck!');
      // In a real app, you'd navigate to a workout session screen
    } catch (error) {
      console.error('Attendance marking error:', error);
      Alert.alert('Error', 'Failed to start workout. Please try again.');
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!workout) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Workout not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{workout.name}</Text>
        <Text style={styles.description}>{workout.description}</Text>
        <View style={styles.metaContainer}>
          <Text style={styles.metaText}>⏱️ {workout.duration} minutes</Text>
          <Text style={styles.metaText}>💪 {workout.difficulty}</Text>
          <Text style={styles.metaText}>📋 {workout.exercises?.length || 0} exercises</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Instructions</Text>
        <Text style={styles.instructions}>{workout.instructions}</Text>

        <Text style={styles.sectionTitle}>Exercises</Text>
        {workout.exercises?.map((exercise, index) => (
          <View key={exercise.id || index} style={styles.exerciseCard}>
            <View style={styles.exerciseHeader}>
              <Text style={styles.exerciseNumber}>{index + 1}</Text>
              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <Text style={styles.exerciseDescription}>{exercise.description}</Text>
              </View>
            </View>
            <View style={styles.exerciseDetails}>
              <Text style={styles.detailText}>Sets: {exercise.sets}</Text>
              <Text style={styles.detailText}>Reps: {exercise.reps}</Text>
              <Text style={styles.detailText}>Rest: {exercise.rest_time}s</Text>
            </View>
            {exercise.muscle_groups && (
              <View style={styles.muscleGroups}>
                {exercise.muscle_groups.map((muscle, idx) => (
                  <Text key={idx} style={styles.muscleTag}>{muscle}</Text>
                ))}
              </View>
            )}
          </View>
        ))}

        <View style={styles.actionContainer}>
          <TouchableOpacity style={styles.startButton} onPress={handleStartWorkout}>
            <Text style={styles.startButtonText}>🏋️‍♂️ Start Workout</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>← Back to Workouts</Text>
          </TouchableOpacity>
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
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#ddd',
    textAlign: 'center',
    marginBottom: 16,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  metaText: {
    fontSize: 14,
    color: '#bbb',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginTop: 24,
    marginBottom: 16,
  },
  instructions: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  exerciseCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  exerciseNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1a1a2e',
    color: 'white',
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 12,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 4,
  },
  exerciseDescription: {
    fontSize: 14,
    color: '#666',
  },
  exerciseDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailText: {
    fontSize: 14,
    color: '#888',
    fontWeight: '500',
  },
  muscleGroups: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  muscleTag: {
    fontSize: 12,
    color: '#1a1a2e',
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  actionContainer: {
    marginTop: 32,
    gap: 12,
  },
  startButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  startButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1a1a2e',
  },
  backButtonText: {
    color: '#1a1a2e',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 18,
    color: '#dc3545',
    textAlign: 'center',
    marginTop: 100,
  },
});
