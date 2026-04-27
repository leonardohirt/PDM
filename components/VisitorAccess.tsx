import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function VisitorAccess() {
  const [name, setName] = useState<string>('');
  const [accessAuthorized, setAccessAuthorized] = useState<boolean>(false);

  const handleAccess = () => {
    setAccessAuthorized(true);
  };

  const handleExit = () => {
    setAccessAuthorized(false);
    setName('');
  };

  return (
    <View style={styles.container}>
      {!accessAuthorized ? (
        <>
          <Text style={styles.title}>Identificação de Visitante</Text>

          <TextInput
            style={styles.input}
            placeholder="Digite seu nome completo"
            value={name}
            onChangeText={setName}
          />

          <Button
            title="Solicitar Acesso"
            onPress={handleAccess}
            disabled={name.trim() === ''}
          />
        </>
      ) : (
        <>
          <Text style={styles.title}>
            Acesso Liberado para: {name}
          </Text>

          <Button
            title="Sair"
            onPress={handleExit}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});