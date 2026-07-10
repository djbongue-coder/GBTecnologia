import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider } from './src/hooks/useAuth';
import { LoginScreen } from './src/screens/Login';
import { DashboardScreen } from './src/screens/Dashboard';
import { SchoolsScreen } from './src/screens/Schools';
import { UsersScreen } from './src/screens/Users';
import { LicensingScreen } from './src/screens/Licensing';
import { MainTabNavigator } from './src/navigation/MainTabNavigator';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutos
      retry: 1,
    },
  },
});

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <NavigationContainer>
              <StatusBar style="light" />
              <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{
                  headerShown: false,
                  contentStyle: { backgroundColor: '#ffffff' },
                }}
              >
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Main" component={MainTabNavigator} />
                <Stack.Screen name="Dashboard" component={DashboardScreen} />
                <Stack.Screen name="Schools" component={SchoolsScreen} />
                <Stack.Screen name="Users" component={UsersScreen} />
                <Stack.Screen name="Licensing" component={LicensingScreen} />
              </Stack.Navigator>
            </NavigationContainer>
          </AuthProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
