import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';


import Home from './screens/Home';
import Detail from './screens/Detail';
import Profile from './screens/Profile';
import About from './screens/About';
import Members from './screens/Member';


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack khusus untuk Home → Detail
function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTintColor: '#000',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="ProfileMain"
        component={Profile}
        options={{ title: 'Profile' }}
      />
      <Stack.Screen
        name="About"
        component={About}
        options={{ title: 'Tentang Aplikasi' }}
      />
      <Stack.Screen
        name="Members"
        component={Members}
        options={{ title: 'Anggota Kelompok' }}
      />
    </Stack.Navigator>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTintColor: '#000',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="HomeMain"
        component={Home}
        options={{ title: 'Home' }}
      />
      <Stack.Screen
        name="Detail"
        component={Detail}
        options={{ title: 'Detail' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home-sharp' : 'home-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person-sharp' : 'person-outline';
            }


           return <Ionicons name={iconName} size={26} color={color} />;


          },

          tabBarActiveTintColor: '#2196F3',   // ✅ BENAR
          tabBarInactiveTintColor: 'white',
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#1e3047ff',
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen name="Profile" component={ProfileStack} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}