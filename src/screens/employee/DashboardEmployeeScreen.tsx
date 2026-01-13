import React, { useContext, useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button, ActivityIndicator } from 'react-native-paper';
import { AuthContext } from '../../context/AuthContext';
import { getMyPresences, getMyPresenceToday } from '../../api/presences.api';
import { formatDateTime } from '../../utils/date';  
const DashboardEmployeeScreen = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState<any>(null);
  const [todayPresence, setTodayPresence] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (user) {
          // Récupérer les présences totales
          const allPresences = await getMyPresences();
          // Récupérer la présence d'aujourd'hui
          const today = await getMyPresenceToday();
          
          setStats({
            totalPresences: Array.isArray(allPresences) ? allPresences.length : 0,
            lastCheckIn: allPresences?.[0]?.heureArrivee || null,
          });
          setTodayPresence(today);
        }
      } catch (error) {
        console.error('Erreur lors du chargement des stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator animating={true} size="large" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall" style={styles.title}>
            Bienvenue, {user?.email}
          </Text>
          <Text variant="bodyMedium" style={styles.subtitle}>
            Rôle: {user?.role}
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.statsTitle}>
            Statistiques
          </Text>
          <View style={styles.statsContainer}>
            <Text variant="bodyMedium">
              Total des Présences: <Text style={styles.bold}>{stats?.totalPresences || 0}</Text>
            </Text>
            <Text variant="bodyMedium">
  Dernière Présence: <Text style={styles.bold}>{formatDateTime(stats?.lastCheckIn)}</Text>
</Text>
          </View>
        </Card.Content>
      </Card>

      {todayPresence && (
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.statsTitle}>
              Présence d'Aujourd'hui
            </Text>
            <View style={styles.statsContainer}>
              <Text variant="bodyMedium">
                  Check-in: <Text style={styles.bold}>{formatDateTime(todayPresence.heureArrivee)}</Text>
                </Text>
              <Text variant="bodyMedium">
                Check-out: <Text style={styles.bold}>{formatDateTime(todayPresence.heureDepart)}</Text>
              </Text>
            </View>
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    marginBottom: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    marginTop: 4,
    color: '#666',
  },
  statsTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  statsContainer: {
    marginTop: 8,
  },
  bold: {
    fontWeight: 'bold',
    color: '#2563eb',
  },
});

export default DashboardEmployeeScreen;
