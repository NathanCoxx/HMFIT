import { Text, View, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import React from "react";
import { useLocalSearchParams } from "expo-router";
import { getWorkouts, computeSections } from "../store";

type Row = { col1: string; col2: string; col3?: string };
type Section = { title: string; headers: string[]; rows: Row[] };


function Table({ section }: { section: Section }) {
  const hasThird = section.headers.length === 3;
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
      <View style={styles.table}>
        <View style={[styles.row, styles.headerRow]}>
          {section.headers.map((h, i) => (
            <Text key={i} style={[styles.cell, styles.headerCell, i === 0 && styles.cellFirst]}>{h}</Text>
          ))}
        </View>
        {section.rows.map((row, i) => (
          <View key={i} style={[styles.row, i % 2 === 1 && styles.rowAlt]}>
            <Text style={[styles.cell, styles.cellFirst]}>{row.col1}</Text>
            <Text style={styles.cell}>{row.col2}</Text>
            {hasThird && <Text style={styles.cell}>{row.col3 ?? ""}</Text>}
          </View>
        ))}
      </View>
    </View>
  );
}

export default function StatDetail() {
  const { user, stat } = useLocalSearchParams<{ user: string; stat: string }>();
  const [sections, setSections] = React.useState<Section[]>([]);
  const [loading, setLoading]   = React.useState(true);

  React.useEffect(() => {
    getWorkouts(user).then(workouts => {
      setSections(computeSections(workouts, stat));
      setLoading(false);
    }).catch(console.error);
  }, [user, stat]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4DA6FF" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.title}>{stat}</Text>
      <Text style={styles.subtitle}>{user}'s breakdown</Text>
      {sections.map((section, i) => (
        <Table key={i} section={section} />
      ))}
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
    paddingTop: 28,
    paddingHorizontal: 20,
    paddingBottom: 48,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F0F0F0',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 28,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4DA6FF',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  table: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2E2E2E',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    backgroundColor: '#1E1E1E',
  },
  rowAlt: {
    backgroundColor: '#191919',
  },
  headerRow: {
    backgroundColor: '#252525',
    borderBottomWidth: 1,
    borderBottomColor: '#2E2E2E',
  },
  cell: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#D0D0D0',
  },
  cellFirst: {
    color: '#F0F0F0',
    fontWeight: '500',
  },
  headerCell: {
    fontSize: 12,
    color: '#888888',
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
