import React, { useContext } from 'react';
import { View, Text, Button } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import AdminNavigator from './AdminNavigator';
import EmployeeNavigator from './EmployeeNavigator';
//import EmployeeNavigator from './EmployeeNavigator';

const MainNavigator = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
        <Text>Erreur : utilisateur non connecté</Text>
      </View>
    );
  }

  return user.role === 'AdminRH'
    ? <AdminNavigator />
    : <EmployeeNavigator />;
};

export default MainNavigator;

