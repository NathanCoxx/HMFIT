import { Text, View, TextInput, TouchableOpacity, Modal, ScrollView } from "react-native";
import React, { useState } from "react";
import { styles } from "../styles/auth.styles";
import { useLocalSearchParams, useRouter } from 'expo-router';
import { addWorkout, Workout } from '../store';

const WORKOUT_OPTIONS = [
  { label: "Tonal",     value: "tonal"     },
  { label: "Run",       value: "run"       },
  { label: "Hike",      value: "hike"      },
  { label: "Bench",     value: "bench"     },
  { label: "Freestyle", value: "freestyle" },
];

function todayLabel(): string {
  const d = new Date();
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function LogWorkout() {
  const { user } = useLocalSearchParams<{ user: string }>();
  const router = useRouter();

  const [workoutType, setWorkoutType] = useState<Workout['type']>('tonal');
  const [pickerVisible, setPickerVisible] = useState(false);
  const [duration, setDuration]   = useState('');
  const [distance, setDistance]   = useState('');
  const [weight, setWeight]       = useState('');
  const [reps, setReps]           = useState('');
  const [program, setProgram]     = useState('');
  const [trail, setTrail]         = useState('');
  const [name, setName]           = useState('');

  const selectedLabel = WORKOUT_OPTIONS.find(o => o.value === workoutType)?.label ?? '';

  const handleSubmit = async () => {
    await addWorkout(user, {
      date: todayLabel(),
      type: workoutType,
      duration,
      ...(workoutType === 'run'       && { distance }),
      ...(workoutType === 'hike'      && { trail, distance }),
      ...(workoutType === 'bench'     && { weight, reps }),
      ...(workoutType === 'tonal'     && { program }),
      ...(workoutType === 'freestyle' && { name }),
    });
    router.back();
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Log Workout</Text>

      {/* Workout type picker */}
      <Text style={styles.fieldLabel}>Type</Text>
      <TouchableOpacity style={styles.pickerField} onPress={() => setPickerVisible(true)}>
        <Text style={styles.pickerFieldText}>{selectedLabel}</Text>
        <Text style={styles.pickerChevron}>›</Text>
      </TouchableOpacity>

      <Modal visible={pickerVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalDone}>
              <Text style={styles.modalTitle}>Workout Type</Text>
              <TouchableOpacity onPress={() => setPickerVisible(false)}>
                <Text style={styles.modalDoneText}>Done</Text>
              </TouchableOpacity>
            </View>
            {WORKOUT_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[styles.optionRow, workoutType === option.value && styles.optionRowSelected]}
                onPress={() => { setWorkoutType(option.value as Workout['type']); setPickerVisible(false); }}
              >
                <Text style={[styles.optionText, workoutType === option.value && styles.optionTextSelected]}>
                  {option.label}
                </Text>
                {workoutType === option.value && <Text style={styles.optionCheck}>✓</Text>}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      {/* Duration — all types */}
      <Text style={styles.fieldLabel}>Duration</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 45 min"
        placeholderTextColor="#888888"
        value={duration}
        onChangeText={setDuration}
      />

      {/* Run fields */}
      {workoutType === 'run' && (
        <>
          <Text style={styles.fieldLabel}>Distance (miles)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 3.1"
            placeholderTextColor="#888888"
            value={distance}
            onChangeText={setDistance}
            keyboardType="decimal-pad"
          />
        </>
      )}

      {/* Bench fields */}
      {workoutType === 'bench' && (
        <>
          <Text style={styles.fieldLabel}>Top Weight (lbs)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 225"
            placeholderTextColor="#888888"
            value={weight}
            onChangeText={setWeight}
            keyboardType="number-pad"
          />
          <Text style={styles.fieldLabel}>Reps at Top Weight</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 3"
            placeholderTextColor="#888888"
            value={reps}
            onChangeText={setReps}
            keyboardType="number-pad"
          />
        </>
      )}

      {/* Tonal fields */}
      {workoutType === 'tonal' && (
        <>
          <Text style={styles.fieldLabel}>Program</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Upper Body"
            placeholderTextColor="#888888"
            value={program}
            onChangeText={setProgram}
          />
        </>
      )}

      {/* Hike fields */}
      {workoutType === 'hike' && (
        <>
          <Text style={styles.fieldLabel}>Trail Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Eagle Peak"
            placeholderTextColor="#888888"
            value={trail}
            onChangeText={setTrail}
          />
          <Text style={styles.fieldLabel}>Distance (miles)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 5.2"
            placeholderTextColor="#888888"
            value={distance}
            onChangeText={setDistance}
            keyboardType="decimal-pad"
          />
        </>
      )}

      {/* Freestyle fields */}
      {workoutType === 'freestyle' && (
        <>
          <Text style={styles.fieldLabel}>Description</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Core Circuit"
            placeholderTextColor="#888888"
            value={name}
            onChangeText={setName}
          />
        </>
      )}

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Save Workout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
