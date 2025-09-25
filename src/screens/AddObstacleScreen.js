import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  Modal,
  FlatList,
} from 'react-native';
import { StorageService } from '../services/storage';
import { GeolocationService } from '../services/geolocation';

const obstacleTypes = [
  'Feu tricolore',
  'Route barrée',
  'Voie ferrée',
  'Pont bas',
  'Rond-point étroit',
  'Travaux',
  'Ligne électrique',
  'Autre',
];

const AddObstacleScreen = ({ navigation }) => {
  const [type, setType] = useState(obstacleTypes[0]);
  const [description, setDescription] = useState('');
  const [actions, setActions] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [loading, setLoading] = useState(false);
  const [showTypePicker, setShowTypePicker] = useState(false);

  const handleGetLocation = async () => {
    setLoading(true);
    try {
      const hasPermission = await GeolocationService.requestPermission();
      if (hasPermission) {
        const position = await GeolocationService.getCurrentPosition();
        setLatitude(position.latitude.toString());
        setLongitude(position.longitude.toString());
        Alert.alert('Succès', 'Position GPS récupérée');
      } else {
        Alert.alert('Erreur', 'Permission GPS refusée');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de récupérer la position');
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (!description.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer une description');
      return;
    }

    const obstacle = {
      type,
      description: description.trim(),
      actions: actions.trim(),
      latitude: latitude ? parseFloat(latitude) : null,
      longitude: longitude ? parseFloat(longitude) : null,
    };

    const success = await StorageService.saveObstacle(obstacle);
    if (success) {
      Alert.alert('Succès', 'Obstacle enregistré', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } else {
      Alert.alert('Erreur', "Impossible d'enregistrer l'obstacle");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Ajouter un obstacle</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Type d'obstacle</Text>
          <TouchableOpacity
            style={styles.pickerContainer}
            onPress={() => setShowTypePicker(true)}>
            <Text style={styles.pickerText}>{type}</Text>
            <Text style={styles.pickerArrow}>▼</Text>
          </TouchableOpacity>

          <Modal
            visible={showTypePicker}
            transparent={true}
            animationType="slide">
            <TouchableOpacity
              style={styles.modalOverlay}
              activeOpacity={1}
              onPress={() => setShowTypePicker(false)}>
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Choisir le type d'obstacle</Text>
                  <TouchableOpacity onPress={() => setShowTypePicker(false)}>
                    <Text style={styles.modalClose}>✕</Text>
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={obstacleTypes}
                  keyExtractor={(item) => item}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.modalItem}
                      onPress={() => {
                        setType(item);
                        setShowTypePicker(false);
                      }}>
                      <Text style={[
                        styles.modalItemText,
                        type === item && styles.modalItemSelected
                      ]}>{item}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            </TouchableOpacity>
          </Modal>

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            placeholder="Décrivez l'obstacle en détail..."
            value={description}
            onChangeText={setDescription}
          />

          <Text style={styles.label}>Actions requises</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={3}
            placeholder="Ex: Appeler la mairie, démonter les rétroviseurs..."
            value={actions}
            onChangeText={setActions}
          />

          <Text style={styles.label}>Coordonnées GPS</Text>
          <View style={styles.gpsContainer}>
            <TextInput
              style={styles.gpsInput}
              placeholder="Latitude"
              value={latitude}
              onChangeText={setLatitude}
              keyboardType="numeric"
            />
            <TextInput
              style={styles.gpsInput}
              placeholder="Longitude"
              value={longitude}
              onChangeText={setLongitude}
              keyboardType="numeric"
            />
          </View>

          <TouchableOpacity
            style={styles.gpsButton}
            onPress={handleGetLocation}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.gpsButtonText}>
                Utiliser position actuelle
              </Text>
            )}
          </TouchableOpacity>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={() => navigation.goBack()}>
              <Text style={styles.buttonText}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.saveButton]}
              onPress={handleSave}>
              <Text style={styles.buttonText}>Enregistrer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#3498db',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
    marginTop: 15,
  },
  pickerContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bdc3c7',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    height: 50,
  },
  pickerText: {
    fontSize: 15,
    color: '#2c3e50',
  },
  pickerArrow: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '50%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  modalClose: {
    fontSize: 24,
    color: '#7f8c8d',
  },
  modalItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  modalItemText: {
    fontSize: 16,
    color: '#2c3e50',
  },
  modalItemSelected: {
    color: '#3498db',
    fontWeight: 'bold',
  },
  textArea: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#bdc3c7',
    fontSize: 15,
    textAlignVertical: 'top',
  },
  gpsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gpsInput: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#bdc3c7',
    marginHorizontal: 5,
    fontSize: 15,
  },
  gpsButton: {
    backgroundColor: '#27ae60',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  gpsButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#95a5a6',
  },
  saveButton: {
    backgroundColor: '#e74c3c',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AddObstacleScreen;