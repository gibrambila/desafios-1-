import { View, Text, Image, StyleSheet } from "react-native";

export default function CardPerfil(props) {
    return (
        <View style={styles.card}>
            <Image source={props.imagem} style={styles.imagem} />
            <Text style={styles.nome}>{props.nome}</Text>
            <Text style={styles.descricao}>{props.descricao}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 15,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 5, // sombra no Android
        margin: 10,
        width: 250,
    },
    imagem: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
    },
    nome: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 5,
    },
    descricao: {
        fontSize: 14,
        textAlign: "center",
        color: "#555",
    },
});
