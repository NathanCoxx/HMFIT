import { Text, View, TouchableOpacity } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { StyleSheet } from "react-native";

const MAIN_USERS = [
  { name: "Nathan", initials: "N" },
  { name: "Mike",   initials: "M" },
];

export default function UserSelect() {
  const router = useRouter();
  const navigate = (name: string) =>
    router.push({ pathname: '/dashboard', params: { user: name } });

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>HMIG.FIT</Text>
      <Text style={styles.subtitle}>Who's training today?</Text>

      <View style={styles.cardsRow}>
        {MAIN_USERS.map((user) => (
          <TouchableOpacity
            key={user.name}
            style={styles.card}
            activeOpacity={0.75}
            onPress={() => navigate(user.name)}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{user.initials}</Text>
            </View>
            <Text style={styles.userName}>{user.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.sampleButton} activeOpacity={0.6} onPress={() => navigate('Sample')}>
        <Text style={styles.sampleText}>View sample data</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111111',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  appName: {
    fontSize: 38,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#888888',
    marginBottom: 56,
    letterSpacing: 0.5,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 20,
  },
  card: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2E2E2E',
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 16,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#2A6DB5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 30,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F0F0F0',
    letterSpacing: 0.5,
  },
  sampleButton: {
    position: 'absolute',
    bottom: 48,
  },
  sampleText: {
    fontSize: 13,
    color: '#555555',
    letterSpacing: 0.3,
  },
});
