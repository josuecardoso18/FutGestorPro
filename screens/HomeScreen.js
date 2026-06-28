import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  FlatList
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const [emPartida, setEmPartida] = useState(false);

  const jogadores = [
    { id: '1', nome: 'Pedro', posicao: 'Atacante', gols: 12 },
    { id: '2', nome: 'Lucas', posicao: 'Meia', gols: 7 },
    { id: '3', nome: 'Carlos', posicao: 'Zagueiro', gols: 2 },
    { id: '4', nome: 'João', posicao: 'Goleiro', gols: 0 }
  ];

  useEffect(() => {
    Alert.alert(
      'Sincronização',
      'Dados do plantel sincronizados com o servidor!'
    );
  }, []);

  useEffect(() => {
    console.log(
      `O status do elenco mudou para: ${
        emPartida ? 'Em Partida' : 'Em Treinamento'
      }`
    );
  }, [emPartida]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: emPartida ? '#2e7d32' : '#1f2937'
        }
      ]}
    >
      <Text style={styles.titulo}>FutGestor Pro</Text>

      <Text style={styles.status}>
        {emPartida ? '⚽ Em Partida Oficial' : '🏋️ Em Treinamento'}
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => setEmPartida(!emPartida)}
      >
        <Text style={styles.textoBotao}>
          Alterar Status
        </Text>
      </TouchableOpacity>

      <FlatList
        data={jogadores}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Detalhes', {
                nome: item.nome,
                posicao: item.posicao,
                gols: item.gols
              })
            }
          >
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.posicao}>{item.posicao}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  titulo: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15
  },
  status: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 20
  },
  botao: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20
  },
  textoBotao: {
    fontWeight: 'bold'
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  posicao: {
    color: '#666'
  }
});