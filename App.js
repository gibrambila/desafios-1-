import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Button, Image } from "react-native";
import Titulo from "./assets/Titulo";
import CardPerfil from "./assets/CardPerfil";

export default function App() {
  return (
      <View style={styles.container}>

        <Titulo texto="Hello World" />

        <StatusBar style="auto" />

        <Image source={require("./assets/Captura_de_tela_2025-08-18_090032-removebg-preview.png")} style={{ width: 100, height: 100 }} />

        <Button title="Clique aqui" color="red" />
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(191,123,154,0.84)",
    alignItems: "center",
    justifyContent: "center",
  },
});





{/*Atividade 2*/}
