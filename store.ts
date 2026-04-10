import { supabase } from './lib/supabase';

export type Workout = {
  id: string;
  user_name: string;
  date: string;
  type: 'tonal' | 'run' | 'hike' | 'bench' | 'freestyle';
  duration: string;
  distance?: string;
  weight?: string;
  reps?: string;
  program?: string;
  trail?: string;
  name?: string;
};

// ── CRUD ─────────────────────────────────────────────────────────────────────

export async function getWorkouts(user: string): Promise<Workout[]> {
  const { data, error } = await supabase
    .from('workouts')
    .select('*')
    .eq('user_name', user)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Workout[];
}

export async function addWorkout(
  user: string,
  workout: Omit<Workout, 'id' | 'user_name'>,
): Promise<void> {
  const { error } = await supabase
    .from('workouts')
    .insert({ ...workout, user_name: user });
  if (error) throw error;
}

// ── Computed stats (called with already-fetched workouts) ─────────────────────

function totalMinutes(workouts: Workout[]): number {
  return workouts.reduce((sum, w) => {
    const match = w.duration.match(/(\d+)\s*h.*?(\d+)?\s*m|(\d+)\s*min/);
    if (!match) return sum;
    if (match[1]) return sum + parseInt(match[1]) * 60 + parseInt(match[2] ?? '0');
    return sum + parseInt(match[3]);
  }, 0);
}

function totalMiles(workouts: Workout[]): number {
  return workouts
    .filter(w => w.type === 'run')
    .reduce((sum, w) => sum + parseFloat(w.distance ?? '0'), 0);
}

function benchMax(workouts: Workout[]): number {
  return workouts
    .filter(w => w.type === 'bench' && w.weight)
    .reduce((max, w) => Math.max(max, parseInt(w.weight!)), 0);
}

export function computeStats(workouts: Workout[]): { label: string; value: string }[] {
  const tonal = workouts.filter(w => w.type === 'tonal');
  const hikes = workouts.filter(w => w.type === 'hike');
  const max   = benchMax(workouts);
  const mins  = totalMinutes(workouts);

  return [
    { label: 'Workouts This Year', value: String(workouts.length) },
    { label: 'Total Time',         value: `${Math.round(mins / 60)} hrs` },
    { label: 'Miles Run',          value: `${totalMiles(workouts).toFixed(0)} mi` },
    { label: 'Bench Max',          value: max > 0 ? `${max} lbs` : '—' },
    { label: 'Tonal Workouts',     value: String(tonal.length) },
    { label: 'Hikes Completed',    value: String(hikes.length) },
  ];
}

// ── Detailed sections (called with already-fetched workouts) ──────────────────

type Row     = { col1: string; col2: string; col3?: string };
type Section = { title: string; headers: string[]; rows: Row[] };

function pace(distanceMi: string, duration: string): string {
  const miles = parseFloat(distanceMi);
  const match = duration.match(/(\d+)\s*h.*?(\d+)?\s*m|(\d+)\s*min/);
  if (!match || miles === 0) return '—';
  const mins = match[1]
    ? parseInt(match[1]) * 60 + parseInt(match[2] ?? '0')
    : parseInt(match[3]);
  const secPerMile = (mins * 60) / miles;
  const m = Math.floor(secPerMile / 60);
  const s = Math.round(secPerMile % 60).toString().padStart(2, '0');
  return `${m}:${s}/mi`;
}

export function computeSections(workouts: Workout[], stat: string): Section[] {
  switch (stat) {
    case 'Workouts This Year': {
      const counts: Record<string, number> = {};
      workouts.forEach(w => { counts[w.type] = (counts[w.type] ?? 0) + 1; });
      return [
        {
          title: 'All Workouts',
          headers: ['Date', 'Type', 'Duration'],
          rows: workouts.slice(0, 20).map(w => ({
            col1: w.date,
            col2: w.type.charAt(0).toUpperCase() + w.type.slice(1),
            col3: w.duration,
          })),
        },
        {
          title: 'By Type',
          headers: ['Type', 'Count', ''],
          rows: Object.entries(counts)
            .sort((a, b) => b[1] - a[1])
            .map(([type, count]) => ({
              col1: type.charAt(0).toUpperCase() + type.slice(1),
              col2: String(count),
            })),
        },
      ];
    }

    case 'Total Time': {
      const byType: Record<string, number> = {};
      workouts.forEach(w => {
        const match = w.duration.match(/(\d+)\s*h.*?(\d+)?\s*m|(\d+)\s*min/);
        if (!match) return;
        const mins = match[1]
          ? parseInt(match[1]) * 60 + parseInt(match[2] ?? '0')
          : parseInt(match[3]);
        byType[w.type] = (byType[w.type] ?? 0) + mins;
      });
      return [
        {
          title: 'Time by Type',
          headers: ['Type', 'Hours', ''],
          rows: Object.entries(byType)
            .sort((a, b) => b[1] - a[1])
            .map(([type, mins]) => ({
              col1: type.charAt(0).toUpperCase() + type.slice(1),
              col2: `${(mins / 60).toFixed(1)} hrs`,
            })),
        },
      ];
    }

    case 'Miles Run': {
      const runs = workouts.filter(w => w.type === 'run' && w.distance);
      const fastest: Record<string, Workout> = {};
      runs.forEach(w => {
        const d = parseFloat(w.distance!);
        const key = d <= 1.1 ? '1mi' : d <= 3.2 ? '5K' : d >= 6.0 ? '10K' : null;
        if (!key) return;
        if (!fastest[key]) fastest[key] = w;
      });
      const prRows: Row[] = (
        [fastest['1mi'] && { col1: '1 Mile', col2: fastest['1mi'].duration, col3: fastest['1mi'].date },
         fastest['5K']  && { col1: '5K',     col2: fastest['5K'].duration,  col3: fastest['5K'].date  },
         fastest['10K'] && { col1: '10K',    col2: fastest['10K'].duration, col3: fastest['10K'].date }]
      ).filter(Boolean) as Row[];
      return [
        { title: 'Personal Records', headers: ['Distance', 'Time', 'Date'], rows: prRows },
        {
          title: 'Recent Runs',
          headers: ['Date', 'Distance', 'Pace'],
          rows: runs.slice(0, 10).map(w => ({
            col1: w.date,
            col2: `${w.distance} mi`,
            col3: pace(w.distance!, w.duration),
          })),
        },
      ];
    }

    case 'Bench Max': {
      const benches = workouts.filter(w => w.type === 'bench' && w.weight);
      const byMax   = [...benches].sort((a, b) => parseInt(b.weight!) - parseInt(a.weight!));
      return [
        {
          title: 'Max History',
          headers: ['Date', 'Weight', 'Reps'],
          rows: byMax.slice(0, 8).map(w => ({
            col1: w.date, col2: `${w.weight} lbs`, col3: w.reps ?? '—',
          })),
        },
        {
          title: 'Recent Sessions',
          headers: ['Date', 'Weight', 'Reps'],
          rows: benches.slice(0, 8).map(w => ({
            col1: w.date, col2: `${w.weight} lbs`, col3: w.reps ?? '—',
          })),
        },
      ];
    }

    case 'Tonal Workouts':
      return [{
        title: 'Tonal Sessions',
        headers: ['Date', 'Program', 'Duration'],
        rows: workouts.filter(w => w.type === 'tonal').map(w => ({
          col1: w.date, col2: w.program ?? '—', col3: w.duration,
        })),
      }];

    case 'Hikes Completed':
      return [{
        title: 'Hike Log',
        headers: ['Date', 'Trail', 'Distance'],
        rows: workouts.filter(w => w.type === 'hike').map(w => ({
          col1: w.date, col2: w.trail ?? '—', col3: `${w.distance} mi`,
        })),
      }];

    default:
      return [];
  }
}
