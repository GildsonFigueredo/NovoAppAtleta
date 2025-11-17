import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Alert,
  TextInput,
  Button,
} from 'react-native';

// Função para calcular o IMC
const handleCalcular = (altura: string, peso: string): void => {
  const alt = parseFloat(altura) / 100;
  const p = parseFloat(peso);

  if (isNaN(alt) || isNaN(p) || alt <= 0 || p <= 0) {
    Alert.alert('Erro', 'Por favor, insira valores válidos para altura e peso.');
    return;
  }

  const imc = p / (alt * alt);
  Alert.alert('Resultado', `Seu IMC é: ${imc.toFixed(2)}`);
};

// Componente principal
const CalculoIMC: React.FC = () => {
  const [altura, setAltura] = useState<string>('');
  const [peso, setPeso] = useState<string>('');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cálculo do IMC</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite a altura em cm"
        keyboardType="number-pad"
        onChangeText={setAltura}
        value={altura}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite o peso"
        keyboardType="number-pad"
        onChangeText={setPeso}
        value={peso}
      />

      <View style={styles.botao}>
        <Button
          color="#000080"
          title="CALCULAR"
          onPress={() => handleCalcular(altura, peso)}
        />
      </View>
    </View>
  );
};

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f0f0f0',
  },
  titulo: {
    padding: 10,
    fontSize: 24,
    fontWeight: 'bold',
  },
  input: {
    height: 54,
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    marginTop: 7,
    borderWidth: 1,
    borderColor: '#000',
    marginBottom: 12,
  },
  botao: {
    width: '80%',
    marginTop: 10,
  },
});

export default CalculoIMC;