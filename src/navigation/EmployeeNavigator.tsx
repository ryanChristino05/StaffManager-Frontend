import React, { useContext } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { HeaderBackButton } from '@react-navigation/elements';
import DashboardEmployeeScreen from '../screens/employee/DashboardEmployeeScreen';
import PointageScreen from '../screens/employee/PointageScreen';
import PresenceHistoryScreen from '../screens/employee/PresenceHistoryScreen';
import ChangePasswordScreen from '../screens/employee/ChangePasswordScreen';
import { AuthContext } from '../context/AuthContext';

const Drawer = createDrawerNavigator();

const EmployeeNavigator = () => {
  const { logout } = useContext(AuthContext);
  const navigation = useNavigation<any>();

  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#2563eb' },
        headerTintColor: '#fff',
        drawerActiveTintColor: '#2563eb',
        headerRight: () => (
          <HeaderBackButton
            tintColor="#fff"
            onPress={() => {
              logout();
            }}
          />
        ),
      }}
    >
      <Drawer.Screen
        name="Dashboard"
        component={DashboardEmployeeScreen}
        options={{ title: 'Accueil' }}
      />
      <Drawer.Screen
        name="Pointage"
        component={PointageScreen}
        options={{ title: 'Check-in / Check-out' }}
      />
      <Drawer.Screen
        name="Historique"
        component={PresenceHistoryScreen}
        options={{ title: 'Historique des Présences' }}
      />
      <Drawer.Screen
        name="ChangePassword"
        component={ChangePasswordScreen}
        options={{ title: 'Changer le Mot de Passe' }}
      />
    </Drawer.Navigator>
  );
};

export default EmployeeNavigator;
