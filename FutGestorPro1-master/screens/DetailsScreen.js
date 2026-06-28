import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
  const { nome, posicao, gols } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Detalhes do Jogador</Text>

      <Text style={styles.info}>
        Nome: <Text style={styles.valor}>{nome}</Text>
      </Text>

      <Text style={styles.info}>
        Posição: <Text style={styles.valor}>{posicao}</Text>
      </Text>

      <Text style={styles.info}>
        Gols: <Text style={styles.valor}>{gols}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center'
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center'
  },
  info: {
    fontSize: 22,
    marginBottom: 15
  },
  valor: {
    fontWeight: 'bold'
  }
});