import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';

type Atleta = {
  id: string;
  caract: [string, string, string]; // [nome, peso, altura]
};

const atleta: Atleta[] = [
  { id: '001', caract: ['João', '80', '1.80'] },
  { id: '002', caract: ['Maria', '67', '1.65'] },
  { id: '003', caract: ['Ricardo', '90', '1.70'] },
  { id: '004', caract: ['José', '72', '1.55'] },
  { id: '005', caract: ['Fernando', '58', '1.60'] },
  { id: '006', caract: ['Lilian', '66', '1.54'] },
  { id: '007', caract: ['Juliana', '76', '1.81'] },
  { id: '008', caract: ['Raimundo', '100', '1.95'] },
  { id: '009', caract: ['Juliana2', '75', '1.80'] },
  { id: '010', caract: ['Raimunda', '27', '1.75'] },
  { id: '011', caract: ['Juliana', '76', '1.81'] },
  { id: '012', caract: ['Raimundo', '100', '1.95'] },
  { id: '013', caract: ['Juliana2', '75', '1.80'] },
  { id: '014', caract: ['Raimunda', '27', '1.75'] },
];

export default function App() {
  return (
    <FlatList
      data={atleta}
      keyExtractor={(item) => item.id}
      contentContainerStyle={estilos.lista}
      renderItem={({ item }) => (
        <View style={estilos.item}>
          <Text style={estilos.carac}>
            Nome: {item.caract[0]} - Peso: {item.caract[1]} - Altura: {item.caract[2]}
          </Text>
        </View>
      )}
    />
  );
}

const estilos = StyleSheet.create({
  lista: {
    paddingVertical: 10,
  },
  item: {
    flex: 1,
    backgroundColor: '#008',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    marginVertical: 6,
    marginHorizontal: 15,
  },
  carac: {
    fontSize: 16,
    color: '#fff',
  },
});