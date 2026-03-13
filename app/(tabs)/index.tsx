import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function Index() {
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [resultado, setResultado] = useState("");

  function somar() {
    setResultado((Number(n1) + Number(n2)).toString());
  }

  function multiplicar(){
    setResultado((Number(n1) * Number(n2)).toString());
  }

  function dividir(){
    setResultado((Number(n1) / Number(n2)).toString());
  }

  function subtrair(){
    setResultado((Number(n1) - Number(n2)).toString());
  }

  return (
    <View style={{ padding: 40 }}>
      <Text>Calculadora</Text>

      <TextInput
        placeholder="Número 1"
        keyboardType="numeric"
        value={n1}
        onChangeText={setN1}
        style={{ borderWidth: 1, marginTop: 10 }}
      />

      <TextInput
        placeholder="Número 2"
        keyboardType="numeric"
        value={n2}
        onChangeText={setN2}
        style={{ borderWidth: 1, marginTop: 10 }}
      />

      <Button title="Subtrair" onPress={subtrair} />
      <Button title="Somar" onPress={somar} />
      <Button title="Dividir" onPress={dividir} />
      <Button title="Multiplicar" onPress={multiplicar} />

      <Text style={{ marginTop: 20 }}>
        Resultado: {resultado}
      </Text>
    </View>
  );
}