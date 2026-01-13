import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';
import {
  Card,
  Text,
  ActivityIndicator,
  Chip,
  Divider,
} from 'react-native-paper';
import { getMyPresences } from '../../api/presences.api';
import { Presence } from '../../types/presence.types';

const PresenceHistoryScreen = () => {
  const [presences, setPresences] = useState<Presence[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchPresences();
  }, []);

  const fetchPresences = async () => {
    try {
      setLoading(true);
      const data = await getMyPresences();
      setPresences(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchPresences();
    setRefreshing(false);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderPresenceCard = ({ item, index }: { item: Presence; index: number }) => {
    const hasCheckOut = !!item.heureDepart;

    return (
      <Card style={styles.presenceCard} key={index}>
        <Card.Content>
          <View style={styles.cardHeader}>
            <Text variant="titleSmall" style={styles.date}>
              {formatDate(item.date)}
            </Text>
            <Chip
              style={hasCheckOut ? styles.chipCompleted : styles.chipPending}
            >
              {hasCheckOut ? 'Complète' : 'En cours'}
            </Chip>
          </View>

          <Divider style={styles.divider} />

          <View style={styles.timeContainer}>
            <View style={styles.timeItem}>
              <Text variant="labelSmall" style={styles.label}>
                Check-in
              </Text>
              <Text variant="bodySmall" style={styles.time}>
                {formatTime(item.heureArrivee || '')}
              </Text>
            </View>

            {hasCheckOut && (
              <>
                <View style={styles.separator}>
                  <Text>→</Text>
                </View>
                <View style={styles.timeItem}>
                  <Text variant="labelSmall" style={styles.label}>
                    Check-out
                  </Text>
                  <Text variant="bodySmall" style={styles.time}>
                    {formatTime(item.heureDepart || '')}
                  </Text>
                </View>
              </>
            )}
          </View>
        </Card.Content>
      </Card>
    );
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator animating={true} size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={presences}
        renderItem={renderPresenceCard}
        keyExtractor={(item, index) => `presence-${index}`}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text variant="bodyMedium" style={styles.emptyText}>
              Aucune présence enregistrée
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  presenceCard: {
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  date: {
    fontWeight: 'bold',
  },
  chipCompleted: {
    backgroundColor: '#10b981',
  },
  chipPending: {
    backgroundColor: '#f59e0b',
  },
  divider: {
    marginBottom: 12,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginVertical: 8,
  },
  timeItem: {
    alignItems: 'center',
  },
  label: {
    color: '#666',
    marginBottom: 4,
  },
  time: {
    fontWeight: 'bold',
    color: '#2563eb',
    fontSize: 14,
  },
  separator: {
    marginHorizontal: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    color: '#999',
  },
});

export default PresenceHistoryScreen;
