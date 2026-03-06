import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AddWorkoutModal from './AddWorkoutModal';

export default function WorkoutsScreen() {
  const [isModalVisible, setModalVisible] = useState(false);
  const [workouts, setWorkouts] = useState([]);
  // Adicione ao estado:
  const [editingWorkout, setEditingWorkout] = useState(null);

  useEffect(() => {
    const loadWorkouts = async () => {
      try {
        const stored = await AsyncStorage.getItem('workouts');
        if (stored) setWorkouts(JSON.parse(stored));
      } catch (e) {
        // Trate erro de leitura
      }
    };
    loadWorkouts();
  }, []);

  const handleOpenModal = () => {
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setEditingWorkout(null);
  };

  // Modifique handleSaveWorkout para lidar com atualização:
  const handleSaveWorkout = async (workout) => {
    let updated;
    if (editingWorkout) {
      updated = workouts.map((w) => (w.id === editingWorkout.id ? { ...workout, id: editingWorkout.id } : w));
    } else {
      updated = [...workouts, workout];
    }
    setWorkouts(updated);
    try {
      await AsyncStorage.setItem('workouts', JSON.stringify(updated));
    } catch (e) {
      // Trate erro de escrita
    }
    setEditingWorkout(null);
  };

  // Nova função para iniciar edição:
  const handleEditWorkout = (workout) => {
    setEditingWorkout(workout);
    setModalVisible(true);
  };

  // No renderItem do FlatList, adicione botão Editar:
  const renderWorkoutItem = ({ item }) => (
    <View style={styles.workoutItem}>
      <Text style={styles.workoutText}>{item.name}</Text>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => handleEditWorkout(item)}
        >
          <Text style={styles.editButtonText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveWorkout(item.id)}
        >
          <Text style={styles.removeButtonText}>Remover</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Função para remover treino
  const handleRemoveWorkout = async (id) => {
    const updated = workouts.filter(w => w.id !== id);
    setWorkouts(updated);
    try {
      await AsyncStorage.setItem('workouts', JSON.stringify(updated));
    } catch (e) {
      // Trate erro de escrita
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seus Treinos</Text>
      <Text style={styles.subtitle}>Aqui você verá todos os seus treinos cadastrados.</Text>
      
      {/* Botão para abrir o modal de adicionar treino */}
      <Button title="Adicionar Treino" onPress={handleOpenModal} />

      {/* Lista de treinos */}
      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderWorkoutItem}
        contentContainerStyle={styles.listContainer}
      />

      {/* Modal para adicionar ou editar treino */}
      <AddWorkoutModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        onSave={handleSaveWorkout}
        initialData={editingWorkout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F4F8',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  listContainer: {
    width: '100%',
  },
  workoutItem: {
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  workoutText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  editButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 5,
    marginRight: 8,
  },
  editButtonText: {
    color: '#444',
    fontWeight: 'bold',
  },
  removeButton: {
    backgroundColor: '#ff5e5e',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 5,
  },
  removeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});