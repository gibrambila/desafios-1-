import { Text, StyleSheet } from "react-native";

export default function Titulo(props) {
    return <Text style={styles.titulo}>{props.texto}</Text>;
}

const styles = StyleSheet.create({
    titulo: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        margin: 10,
        color: "#333", // cor do texto
    },
});
