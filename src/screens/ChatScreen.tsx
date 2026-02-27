import { StyleSheet, Text, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { AppNavigatorProps } from '../AppNavigatorProps';
import { GiftedChat, IMessage } from 'react-native-gifted-chat';
import {
  KeyboardAvoidingView,
  KeyboardGestureArea,
  KeyboardAvoidingViewProps,
} from 'react-native-keyboard-controller';
import fireStore from '@react-native-firebase/firestore';
import { QuerySnapshot } from '@react-native-firebase/app/dist/module/internal/web/firebaseFirestore';

const ChatScreen: React.FC<AppNavigatorProps<'ChatScreen'>> = ({
  navigation,
  route,
}) => {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [text, setText] = useState('');

  useEffect(() => {
    const unsubscribe = fireStore()
      .collection('chats')
      .doc(route.params.id + route.params.data.userId)
      .collection('messages')
      .orderBy('createdAt', 'desc')
      .onSnapshot(querySnapshot => {
        const allMessages: IMessage[] = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            _id: doc.id,
            text: data.text ?? '',
            createdAt: data.createdAt?.toDate(),
            user: {
              _id: data.sendBy,
            },
          };
        });

        setMessages(allMessages);
      });

    return unsubscribe;
  }, []);

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: 'Hello developer',
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'John Doe',
          avatar: 'https://placeimg.com/140/140/any',
        },
      },
    ]);
  }, []);

  const onSend = useCallback((messages: IMessage[]) => {
    const msg = messages[0];
    const myMsg = {
      ...msg,
      sendBy: route.params.id,
      sendTo: route.params.data.userId,
      createdAt:
        msg.createdAt instanceof Date ? msg.createdAt : new Date(msg.createdAt),
    };
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, [myMsg]),
    );
    fireStore()
      .collection('chats')
      .doc('' + route.params.id + route.params.data.userId)
      .collection('messages')
      .add(myMsg);

    fireStore()
      .collection('chats')
      .doc('' + route.params.data.userId + route.params.id)
      .collection('messages')
      .add(myMsg);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <GiftedChat
        messages={messages}
        onSend={msgs => onSend(msgs)}
        user={{ _id: route.params.id ?? 0 }}
        keyboardAvoidingViewProps={{ keyboardVerticalOffset: 0 }}
      />
    </View>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({});
