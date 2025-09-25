import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';

const InfoScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Informations</Text>
        <Text style={styles.subtitle}>Guide d'utilisation</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>À propos de l'application</Text>
          <Text style={styles.text}>
            Cette application permet de gérer les obstacles rencontrés lors de transports exceptionnels.
            Enregistrez les obstacles, leurs positions GPS et les actions requises.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Types d'obstacles</Text>
          <Text style={styles.bulletPoint}>• Feu tricolore</Text>
          <Text style={styles.bulletPoint}>• Route barrée</Text>
          <Text style={styles.bulletPoint}>• Voie ferrée</Text>
          <Text style={styles.bulletPoint}>• Pont bas</Text>
          <Text style={styles.bulletPoint}>• Rond-point étroit</Text>
          <Text style={styles.bulletPoint}>• Travaux</Text>
          <Text style={styles.bulletPoint}>• Ligne électrique</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fonctionnalités</Text>
          <Text style={styles.feature}>📍 Géolocalisation GPS</Text>
          <Text style={styles.feature}>💾 Sauvegarde locale</Text>
          <Text style={styles.feature}>🗑️ Suppression avec confirmation</Text>
          <Text style={styles.feature}>📝 Description détaillée</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Conseils d'utilisation</Text>
          <Text style={styles.text}>
            1. Activez la géolocalisation pour enregistrer automatiquement la position
          </Text>
          <Text style={styles.text}>
            2. Décrivez précisément l'obstacle et les actions requises
          </Text>
          <Text style={styles.text}>
            3. Les données sont sauvegardées localement sur votre appareil
          </Text>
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
    backgroundColor: '#9b59b6',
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
    padding: 20,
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
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
    marginBottom: 5,
  },
  bulletPoint: {
    fontSize: 14,
    color: '#34495e',
    marginLeft: 10,
    marginBottom: 5,
  },
  feature: {
    fontSize: 14,
    color: '#34495e',
    marginBottom: 8,
  },
  backButton: {
    backgroundColor: '#8e44ad',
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

export default InfoScreen;