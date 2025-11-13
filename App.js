import React, { useState } from 'react';
import { Alert } from 'react-native';
import {
  View,
  Text,
  Image,
  TextInput,
  Button,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function ProfilStatique() {

  const [nom, setNom] = useState('Chaimae');
  const [message, setMessage] = useState('Bonjour 😊');
  const [imageUrl, setImageUrl] = useState('https://i.pravatar.cc/150?img=5');

  return (
    <ScrollView contentContainerStyle={styles.container}>
    
      <Image source={{ uri: imageUrl }} style={styles.avatar} />

      <Text style={styles.title}>Profil utilisateur</Text>


      <Text style={styles.label}>Nom :</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez votre nom"
        editable={true} // activé
        value={nom}
        onChangeText={setNom}
      />

 
      <Text style={styles.label}>Message :</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez un message"
        editable={true} // activé
        value={message}
        onChangeText={setMessage}
      />

      
      <Button
        title="Afficher une alerte"
        onPress={(message) => {
          console.log('Bouton pressé '); 
          Alert.alert('Bonjour !', `Salut ${nom} 👋\nTon message : ${message}`);
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
});
