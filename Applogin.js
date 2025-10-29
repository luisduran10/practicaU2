import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import MyFooter from './components/MyFooter.js'; 
import Icon from 'react-native-vector-icons/FontAwesome';


export default function AppLogin() {
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState(''); 
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  
  useEffect(() => {
    console.log('Renderizando componente AppLogin...');
  });

  
  const handleLogin = () => {
    if (username.trim() !== '' && password.trim() !== '') {
      Alert.alert('Alert', 'User successfully logged in');
      setIsAuthenticated(true);
    } else {
      Alert.alert('Error', 'Please enter username and password');
    }
  };

  return (
    <View style={styles.container}>
      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.title}>Nombre del alumno</Text>
        <Text style={styles.subtitle}>React Native - User registration</Text>
      </View>

      {/* Formulario */}
      <View style={styles.form}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your username"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Botón con operador ternario */}
        <Button
          title="Sign in"
          onPress={handleLogin}
          disabled={isAuthenticated ? true : false}
          color="#004AAD"
        />
      </View>

      {/* Footer personalizado */}
      <MyFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginBottom:0
  },
  header: {
    flex: 0.3,
    backgroundColor: '#4a90e2',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#f0f0f0',
    fontSize: 14,
  },
  form: {
    flex: 0.7,
    padding: 30,
  },
  label: {
    fontSize: 16,
    marginTop: 15,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 5,
  },
});
