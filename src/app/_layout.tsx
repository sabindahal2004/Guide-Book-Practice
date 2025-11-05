import {Stack} from 'expo-router';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import CustomHeader from '../components/CustomHeader';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2E86AB',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
        }}>
        <Stack.Screen
          name="(drawer)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="chapter/[id]"
          options={{
            // headerBackTitle: 'फर्कनुहोस',
            header: () => <CustomHeader title="अध्याय " />,
            animation: 'slide_from_right',
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
