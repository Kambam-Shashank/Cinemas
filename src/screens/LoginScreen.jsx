import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
  GoogleAuthProvider,
  getAuth,
  signInWithCredential,
} from '@react-native-firebase/auth';
import { useDispatch } from 'react-redux';
import { loginStyles as styles } from '../styles/styles';

import {
  loadUserMovies,
  persistUserMovies,
  setUserMovies,
} from '../redux/MovieSlice';

export default function LoginScreen({ navigation }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const dispatch = useDispatch();

  // Normal Sign In
  const onSiginButtonPress = async () => {
    const apiUrl = 'https://apis.ccbp.in/login';
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: name, password: password }),
    };

    try {
      const response = await fetch(apiUrl, options);
      const data = await response.json();

      if (response.ok) {
        await AsyncStorage.setItem('jwt_token', data.jwt_token);
        const userId = name;
        await loadUserMovies(userId, dispatch, setUserMovies);
        persistUserMovies(userId, { watchlist: [], liked: [] });

        navigation.replace('Main');
      } else {
        setErrorMessage(data.error_msg);
      }
    } catch (err) {
      console.error('Login error:', err);
      setErrorMessage('Something went wrong. Try again.');
    }
  };

  // 👉 Google Sign In
  async function onGoogleButtonPress() {
    try {
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      const signInResult = await GoogleSignin.signIn();

      let idToken = signInResult.data?.idToken || signInResult.idToken;
      if (!idToken) {
        throw new Error('No ID token found');
      }
      const googleCredential = GoogleAuthProvider.credential(idToken);
      const userCred = await signInWithCredential(getAuth(), googleCredential);
      const userId = userCred.user.uid || userCred.user.email;
      await loadUserMovies(userId, dispatch, setUserMovies);
      persistUserMovies(userId, { watchlist: [], liked: [] });
      await AsyncStorage.setItem('google_user_id', userId);

      navigation.replace('Main');
    } catch (error) {
      console.error('Google Signin Error:', error);
      setErrorMessage('Google Sign-in failed. Try again.');
    }
  }

  return (
    <View style={styles.loginContainer}>
      <Image style={styles.logoImage} source={require('../assets/Logo.png')} />

      <Text style={styles.loginText}>Login</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.nameText}>USERNAME</Text>
        <TextInput
          style={styles.inputText}
          placeholder="Enter Your Name"
          placeholderTextColor={'grey'}
          onChangeText={setName}
        />
        <Text style={styles.nameText}>PASSWORD</Text>
        <TextInput
          style={styles.inputText}
          placeholder="Enter Your Password"
          placeholderTextColor={'grey'}
          secureTextEntry
          onChangeText={setPassword}
        />

        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}
      </View>

      <TouchableOpacity
        style={styles.siginButton2}
        onPress={onSiginButtonPress}
      >
        <Text style={styles.siginText2}>Sign in</Text>
      </TouchableOpacity>

      <Text style={styles.siginText}>Or Sign in</Text>

      <TouchableOpacity
        style={styles.siginButton}
        onPress={onGoogleButtonPress}
      >
        <Text style={styles.siginText2}>Sign in with Google</Text>
      </TouchableOpacity>
    </View>
  );
}

