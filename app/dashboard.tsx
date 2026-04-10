import { Text, View, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import React from "react";
import { useLocalSearchParams, useRouter, useFocusEffect } from "expo-router";
import { getWorkouts, computeStats } from "../store";

export default function Dashboard() {
  const { user } = useLocalSearchParams<{ user: string }>();
  const router = useRouter();
  const [stats, setStats] = React.useState<{ label: string; value: string }[]>([]);
  const [loading, setLoading] = React.useState(true);

  useFocusEffect(React.useCallback(() => {
    let active = true;
    setLoading(true);
    getWorkouts(user).then(workouts => {
      if (active) {
        setStats(computeStats(workouts));
        setLoading(false);
      }
    }).catch(console.error);
    return () => { active = false; };
  }, [user]));

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4DA6FF" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.greeting}>Hey, {user} 👋</Text>
      <Text style={styles.subtitle}>Here's your year so far</Text>

      <View style={styles.grid}>
        {stats.map((stat) => (
          <TouchableOpacity
            key={stat.label}
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => router.push({ pathname: '/stat-detail', params: { user, stat: stat.label } })}
          >
            <Text style={styles.cardValue}>{stat.value}</Text>
            <Text style={styles.cardLabel}>{stat.label}</Text>
            <Text style={styles.cardChevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => router.push({ pathname: '/LogWorkout', params: { user } })}
      >
        <Text style={styles.buttonText}>Log a Workout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#111111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scroll: {
    flex: 1,
    backgroundColor: '#111111',
  },
  container: {
    paddingTop: 32,
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F0F0F0',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#888888',
    marginBottom: 32,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  card: {
    width: '47%',
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2E2E2E',
    padding: 20,
  },
  cardValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#4DA6FF',
    marginBottom: 6,
  },
  cardLabel: {
    fontSize: 13,
    color: '#888888',
    letterSpacing: 0.3,
  },
  cardChevron: {
    position: 'absolute',
    top: 14,
    right: 14,
    fontSize: 18,
    color: '#444444',
  },
  button: {
    backgroundColor: '#2A6DB5',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 36,
  },
  buttonText: {
    color: '#F0F0F0',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
