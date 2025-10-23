import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Alert, TextInput, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function App() {
  const [contador, setContador] = useState(0);
  const [saudacao, setSaudacao] = useState(0);
   
  // useEffect(() => {
  //   const horaAtual = new Date().getHours();
  //   if (horaAtual < 12) {
  //     setSaudacao("Bom dia");
  //   } else if (horaAtual >= 12 && horaAtual <= 18) {
  //     setSaudacao("Boa tarde");
  //   } else {
  //     setSaudacao("Boa noite")
  //   }
  // },[]);

  function mostrarSaudacao() {
    const horaAtual = new Date().getHours();
    if (horaAtual < 12) {
       Alert.alert("Bom dia");
     } else if (horaAtual >= 12 && horaAtual <= 18) {
      Alert.alert("Boa tarde");
    } else {
     Alert.alert("Boa noite")
    }
  }

  function incrementa() {
    return setContador(contador + 1);
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={mostrarSaudacao}>
        <Text>Aula de React Native</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={incrementa}
        style={styles.button2}>
        <Text>Uso do State</Text>
      </TouchableOpacity>
      <Text>{contador}</Text>
      <TextInput>
        
      </TextInput>
      <StatusBar style="dark" />
      <Text style={{fontSize:40, color: "white"}}>{saudacao}</Text>
      <TextInput keyboardType='default' placeholder='Digite o nome' placeholderTextColor={'red'} style={{borderWidth:2}}></TextInput>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'gray',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: "yellow",
    padding: 6,
    borderWidth: 4,
    borderStyle: "solid",
    borderColor: "red",    
    borderRadius: 30
  },
  button2: {
    backgroundColor: "darkblue",
    marginVertical: 10,
    padding: 20,
    backgroundColor: "green"
  }
});

