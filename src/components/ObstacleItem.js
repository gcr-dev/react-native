import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const ObstacleItem = ({ obstacle, onDelete }) => {
  const handleDelete = () => {
    Alert.alert(
      'Confirmer la suppression',
      'Voulez-vous vraiment supprimer cet obstacle ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', onPress: () => onDelete(obstacle.id), style: 'destructive' },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.type}>{obstacle.type}</Text>
        <Text style={styles.description}>{obstacle.description}</Text>
        {obstacle.actions && (
          <Text style={styles.actions}>Actions: {obstacle.actions}</Text>
        )}
        {(obstacle.latitude && obstacle.longitude) && (
          <Text style={styles.coords}>
            GPS: {obstacle.latitude.toFixed(4)}, {obstacle.longitude.toFixed(4)}
          </Text>
        )}
      </View>
      <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
        <Text style={styles.deleteText}>X</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  content: {
    flex: 1,
  },
  type: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: '#34495e',
    marginBottom: 5,
  },
  actions: {
    fontSize: 12,
    color: '#7f8c8d',
    fontStyle: 'italic',
    marginBottom: 3,
  },
  coords: {
    fontSize: 11,
    color: '#95a5a6',
  },
  deleteButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#e74c3c',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  deleteText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default ObstacleItem;