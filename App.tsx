import React from 'react';
import {
  View,
  Text,
  Image,
  Button,
  StatusBar,
  StyleSheet, 
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';


import Lp from './Components/ListaPlana';
import IMC from './Components/CalculoIMC';
import Anima from './Components/ExibirExercicio';


const Separator = () => <View style={styles.separator} />;

// Tipagem das rotas
type RootStackParamList = {
  Home: undefined;
  Lista: undefined;
  Calcular: undefined;
  Exercicio: undefined;
};


type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const HomeScreen: React.FC<HomeScreenProps> = (props) => {
  const { navigation } = props;

  return (
    <View style={styles.container}>
      <Image source={require('./assets/sport2.png')} />
      <Text style={styles.baseText}>Aplicativo Atleta</Text>
      <Separator />
      <View style={styles.botao}>
        <Button
          color="#000080"
          title="LISTA"
          onPress={() => navigation.navigate('Lista')}
        />
      </View>
      <Separator />
      <View style={styles.botao}>
        <Button
          color="#000080"
          title="CALCULAR O IMC"
          onPress={() => navigation.navigate('Calcular')}
        />
      </View>
      <Separator />
      <View style={styles.botao}>
        <Button
          color="#000080"
          title="EXIBIR EXERCÍCIO"
          onPress={() => navigation.navigate('Exercicio')}
        />
      </View>
      <StatusBar hidden={false} />
    </View>
  );
};

const Lista: React.FC = () => {
  return (
    <View style={styles.screen}>
      <Text style={{ marginTop: 70, fontSize: 16 }}>
        Relação de Peso (kg) e Altura (m)
      </Text>
      <Lp />
    </View>
  );
};

const CalcularIMC: React.FC = () => {
  return (
    <View style={styles.screen}>
      <IMC />
    </View>
  );
};

const Exercicio: React.FC = () => {
  return (
    <View style={styles.screen}>
      <Anima />
    </View>
  );
};

const Stack = createNativeStackNavigator();

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Lista" component={Lista} />
        <Stack.Screen name="Calcular" component={CalcularIMC} />
        <Stack.Screen name="Exercicio" component={Exercicio} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#add8e6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  baseText: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  botao: {
    width: '80%',
    marginVertical: 8,
  },
  separator: {
    marginVertical: 8,
    borderBottomColor: '#737373',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});

export default App;