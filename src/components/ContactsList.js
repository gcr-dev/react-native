import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

const contacts = [
  { nom: 'Urgences', numero: '18', type: 'Urgence' },
  { nom: 'Coordinateur route', numero: '0600000001', type: 'Coordinateur' },
  { nom: 'Service technique', numero: '0600000002', type: 'Technique' },
  { nom: 'Préfecture', numero: '0600000003', type: 'Administration' },
];

const ContactsList = () => {
  const handleCall = (numero) => {
    Linking.openURL(`tel:${numero}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contacts utiles</Text>
      {contacts.map((contact, index) => (
        <TouchableOpacity
          key={index}
          style={styles.contactItem}
          onPress={() => handleCall(contact.numero)}>
          <View>
            <Text style={styles.contactName}>{contact.nom}</Text>
            <Text style={styles.contactType}>{contact.type}</Text>
          </View>
          <Text style={styles.contactNumber}>{contact.numero}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    marginTop: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  contactItem: {
    backgroundColor: 'white',
    padding: 12,
    marginVertical: 5,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  contactType: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  contactNumber: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
});

export default ContactsList;