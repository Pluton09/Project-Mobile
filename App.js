import React, { createContext, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import NewsScreen from './NewsScreen';
import DetailScreen from './DetailScreen';
import ProfileScreen from './ProfileScreen';

export const ArticleContext = createContext(null);

const Tab = createBottomTabNavigator();

export default function App() {
  const [lastArticle, setLastArticle] = useState(null);

  return (
    <ArticleContext.Provider value={{ lastArticle, setLastArticle }}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let icon;
              if (route.name === 'Home') icon = focused ? 'home' : 'home-outline';
              if (route.name === 'Detail') icon = focused ? 'newspaper' : 'newspaper-outline';
              if (route.name === 'Profile') icon = focused ? 'person' : 'person-outline';
              return <Icon name={icon} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#2979FF',
            tabBarInactiveTintColor: 'gray',
          })}
        >
          <Tab.Screen name="Home" component={NewsScreen} />
          <Tab.Screen name="Detail" component={DetailScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </ArticleContext.Provider>
  );
}
