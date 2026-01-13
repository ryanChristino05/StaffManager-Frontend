import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import {
  Card,
  Text,
  Button,
  ActivityIndicator,
  Chip,
  Divider,
} from 'react-native-paper';
import { createPresence, checkOutPresence, getMyPresenceToday } from '../../api/presences.api';

// Fonction utilitaire pour formater les dates
const formatDateTime = (dateStr: string | null | undefined) => {
  if (!dateStr) return 'N/A';
  const date = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  return date.toLocaleString('fr-FR', options); // Ex: 09/01/2026 08:30
};

const PointageScreen = () => {
  const [loading, setLoading] = useState(false);
  const [todayPresence, setTodayPresence] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    fetchTodayPresence();
  }, []);

  const fetchTodayPresence = async () => {
    try {
      setRefreshing(true);
      const presence = await getMyPresenceToday();
      setTodayPresence(presence);
    } catch (error) {
      console.error('Erreur:', error);
      Alert.alert('Erreur', 'Impossible de récupérer les données');
    } finally {
      setRefreshing(false);
      setInitialLoading(false);
    }
  };

  const handleCheckIn = async () => {
    try {
      setLoading(true);
      const response = await createPresence();
      setTodayPresence(response);
      Alert.alert('Succès', 'Check-in effectué avec succès');
    } catch (error: any) {
      Alert.alert('Erreur', error.message || 'Erreur du check-in');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    try {
      setLoading(true);
      if (todayPresence?.id) {
        const response = await checkOutPresence(todayPresence.id);
        setTodayPresence(response);
        Alert.alert('Succès', 'Check-out effectué avec succès');
      }
    } catch (error: any) {
      Alert.alert('Erreur', error.message || 'Erreur du check-out');
    } finally {
      setLoading(false);
    }
  };

  const hasCheckedIn = !!todayPresence?.heureArrivee;
  const hasCheckedOut = !!todayPresence?.heureDepart;

  if (initialLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator animating={true} size="large" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Carte date du jour */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall" style={styles.title}>
            Pointage d'Aujourd'hui
          </Text>
          <Text variant="bodySmall" style={styles.date}>
            {formatDateTime(new Date().toISOString())} {/* date actuelle */}
          </Text>
        </Card.Content>
      </Card>

      {/* Carte check-in / check-out */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.statusContainer}>
            <View style={styles.statusItem}>
              <Chip
                selected={hasCheckedIn}
                style={hasCheckedIn ? styles.chipActive : styles.chipInactive}
              >
                {hasCheckedIn ? '✓ Check-in' : 'Check-in'}
              </Chip>
              {hasCheckedIn && (
                <Text variant="bodySmall" style={styles.time}>
                  {formatDateTime(todayPresence?.heureArrivee)}
                </Text>
              )}
            </View>

            <View style={styles.statusItem}>
              <Chip
                selected={hasCheckedOut}
                style={hasCheckedOut ? styles.chipActive : styles.chipInactive}
              >
                {hasCheckedOut ? '✓ Check-out' : 'Check-out'}
              </Chip>
              {hasCheckedOut && (
                <Text variant="bodySmall" style={styles.time}>
                  {formatDateTime(todayPresence?.heureDepart)}
                </Text>
              )}
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Boutons check-in / check-out / rafraîchir */}
      <Card style={styles.card}>
        <Card.Content>
          <Button
            mode="contained"
            onPress={handleCheckIn}
            disabled={hasCheckedIn || loading}
            loading={loading}
            style={styles.button}
          >
            Check-in
          </Button>

          <Button
            mode="contained"
            onPress={handleCheckOut}
            disabled={!hasCheckedIn || hasCheckedOut || loading}
            loading={loading}
            style={styles.button}
          >
            Check-out
          </Button>

          <Button
            mode="outlined"
            onPress={fetchTodayPresence}
            loading={refreshing}
            style={styles.button}
          >
            Rafraîchir
          </Button>
        </Card.Content>
      </Card>

      {/* Carte détails de la présence */}
      {todayPresence && (
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.detailsTitle}>
              Détails
            </Text>
            <Divider style={styles.divider} />
            <Text variant="bodySmall" style={styles.detail}>
              Date: {formatDateTime(todayPresence?.date)}
            </Text>
            <Text variant="bodySmall" style={styles.detail}>
              Statut:{' '}
              {hasCheckedOut
                ? 'Complète'
                : hasCheckedIn
                ? 'En cours'
                : 'Pas commencée'}
            </Text>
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
  date: {
    color: '#666',
    marginTop: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  statusItem: {
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: '#10b981',
    marginBottom: 8,
  },
  chipInactive: {
    backgroundColor: '#e5e7eb',
    marginBottom: 8,
  },
  time: {
    fontSize: 12,
    color: '#2563eb',
    fontWeight: 'bold',
  },
  button: {
    marginTop: 12,
  },
  detailsTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  divider: {
    marginBottom: 12,
  },
  detail: {
    marginTop: 8,
  },
});

export default PointageScreen;
