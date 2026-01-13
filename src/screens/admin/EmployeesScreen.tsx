// src/screens/admin/EmployeesScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { Card, Title, Paragraph, ActivityIndicator } from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';

import { Employee } from '../../types/employee.types';
import { getEmployees } from '../../api/employee.api';

const EmployeesScreen = () => {
  const navigation = useNavigation<any>();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const data = await getEmployees();
      setEmployees(data);
    } catch {
      Alert.alert('Erreur', 'Impossible de charger les employés');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  if (loading) {
    return <ActivityIndicator style={{ marginTop: 50 }} />;
  }

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Employés</Title>
      <Paragraph style={styles.subtitle}>
        Liste des employés enregistrés
      </Paragraph>

      <FlatList
        data={employees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('EmployeeDetail', { employee: item })
            }
          >
            <Card style={styles.card}>
              <Card.Content>
                <View style={styles.row}>
                  <Icon name="user" size={16} color="#2563eb" />
                  <Title style={styles.name}>
                    {item.nom} {item.prenom}
                  </Title>
                </View>

                <Paragraph>{item.poste}</Paragraph>
                <Paragraph style={styles.service}>
                  Service : {item.serviceNom}
                </Paragraph>
              </Card.Content>
            </Card>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, marginBottom: 4 },
  subtitle: { color: '#6b7280', marginBottom: 16 },
  card: { marginBottom: 12, borderRadius: 14 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { marginLeft: 8, fontSize: 16 },
  service: { color: '#6b7280' },
});

export default EmployeesScreen;
