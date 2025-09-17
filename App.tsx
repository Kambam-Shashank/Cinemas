/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from "react";
import { StatusBar, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { Provider } from "react-redux";

import StackNavigation from "./src/navigation/StackNavigation";
import store from "./src/redux/store"; 

import { GoogleSignin } from "@react-native-google-signin/google-signin";


GoogleSignin.configure({
  webClientId:
    "894485984244-qi47p5heqks0gbcgfvm9lh63h0ede94p.apps.googleusercontent.com",
});

function App() {
  return (
    <Provider store={store}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="black" />
        <NavigationContainer>
          <StackNavigation />
        </NavigationContainer>
      </SafeAreaView>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black", // Netflix-style dark theme
  },
});

export default App;
