import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { AppNavigatorProps } from '../AppNavigatorProps';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Splash: React.FC<AppNavigatorProps<'Splash'>> = ({ navigation }) => {
  useEffect(() => {
    setTimeout(() => {
      checkLogin();
    }, 3000);
  }, []);

  const checkLogin = async () => {
    const id = await AsyncStorage.getItem('USERID');
    if (id !== null) {
      navigation.navigate('HomeScreen');
    } else {
      navigation.navigate('Login');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>splash</Text>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({});
