import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { AppNavigatorProps } from '../AppNavigatorProps';
import { useForm, Controller } from 'react-hook-form';
import firestore from '@react-native-firebase/firestore';
import Loader from '../components/Loader';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type signUpData = {
  email: string;
  password: string;
};

const Login: React.FC<AppNavigatorProps<'Login'>> = ({ navigation }) => {
  const methods = useForm<signUpData>({
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'all',
  });

  const { control, watch } = methods;
  const values = methods.watch();

  const [visible, setVisible] = useState(false);

  const loginUser = () => {
    setVisible(true);
    firestore()
      .collection('users')
      .where('email', '==', values.email)
      .get()
      .then(res => {
        setVisible(false);
        if (res.docs.length === 0) {
          Alert.alert('User not founddddddd');
          return;
        }

        const userData = JSON.stringify(res.docs[0].data());
        console.log(userData);
        goToNext(
          res.docs[0].data().name,
          res.docs[0].data().email,
          res.docs[0].data().userId,
        );
      })
      .catch(err => {
        setVisible(false);
        console.log(err);
        Alert.alert('User not found');
      });
  };

  const goToNext = async (name: string, email: string, userId: string) => {
    await AsyncStorage.setItem('NAME', name);
    await AsyncStorage.setItem('EMAIL', email);
    await AsyncStorage.setItem('USERID', userId);
    navigation.navigate('HomeScreen');
  };

  return (
    <View
      style={{ flex: 1, borderWidth: 2, backgroundColor: 'white', padding: 16 }}
    >
      <View
        style={{
          borderWidth: 0,
          marginTop: 66,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            color: 'purple',
            fontSize: 26,
            fontFamily: 'Bold',
            fontWeight: 800,
          }}
        >
          Login
        </Text>
      </View>
      <View style={{ marginTop: 36 }}>
        {/* Email */}
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="Email"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        {/* Password */}
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder="Password"
              style={styles.input}
              secureTextEntry
              value={value}
              onChangeText={onChange}
            />
          )}
        />
      </View>

      <TouchableOpacity
        onPress={() => {
          loginUser();
        }}
        style={{
          marginTop: 50,
          width: '90%',
          height: 50,
          borderRadius: 10,
          alignSelf: 'center',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'purple',
        }}
      >
        <Text
          style={{
            color: 'white',
            fontSize: 20,
          }}
        >
          Login
        </Text>
      </TouchableOpacity>

      <Pressable
        onPress={() => navigation.navigate('MainScreen')}
        style={{
          borderWidth: 0,
          marginTop: 26,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            fontSize: 16,
            color: 'black',
            fontWeight: 500,
            textDecorationLine: 'underline',
          }}
        >
          Or Signup
        </Text>
        <Loader visible={visible} />
      </Pressable>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  input: {
    marginTop: 16,
    width: '90%',
    height: 50,
    borderWidth: 1,
    borderRadius: 10,
    alignSelf: 'center',
    paddingLeft: 16,
  },
});
