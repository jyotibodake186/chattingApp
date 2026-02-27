import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { AppNavigatorProps } from '../AppNavigatorProps';
import { useForm, Controller } from 'react-hook-form';
import firestore from '@react-native-firebase/firestore';
import uuid from 'react-native-uuid';

export type signUpData = {
  name: string;
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
};

const MainScreen: React.FC<AppNavigatorProps<'MainScreen'>> = ({
  navigation,
}) => {
  const methods = useForm<signUpData>({
    defaultValues: {
      name: '',
      email: '',
      mobile: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'all',
  });

  const { control, watch } = methods;
  const values = methods.watch();

  const registerUser = () => {
    console.log(values.name);
    const userId = uuid.v4();
    firestore()
      .collection('users')
      .doc(userId)
      .set({
        name: values.name,
        email: values.email,
        mobile: values.mobile,
        password: values.password,
        userId: userId,
      })
      .then(res => {
        console.log('user created', res);
        navigation.goBack();
      })
      .catch(err => {
        console.log(err);
      });
  };

  const validate = () => {
    let isvalid = true;
    if (values.name == '') {
      isvalid = false;
    }
    if (values.email == '') {
      isvalid = false;
    }
    if (values.mobile == '') {
      isvalid = false;
    }
    if (values.password == '') {
      isvalid = false;
    }
    if (values.confirmPassword == '') {
      isvalid = false;
    }
    if (values.confirmPassword !== values.password) {
      isvalid = false;
    }
    return isvalid;
  };

  return (
    <View
      style={{ flex: 1, borderWidth: 2, backgroundColor: 'white', padding: 16 }}
    >
      <ScrollView>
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
            Sign Up
          </Text>
        </View>
        <View style={{ marginTop: 36 }}>
          {/* Name */}
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Full name"
                style={styles.input}
                value={value}
                onChangeText={onChange}
              />
            )}
          />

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

          {/* Mobile */}
          <Controller
            control={control}
            name="mobile"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Mobile number"
                style={styles.input}
                keyboardType="number-pad"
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

          {/* Confirm Password */}
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Confirm password"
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
            if (validate()) {
              registerUser();
            } else {
              Alert.alert('Please Enter correct data');
            }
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
            Signup
          </Text>
        </TouchableOpacity>

        <Pressable
          onPress={() => navigation.goBack()}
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
            Or Login
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
};

export default MainScreen;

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
