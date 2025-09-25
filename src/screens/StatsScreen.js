import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { StorageService } from '../services/storage';

const StatsScreen = ({ navigation }) => {
  const [stats, setStats] = useState({
    total: 0,
    byType: {},
    withGPS: 0,
    withActions: 0,
  });

  useEffect(() => {
    loadStats();
    const unsubscribe = navigation.addListener('focus', () => {
      loadStats();
    });
    return unsubscribe;
  }, [navigation]);

  const loadStats = async () => {
    const obstacles = await StorageService.getObstacles();

    const byType = {};
    let withGPS = 0;
    let withActions = 0;

    obstacles.forEach(obstacle => {
      // Compter par type
      if (byType[obstacle.type]) {
        byType[obstacle.type]++;
      } else {
        byType[obstacle.type] = 1;
      }

      // Compter ceux avec GPS
      if (obstacle.latitude && obstacle.longitude) {
        withGPS++;
      }

      // Compter ceux avec actions
      if (obstacle.actions && obstacle.actions.trim()) {
        withActions++;
      }
    });

    setStats({
      total: obstacles.length,
      byType,
      withGPS,
      withActions,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Statistiques</Text>
        <Text style={styles.subtitle}>Vue d'ensemble des obstacles</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.total}</Text>
          <Text style={styles.statLabel}>Obstacles enregistrés</Text>
        </View>

        <View style={styles.row}>
          <View style={[styles.statCard, styles.halfCard]}>
            <Text style={styles.statNumber}>{stats.withGPS}</Text>
            <Text style={styles.statLabel}>Avec GPS</Text>
          </View>
          <View style={[styles.statCard, styles.halfCard]}>
            <Text style={styles.statNumber}>{stats.withActions}</Text>
            <Text style={styles.statLabel}>Avec actions</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Répartition par type</Text>
          {Object.entries(stats.byType).length === 0 ? (
            <Text style={styles.emptyText}>Aucun obstacle enregistré</Text>
          ) : (
            Object.entries(stats.byType).map(([type, count]) => (
              <View key={type} style={styles.typeRow}>
                <Text style={styles.typeName}>{type}</Text>
                <View style={styles.typeCount}>
                  <Text style={styles.typeCountText}>{count}</Text>
                </View>
              </View>
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pourcentages</Text>
          <View style={styles.percentRow}>
            <Text style={styles.percentLabel}>Géolocalisés</Text>
            <Text style={styles.percentValue}>
              {stats.total > 0 ? Math.round((stats.withGPS / stats.total) * 100) : 0}%
            </Text>
          </View>
          <View style={styles.percentRow}>
            <Text style={styles.percentLabel}>Avec actions</Text>
            <Text style={styles.percentValue}>
              {stats.total > 0 ? Math.round((stats.withActions / stats.total) * 100) : 0}%
            </Text>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>Retour</Text>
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
    backgroundColor: '#27ae60',
    padding: 20,
    alignItems: 'center',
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
  content: {
    flex: 1,
    padding: 15,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  halfCard: {
    flex: 1,
    marginHorizontal: 7.5,
  },
  row: {
    flexDirection: 'row',
    marginHorizontal: -7.5,
  },
  statNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  statLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 5,
  },
  section: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  typeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  typeName: {
    fontSize: 14,
    color: '#34495e',
    flex: 1,
  },
  typeCount: {
    backgroundColor: '#3498db',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 15,
  },
  typeCountText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  percentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  percentLabel: {
    fontSize: 14,
    color: '#34495e',
  },
  percentValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  emptyText: {
    fontSize: 14,
    color: '#95a5a6',
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 10,
  },
  backButton: {
    backgroundColor: '#229954',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default StatsScreen;