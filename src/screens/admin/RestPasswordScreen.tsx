// src/screens/admin/ResetPasswordScreen.tsx
import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView } from 'react-native';
import { Card, Text, TextInput, Button } from 'react-native-paper';
import { resetPasswordByAdminApi } from '../../api/auth.api'; // à créer

interface Props {
  userId: number; // id de l'employé à réinitialiser
}

const ResetPasswordScreen = ({ userId }: Props) => {
  const [loading, setLoading] = useState(false);
  const [newTempPassword, setNewTempPassword] = useState<string | null>(null);

  const handleReset = async () => {
    setLoading(true);
    try {
      const tempPassword = await resetPasswordByAdminApi(userId);
      setNewTempPassword(tempPassword);
      Alert.alert('Succès', `Mot de passe réinitialisé: ${tempPassword}`);
    } catch (err: any) {
      Alert.alert('Erreur', err?.response?.data ?? 'Impossible de réinitialiser le mot de passe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge" style={styles.title}>
            Réinitialisation du mot de passe
          </Text>
          <Text>Cette action génère un mot de passe temporaire pour l'utilisateur.</Text>

          {newTempPassword && (
            <Text style={styles.tempPassword}>Mot de passe temporaire: {newTempPassword}</Text>
          )}

          <Button
            mode="contained"
            onPress={handleReset}
            loading={loading}
            disabled={loading}
            style={styles.button}
          >
            Réinitialiser le mot de passe
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

export default ResetPasswordScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    justifyContent: 'center',
    backgroundColor: '#F3F4F6'
  },
  card: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 12,
    elevation: 3
  },
  title: {
    marginBottom: 12,
    color: '#1E3A8A',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  button: {
    marginTop: 16
  },
  tempPassword: {
    marginTop: 12,
    fontWeight: 'bold',
    color: '#2563EB',
    textAlign: 'center'
  }
});
