import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import fireStore, {
  FirebaseFirestoreTypes,
} from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RouteList } from '../AppNavigatorProps';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
let id: string | null;

type ChatUser = {
  userId: string;
  name: string;
  email: string;
  mobile: string;
};

const Users = () => {
  const navigation1 = useNavigation<NativeStackNavigationProp<RouteList>>();

  // const [users, setUsers] = useState([]);
  const [users, setUsers] = useState<ChatUser[]>([]);

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    id = await AsyncStorage.getItem('USERID');
    const email = await AsyncStorage.getItem('EMAIL');
    fireStore()
      .collection('users')
      .where('email', '!=', email)
      .get()
      .then(res => {
        const tempData: ChatUser[] = res.docs.map(doc => {
          const data = doc.data();
          return {
            userId: data.userId,
            name: data.name,
            email: data.email,
            mobile: data.mobile,
          };
        });

        setUsers(tempData);
      });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.text}>Firebase Chat App</Text>
      </View>
      <FlatList
        data={users}
        renderItem={({ item, index }) => {
          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() => {
                console.log('itemmmmmmmmmmmmmmm', item);
                navigation1.navigate('ChatScreen', {
                  data: item,
                  id: id!,
                });
              }}
            >
              <Image
                source={require('../images/user.png')}
                style={styles.user}
              />
              <Text style={{ fontSize: 16, color: 'black' }}>{item.name}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default Users;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    height: 60,
    width: '100%',
    backgroundColor: 'white',
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    color: 'purple',
    fontWeight: 600,
  },
  card: {
    borderWidth: 1,
    width: Dimensions.get('window').width - 50,
    alignItems: 'center',
    alignSelf: 'center',
    height: 60,
    marginTop: 60,
    flexDirection: 'row',
    borderRadius: 10,
    paddingLeft: 16,
    gap: 8,
  },
  user: {
    width: 40,
    height: 40,
  },
});

/*
{
 userId: 'dd2b57ee-72b8-487a-bf32-e7e064a96cab',
 mobile: '0987654321', 
 email: 'rutuja@karande',
 name: 'rutuja',
 password: '556677'
}
*/
