// src/screens/admin/EmployeeDetailScreen.tsx
import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView } from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Portal,
  Modal,
  TextInput,
  IconButton,
} from 'react-native-paper';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { Employee } from '../../types/employee.types';
import {
  updateEmployee,
  deleteEmployee,
  resetPasswordByAdminApi,
} from '../../api/employee.api';

type RouteParams = {
  EmployeeDetail: {
    employee: Employee;
  };
};

const EmployeeDetailScreen = () => {
  const route = useRoute<RouteProp<RouteParams, 'EmployeeDetail'>>();
  const navigation = useNavigation<any>();
  const [employee, setEmployee] = useState<Employee>(route.params.employee);
  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState<Partial<Employee>>({ ...employee });
  const [saving, setSaving] = useState(false);

  const handleUpdate = async () => {
    if (!form.nom || !form.prenom || !form.poste) {
      return Alert.alert('Erreur', 'Nom, prénom et poste sont obligatoires.');
    }
    try {
      setSaving(true);
      await updateEmployee(employee.id, form);
      Alert.alert('Succès', 'Employé mis à jour');
      setEmployee({ ...employee, ...form });
      setModalVisible(false);
    } catch {
      Alert.alert('Erreur', 'Mise à jour impossible');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert('Confirmation', 'Supprimer cet employé ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          await deleteEmployee(employee.id);
          navigation.goBack();
        },
      },
    ]);
  };

  const handleResetPassword = async () => {
    try {
      const temp = await resetPasswordByAdminApi(employee.id);
      Alert.alert('Mot de passe réinitialisé', temp);
    } catch {
      Alert.alert('Erreur', 'Impossible de réinitialiser');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.name}>{employee.nom} {employee.prenom}</Title>
          <Paragraph style={styles.info}>Poste : {employee.poste}</Paragraph>
          <Paragraph style={styles.info}>Email : {employee.email}</Paragraph>
          <Paragraph style={styles.info}>Téléphone : {employee.telephone}</Paragraph>
          <Paragraph style={styles.info}>Rôle : {employee.role}</Paragraph>
          <Paragraph style={styles.info}>Service : {employee.serviceNom}</Paragraph>
        </Card.Content>

        <Card.Actions style={styles.actions}>
          <Button
            icon="pencil"
            mode="contained"
            onPress={() => setModalVisible(true)}
            style={styles.button}
          >
            Modifier
          </Button>

          <Button
            icon="lock-reset"
            mode="outlined"
            onPress={handleResetPassword}
            style={styles.button}
          >
            Reset Password
          </Button>

          <Button
            icon="delete"
            mode="outlined"
            textColor="#ef4444"
            onPress={handleDelete}
            style={styles.button}
          >
            Supprimer
          </Button>
        </Card.Actions>
      </Card>

      {/* MODAL DE MODIFICATION */}
      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={styles.modal}
        >
          <ScrollView>
            <Title style={{ marginBottom: 12 }}>Modifier l'employé</Title>

            <TextInput
              label="Nom"
              value={form.nom}
              onChangeText={t => setForm({ ...form, nom: t })}
              style={styles.input}
              left={<TextInput.Icon icon="account" />}
            />
            <TextInput
              label="Prénom"
              value={form.prenom}
              onChangeText={t => setForm({ ...form, prenom: t })}
              style={styles.input}
              left={<TextInput.Icon icon="account" />}
            />
            <TextInput
              label="Poste"
              value={form.poste}
              onChangeText={t => setForm({ ...form, poste: t })}
              style={styles.input}
              left={<TextInput.Icon icon="briefcase" />}
            />
            <TextInput
              label="Email"
              value={form.email}
              onChangeText={t => setForm({ ...form, email: t })}
              style={styles.input}
              left={<TextInput.Icon icon="email" />}
              keyboardType="email-address"
            />
            <TextInput
              label="Téléphone"
              value={form.telephone}
              onChangeText={t => setForm({ ...form, telephone: t })}
              style={styles.input}
              left={<TextInput.Icon icon="phone" />}
              keyboardType="phone-pad"
            />

            <Button
              mode="contained"
              onPress={handleUpdate}
              loading={saving}
              style={{ marginTop: 16 }}
            >
              Enregistrer
            </Button>

            <Button
              mode="text"
              textColor="#ef4444"
              onPress={() => setModalVisible(false)}
              style={{ marginTop: 8 }}
            >
              Annuler
            </Button>
          </ScrollView>
        </Modal>
      </Portal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { marginBottom: 20, borderRadius: 14 },
  name: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  info: { fontSize: 14, marginBottom: 4, color: '#374151' },
  actions: { justifyContent: 'space-between', flexWrap: 'wrap', padding: 8 },
  button: { marginVertical: 4, flex: 1, marginRight: 8 },
  modal: { backgroundColor: 'white', padding: 20, margin: 16, borderRadius: 14 },
  input: { marginBottom: 12 },
});

export default EmployeeDetailScreen;
