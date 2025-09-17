import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { splashStyles as styles } from '../styles/styles';

export default function SplashScreen({ navigation }) {
  const [text, setText] = useState('M'); 
  const fullText = 'MOVIES';
  const token = AsyncStorage.getItem('jwt_token');

  useEffect(() => {
    
    const timeout = setTimeout(() => {
      let i = 2; 

      const interval = setInterval(() => {
        setText(fullText.slice(0, i)); 
        i++;

        if (i > fullText.length) {
          clearInterval(interval);
          setTimeout(() => {
            if(!token) {
              return navigation.replace('Login');
            }else{
              return navigation.replace('Main');
            }
          }, 1000); 
        }
      }, 250); 
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>{text}</Text>
    </View>
  );
}

