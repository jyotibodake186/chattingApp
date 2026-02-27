import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type ChatUser = {
  userId: string;
  mobile: string;
  email: string;
  name: string;
};

export type RouteList = {
  Splash: undefined;
  MainScreen: undefined;
  Login: undefined;
  HomeScreen: undefined;
  ChatScreen: {
    data: ChatUser;
    id: string | null;
  };
};

export type AppNavigatorProps<T extends keyof RouteList> =
  NativeStackScreenProps<RouteList, T>;
