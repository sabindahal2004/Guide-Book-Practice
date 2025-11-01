import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2E86AB',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="(drawer)" 
          options={{ 
            headerShown: false 
          }} 
        />
        <Stack.Screen 
          name="chapter/[id]" 
          options={{ 
            title: 'अध्याय विवरण',
            headerBackTitle: 'फर्कनुहोस',
          }} 
        />
      </Stack>
    </GestureHandlerRootView>
  );
}