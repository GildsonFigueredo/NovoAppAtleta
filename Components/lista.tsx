import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import Lp from './ListaPlana';
import {SafeAreaView} from 'react-native-safe-area-context';


export default function App() {
  return (
    <View style={styles.container}>
      <Image source={require('./assets/sport2.png')} style={styles.logo}/>
      <Text style={styles.baseText}>Aplicativo Atleta</Text>
      <Text>Relação de Peso (Kg) e Altura (m) </Text>
      <Lp></Lp>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 240,
    height:100,
    resizeMode: 'contain',
    marginTop:90,
  },
  baseText:{
    fontSize:25,
    fontWeight:'bold',
  }
});
