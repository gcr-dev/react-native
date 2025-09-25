import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Pressable,
} from 'react-native';
import { StorageService } from '../services/storage';
import ObstacleItem from '../components/ObstacleItem';
import ContactsList from '../components/ContactsList';

const MainScreen = ({ navigation }) => {
  const [obstacles, setObstacles] = useState([]);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    loadObstacles();
    const unsubscribe = navigation.addListener('focus', () => {
      loadObstacles();
    });
    return unsubscribe;
  }, [navigation]);

  const loadObstacles = async () => {
    const data = await StorageService.getObstacles();
    setObstacles(data);
  };

  const handleDelete = async (id) => {
    await StorageService.deleteObstacle(id);
    loadObstacles();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.menuIcon}
            onPress={() => setShowMenu(true)}>
            <Text style={styles.menuIconText}>☰</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Transport Exceptionnel</Text>
          <Text style={styles.subtitle}>Gestion des obstacles</Text>
        </View>

        <Modal
          visible={showMenu}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowMenu(false)}>
          <Pressable
            style={styles.modalOverlay}
            onPress={() => setShowMenu(false)}>
            <View style={styles.menuContainer}>
              <Text style={styles.menuTitle}>Menu</Text>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setShowMenu(false);
                  navigation.navigate('Stats');
                }}>
                <View style={styles.menuItemContent}>
                  <Text style={styles.menuItemText}>Statistiques</Text>
                  <Text style={styles.menuItemDescription}>Vue d'ensemble des obstacles</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setShowMenu(false);
                  navigation.navigate('Info');
                }}>
                <View style={styles.menuItemContent}>
                  <Text style={styles.menuItemText}>Informations</Text>
                  <Text style={styles.menuItemDescription}>Guide d'utilisation</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setShowMenu(false);
                  navigation.navigate('AddObstacle');
                }}>
                <Text style={styles.menuItemIcon}>➕</Text>
                <View style={styles.menuItemContent}>
                  <Text style={styles.menuItemText}>Ajouter un obstacle</Text>
                  <Text style={styles.menuItemDescription}>Enregistrer un nouvel obstacle</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.menuItem, styles.menuItemClose]}
                onPress={() => setShowMenu(false)}>
                <Text style={styles.menuItemText}>Fermer</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Modal>

        {obstacles.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucun obstacle enregistré</Text>
            <Text style={styles.emptySubtext}>
              Appuyez sur + pour ajouter un obstacle
            </Text>
          </View>
        ) : (
          <View style={styles.obstaclesList}>
            {obstacles.map((obstacle) => (
              <ObstacleItem
                key={obstacle.id}
                obstacle={obstacle}
                onDelete={handleDelete}
              />
            ))}
          </View>
        )}

        <ContactsList />
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddObstacle')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
  header: {
    backgroundColor: '#3498db',
    padding: 20,
    alignItems: 'center',
    position: 'relative',
  },
  menuIcon: {
    position: 'absolute',
    top: 20,
    right: 20,
    padding: 5,
  },
  menuIconText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    marginTop: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '85%',
    maxWidth: 350,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#f8f9fa',
    marginBottom: 10,
  },
  menuItemIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  menuItemDescription: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 2,
  },
  menuItemClose: {
    backgroundColor: '#e74c3c',
    justifyContent: 'center',
    marginTop: 10,
  },
  menuItemClose: {
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    marginTop: 5,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#7f8c8d',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#95a5a6',
    marginTop: 10,
  },
  obstaclesList: {
    paddingVertical: 10,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e74c3c',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  fabText: {
    fontSize: 30,
    color: 'white',
    fontWeight: '600',
  },
});

export default MainScreen;