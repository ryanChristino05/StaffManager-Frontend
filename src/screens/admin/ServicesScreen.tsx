// src/screens/admin/ServicesScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, TextInput, Modal, Portal, ActivityIndicator } from 'react-native-paper';
import { Service } from '../../types/service.types';
import { getAllServices, createService, updateService, deleteService } from '../../api/service.api';
import Icon from 'react-native-vector-icons/FontAwesome5';

const ServicesScreen = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [form, setForm] = useState({ nom: '', description: '' });
  const [saving, setSaving] = useState(false);

  const loadServices = async () => {
    try {
      setLoading(true);
      const data = await getAllServices();
      setServices(data);
    } catch {
      Alert.alert('Erreur', 'Impossible de charger les services');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadServices(); }, []);

  const openAdd = () => {
    setEditingService(null);
    setForm({ nom: '', description: '' });
    setModalVisible(true);
  };

  const openEdit = (service: Service) => {
    setEditingService(service);
    setForm({ nom: service.nom, description: service.description });
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!form.nom || !form.description) {
      Alert.alert('Erreur', 'Tous les champs sont obligatoires');
      return;
    }
    try {
      setSaving(true);
      if (editingService) await updateService(editingService.id, form);
      else await createService(form);
      setModalVisible(false);
      loadServices();
    } catch {
      Alert.alert('Erreur', 'Sauvegarde impossible');
    } finally { setSaving(false); }
  };

  const handleDelete = (id: number) => {
    Alert.alert('Confirmation', 'Supprimer ce service ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          await deleteService(id);
          loadServices();
        }
      }
    ]);
  };

  if (loading) return <ActivityIndicator animating size="large" style={{ flex:1, justifyContent:'center', marginTop:50 }} />;

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Gestion des Services</Title>
      <Paragraph style={styles.subtitle}>Ajoutez, modifiez ou supprimez les services disponibles dans votre organisation.</Paragraph>

      <Button mode="contained" style={styles.addButton} onPress={openAdd}>
        <Icon name="plus" size={16} color="#fff" /> Ajouter un service
      </Button>

      <FlatList
        data={services}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.row}>
                <Icon name="cogs" size={16} color="#2563eb" />
                <Title style={styles.cardTitle}>{item.nom}</Title>
              </View>
              <Paragraph>{item.description}</Paragraph>
            </Card.Content>
            <Card.Actions style={styles.actions}>
              <Button mode="contained" onPress={() => openEdit(item)}>Modifier</Button>
              <Button mode="contained" buttonColor="#ef4444" textColor="#fff" onPress={() => handleDelete(item.id)}>Supprimer</Button>
            </Card.Actions>
          </Card>
        )}
      />

      <Portal>
        <Modal visible={modalVisible} onDismiss={() => setModalVisible(false)} contentContainerStyle={styles.modal}>
          <TextInput
            label="Nom du service"
            value={form.nom}
            onChangeText={t => setForm({...form, nom:t})}
            style={styles.input}
          />
          <TextInput
            label="Description"
            value={form.description}
            onChangeText={t => setForm({...form, description:t})}
            style={styles.input}
          />
          <Button mode="contained" onPress={handleSave} disabled={saving} style={{marginBottom:8}}>
            {editingService ? 'Mettre à jour' : 'Créer'}
          </Button>
          <Button onPress={() => setModalVisible(false)} textColor="red">Annuler</Button>
        </Modal>
      </Portal>

      {/* Footer décoratif */}
      <Card style={styles.footerCard}>
        <Card.Content style={styles.footerContent}>
          <Paragraph style={styles.footerText}>Staff Manager • Gestion des services</Paragraph>
          <Paragraph style={styles.footerSubText}>Organisez vos services de façon claire et efficace</Paragraph>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex:1, padding:16, backgroundColor:'#f5f5f5' },
  title: { fontSize:24, marginBottom:4 },
  subtitle: { color:'#6b7280', marginBottom:12 },
  addButton: { marginBottom:12, flexDirection:'row', justifyContent:'center' },
  card: { marginBottom:12, borderRadius:14 },
  row: { flexDirection:'row', alignItems:'center', marginBottom:4 },
  cardTitle: { marginLeft:8, fontSize:16 },
  actions: { justifyContent:'space-between' },
  modal: { backgroundColor:'white', padding:20, margin:20, borderRadius:10 },
  input: { marginBottom:12 },
  footerCard: {
    marginTop:24,
    marginBottom:12,
    borderRadius:20,
    backgroundColor:'#f8fafc',
    elevation:0
  },
  footerContent: { alignItems:'center', paddingVertical:20 },
  footerText: { fontSize:14, color:'#475569', fontWeight:'500' },
  footerSubText: { fontSize:12, color:'#94a3b8', marginTop:4 },
});

export default ServicesScreen;
