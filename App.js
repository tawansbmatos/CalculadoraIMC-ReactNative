
import { View, StyleSheet } from 'react-native';
import HomeScreen from './src/screens/Home/HomeScreens';
import { StatusBar } from 'expo-status-bar';
import {Colors} from './Colors'

export default function App() {
  return (
    <View>
      <StatusBar style= "light" backgroundColor = "#2db566"/>
      <HomeScreen />
    </View>

  );
}

