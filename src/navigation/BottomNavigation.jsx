import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ProfileScreen from '../screens/ProfileScreen';
import SearchScreen from "../screens/SearchScreen"
import SupriseMeScreen from '../screens/SurpriseMeScreen';
import MoodScreen from '../screens/MoodScreen';

const Tab = createBottomTabNavigator();



export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home-outline';
          } else if (route.name === 'Profile') {
            iconName = 'account-circle';
          } else if (route.name === 'Search') {
            iconName = 'magnify';
          }else if(route.name === 'Suprise Me'){
            iconName = 'dice-5';
          }else if(route.name === 'Mood Picks'){
            iconName = 'emoticon-happy';
          }
          return <MaterialCommunityIcons name={iconName} size={size} color={color}/>;
        },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'black',
          borderTopColor: 'white',
          borderWidth: 1,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          height: 60,
          position: 'absolute',
          paddingVertical: 5,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Suprise Me" component={SupriseMeScreen} />
      <Tab.Screen name='Mood Picks' component={MoodScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
