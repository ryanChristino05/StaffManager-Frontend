// src/navigation/EmployeeAdminStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EmployeesScreen from '../screens/admin/EmployeesScreen';
import EmployeeDetailScreen from '../screens/admin/EmployeeDetailScreen';
import { Employee } from '../types/employee.types';

export type EmployeeAdminStackParamList = {
  EmployeesList: undefined;
  EmployeeDetail: { employee: Employee };
};

const Stack = createNativeStackNavigator<EmployeeAdminStackParamList>();

const EmployeeAdminStack = () => {
  return (
    <Stack.Navigator initialRouteName="EmployeesList">
      <Stack.Screen
        name="EmployeesList"
        component={EmployeesScreen}
        options={{ title: 'Liste des employés' }}
      />
      <Stack.Screen
        name="EmployeeDetail"
        component={EmployeeDetailScreen}
        options={{ title: 'Détail employé' }}
      />
    </Stack.Navigator>
  );
};

export default EmployeeAdminStack;
