import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, ActivityIndicator, Divider } from 'react-native-paper';
import { getAllPresences, deletePresence } from '../../api/presences.api';
import { Presence } from '../../types/presence.types';
import Icon from 'react-native-vector-icons/FontAwesome5';

const PresencesScreen = () => {
  const [presences, setPresences] = useState<Presence[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const loadPresences = async () => {
    try {
      setLoading(true);
      const data = await getAllPresences();
      setPresences(data);
    } catch (error) {
      console.error(error);
      Alert.alert('Erreur', 'Impossible de charger les présences');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPresences();
  }, []);

  const handleDelete = (id: number) => {
    Alert.alert('Confirmation', 'Voulez-vous supprimer cette présence ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          try {
            await deletePresence(id);
            Alert.alert('Succès', 'Présence supprimée');
            loadPresences();
          } catch (error) {
            console.error(error);
            Alert.alert('Erreur', 'Impossible de supprimer la présence');
          }
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // Filtrer les présences du jour
  const todayString = new Date().toDateString();
  const presencesToday = presences.filter(p => new Date(p.date).toDateString() === todayString);
  const presencesToDisplay = showAll ? presences : presencesToday;

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Présences des employés</Title>
      <Paragraph style={styles.subtitle}>
        Visualisez les présences enregistrées dans votre organisation.
      </Paragraph>

      {/* Bouton Voir Tout / Aujourd'hui */}
      {presences.length > presencesToday.length && (
        <Button
          mode="outlined"
          onPress={() => setShowAll(!showAll)}
          style={{ marginBottom: 16 }}
        >
          {showAll ? 'Voir Aujourd\'hui' : 'Voir Tout'}
        </Button>
      )}

      {presencesToDisplay.length === 0 ? (
        <Paragraph style={styles.emptyText}>
          Aucune présence {showAll ? '' : 'aujourd\'hui'} enregistrée.
        </Paragraph>
      ) : (
        <FlatList
  data={presencesToDisplay}
  keyExtractor={(item) => item.id.toString()}
  showsVerticalScrollIndicator={false}
  renderItem={({ item }) => {
    const isToday = new Date(item.date).toDateString() === todayString;
    return (
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.row}>
            <Icon name="user-check" size={16} color="#10b981" />
            <Title style={styles.cardTitle}>{item.nom} {item.prenom}</Title>
            {isToday && (
              <Paragraph style={styles.todayBadge}>Aujourd’hui</Paragraph>
            )}
          </View>
          <Paragraph style={styles.info}>{item.poste}</Paragraph>
          <Divider style={{ marginVertical: 6 }} />
          <Paragraph>Date : {new Date(item.date).toLocaleDateString('fr-FR')}</Paragraph>
          <Paragraph>Arrivée : {item.heureArrivee ? new Date(item.heureArrivee).toLocaleTimeString() : '-'}</Paragraph>
          <Paragraph>Départ : {item.heureDepart ? new Date(item.heureDepart).toLocaleTimeString() : '-'}</Paragraph>
        </Card.Content>
        <Card.Actions style={styles.actions}>
          <Button mode="contained" textColor="#ef4444" onPress={() => handleDelete(item.id)}>
            Supprimer
          </Button>
        </Card.Actions>
      </Card>
    );
  }}
/>

      )}

      {/* Footer */}
      <Card style={styles.footerCard}>
        <Card.Content style={styles.footerContent}>
          <Paragraph style={styles.footerText}>Staff Manager • Suivi des présences</Paragraph>
          <Paragraph style={styles.footerSubText}>Centralisez et visualisez les présences facilement</Paragraph>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  title: { fontSize: 24, marginBottom: 4 },
  subtitle: { color: '#6b7280', marginBottom: 16 },

  emptyText: { color: '#6b7280', textAlign: 'center', marginTop: 50 },

  card: { marginBottom: 12, borderRadius: 14 },
  cardTitle: { marginLeft: 8, fontSize: 16 },
  row: { flexDirection: 'row', alignItems: 'center' },
  info: { color: '#374151', marginTop: 2 },
  actions: { justifyContent: 'flex-end' },

  footerCard: {
    marginTop: 24,
    marginBottom: 12,
    borderRadius: 20,
    backgroundColor: '#f8fafc',
    elevation: 0,
  },
  footerContent: { alignItems: 'center', paddingVertical: 20 },
  footerText: { fontSize: 14, color: '#475569', fontWeight: '500' },
  footerSubText: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  todayBadge: {
  marginLeft: 8,
  backgroundColor: '#2563eb',
  color: '#fff',
  paddingHorizontal: 8,
  paddingVertical: 2,
  borderRadius: 12,
  fontSize: 12,
  fontWeight: 'bold',
  overflow: 'hidden',
},

});

export default PresencesScreen;
