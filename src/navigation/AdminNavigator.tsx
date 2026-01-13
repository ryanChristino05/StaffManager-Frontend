import React, { useContext } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { HeaderBackButton } from '@react-navigation/elements';
import DashboardAdminScreen from '../screens/admin/DashboardAdminScreen';
import ServicesScreen from '../screens/admin/ServicesScreen';
import PresencesScreen from '../screens/admin/PresencesScreen';
import { AuthContext } from '../context/AuthContext';
import EmployeeAdminStack from './EmployeeAdminStack';

const Drawer = createDrawerNavigator();

const AdminNavigator = () => {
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
      <Drawer.Screen name="Dashboard" component={DashboardAdminScreen} />
      <Drawer.Screen name="Employés" component={EmployeeAdminStack} />
      <Drawer.Screen name="Services" component={ServicesScreen} />
      <Drawer.Screen name="Présences" component={PresencesScreen} />
    </Drawer.Navigator>
  );
};

export default AdminNavigator;
