// src/screens/auth/LoginScreen.tsx
import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Alert } from 'react-native';
import { TextInput, Button, ActivityIndicator } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';

const LoginScreen = () => {
  const { login, isLoading } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // <-- pour cacher/afficher

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Email et mot de passe obligatoires');
      return;
    }
    try {
      await login(email, password);
    } catch (error) {
      Alert.alert('Erreur', 'Email ou mot de passe incorrect');
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <View style={styles.container}>
        {/* Titre */}
        <Text style={styles.title}>StaffManager</Text>
        <Text style={styles.subtitle}>
          Connectez-vous pour gérer votre présence et vos tâches
        </Text>

        {/* Inputs */}
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
          disabled={isLoading}
        />
        <TextInput
          label="Mot de passe"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword} // <-- ici
          style={styles.input}
          disabled={isLoading}
          right={
            <TextInput.Icon
              icon={showPassword ? 'eye-off' : 'eye'}
              onPress={() => setShowPassword(!showPassword)}
            />
          }
        />

        {/* Bouton connexion */}
        <Button
          mode="contained"
          onPress={handleLogin}
          disabled={isLoading}
          contentStyle={{ paddingVertical: 8 }}
          style={styles.button}
        >
          {isLoading ? <ActivityIndicator color="#fff" /> : 'Se connecter'}
        </Button>

        {/* Footer décoratif */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Bienvenue sur StaffManager ! Suivez facilement vos présences et vos services.
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: '#2563eb',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    color: '#4b5563',
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  button: {
    borderRadius: 8,
    marginBottom: 16,
  },
  footer: {
    marginTop: 32,
    padding: 16,
    backgroundColor: '#e0f2fe',
    borderRadius: 8,
  },
  footerText: {
    textAlign: 'center',
    color: '#2563eb',
    fontSize: 14,
  },
});
