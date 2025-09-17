
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import BottomNavigation from './BottomNavigation';
import MovieDetailsScreen from '../screens/MovieDetailsScreen';
import ActorDetailsScreen from '../screens/ActorDetailsScreen';

const Stack = createNativeStackNavigator();

export default function StackNavigation() {
  return (
    <Stack.Navigator screenOptions={{headerShown:false}}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen}/>
        <Stack.Screen name="Main" component={BottomNavigation}/>
        <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} />
        <Stack.Screen name="ActorDetails" component={ActorDetailsScreen} />
    </Stack.Navigator>
  )
}