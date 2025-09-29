import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { registerRootComponent } from "expo";

import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import ProductDetailScreen from "./screens/ProductDetailScreen";
import InfoScreen from "./screens/InfoScreen";

const Stack = createNativeStackNavigator();

function App() {
  return (
    <>
      <StatusBar style="light" backgroundColor="#9b59b6" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerStyle: {
              backgroundColor: "#9b59b6",
            },
            headerTintColor: "#fff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
          }}
        >
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: "Produtos" }}
          />
          <Stack.Screen
            name="ProductDetail"
            component={ProductDetailScreen}
            options={{ title: "Detalhes" }}
          />
          <Stack.Screen
            name="Info"
            component={InfoScreen}
            options={{ title: "Informações" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

registerRootComponent(App);
