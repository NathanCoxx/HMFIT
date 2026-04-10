import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useRoute } from '@react-navigation/native';

type RootStackParamList = {
  WorkoutDetails: { workoutType: string };
};

type WorkoutDetailsRouteProp = RouteProp<RootStackParamList, 'WorkoutDetails'>;

type Props = {
  route: WorkoutDetailsRouteProp;
};
const WorkoutDetails = () => {
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Workout Details</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
});

export default WorkoutDetails;