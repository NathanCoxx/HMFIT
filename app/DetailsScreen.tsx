import { View, Text } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';

type RouteParams = {
  params: {
    workoutType: string;
  };
};

export default function DetailsScreen() {
  const route = useRoute<RouteProp<RouteParams>>();
  const { workoutType } = route.params;

  return (
    <View>
      <Text>Details Screen</Text>
      <Text>otherParam: {JSON.stringify(workoutType)}</Text>
    </View>
  );
}