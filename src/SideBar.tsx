import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const SideBar = ({ navigation }) => {
  return (
    <View style={{ borderWidth: 2, flex: 1, paddingTop: 30, paddingLeft: 20 }}>
      <Text
        onPress={() => {
          navigation.closeDrawer(), navigation.navigate('Notification');
        }}
      >
        SideBar
      </Text>
    </View>
  );
};

export default SideBar;

const styles = StyleSheet.create({});
