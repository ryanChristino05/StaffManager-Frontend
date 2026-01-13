// src/screens/admin/DashboardAdminScreen.tsx
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  ActivityIndicator,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { fetchDashboardStats } from '../../services/admin.service';

const DashboardAdminScreen = ({ navigation }: any) => {
  const [data, setData] = useState({
    totalEmployees: 0,
    totalServices: 0,
    presentToday: 0,
    absentToday: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats()
      .then(setData)
      .catch(console.log)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <ActivityIndicator
        animating
        size="large"
        style={{ flex: 1, marginTop: 50 }}
      />
    );
  }

  return (
    
    <ScrollView style={styles.container}>
      {/* TITRE */}
      <Title style={styles.title}>Dashboard Administrateur</Title>

      {/* PHRASE DE CONTEXTE */}
      <Paragraph style={styles.subtitle}>
        Aperçu général de la situation du personnel et des services aujourd’hui.
      </Paragraph>

      {/* STATISTIQUES */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Card style={styles.statCard}>
          <Card.Content style={styles.statContent}>
            <Icon name="users" size={22} color="#10b981" />
            <Paragraph style={styles.statLabel}>Employés</Paragraph>
            <Title style={styles.statValue}>{data.totalEmployees}</Title>
          </Card.Content>
        </Card>

        <Card style={styles.statCard}>
          <Card.Content style={styles.statContent}>
            <Icon name="building" size={22} color="#2563eb" />
            <Paragraph style={styles.statLabel}>Services</Paragraph>
            <Title style={styles.statValue}>{data.totalServices}</Title>
          </Card.Content>
        </Card>

        <Card style={styles.statCard}>
          <Card.Content style={styles.statContent}>
            <Icon name="check-circle" size={22} color="#22c55e" />
            <Paragraph style={styles.statLabel}>Présents</Paragraph>
            <Title style={styles.statValue}>{data.presentToday}</Title>
          </Card.Content>
        </Card>

        <Card style={styles.statCard}>
          <Card.Content style={styles.statContent}>
            <Icon name="times-circle" size={22} color="#ef4444" />
            <Paragraph style={styles.statLabel}>Absents</Paragraph>
            <Title style={styles.statValue}>{data.absentToday}</Title>
          </Card.Content>
        </Card>
      </ScrollView>

      {/* ACTIONS */}
      <Card style={styles.actionsCard}>
        <Card.Content>
          <Paragraph style={styles.actionsTitle}>
            Actions rapides
          </Paragraph>

          <Button
            mode="contained"
            icon="account-group"
            style={styles.actionButton}
            onPress={() => navigation.navigate('Employés')}
          >
            Gérer les employés
          </Button>

          <Button
            mode="contained"
            icon="briefcase"
            style={styles.actionButton}
            onPress={() => navigation.navigate('Services')}
          >
            Gérer les services
          </Button>

          <Button
            mode="contained"
            icon="calendar-check"
            style={styles.actionButton}
            onPress={() => navigation.navigate('Présences')}
          >
            Voir les présences
          </Button>
        </Card.Content>
      </Card>
      
<Card style={styles.footerCard}>
  <Card.Content style={styles.footerContent}>
    <Paragraph style={styles.footerText}>
      Staff Manager • Gestion simplifiée du personnel
    </Paragraph>
    <Paragraph style={styles.footerSubText}>
      © 2026 — Tableau de bord administrateur
    </Paragraph>
  </Card.Content>
</Card>

    </ScrollView>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f1f5f9',
  },

  title: {
    fontSize: 22,
    fontWeight: '600',
  },

  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 16,
  },

  statCard: {
    width: 130,
    marginRight: 10,
    borderRadius: 12,
  },

  statContent: {
    alignItems: 'center',
  },

  statLabel: {
    fontSize: 13,
    marginTop: 6,
    color: '#475569',
  },

  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 4,
  },

  actionsCard: {
    marginTop: 24,
    borderRadius: 14,
  },

  actionsTitle: {
    fontSize: 15,
    marginBottom: 10,
    color: '#334155',
  },

  actionButton: {
    marginVertical: 6,
    borderRadius: 10,
  },

  footerCard: {
  marginTop: 32,
  marginBottom: 20,
  borderRadius: 20,
  backgroundColor: '#f8fafc',
  elevation: 0,
},

footerContent: {
  alignItems: 'center',
  paddingVertical: 24,
},

footerText: {
  fontSize: 14,
  fontWeight: '500',
  color: '#475569',
},

footerSubText: {
  fontSize: 12,
  color: '#94a3b8',
  marginTop: 4,
},

});

export default DashboardAdminScreen;
