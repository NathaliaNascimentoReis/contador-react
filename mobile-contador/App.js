import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
    const [contador, setContador] = useState(0);
    const incrementar = () => setContador(contador + 1);
    const decrementar = () => setContador(contador - 1);
    const resetar = () => setContador(0);

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Contador digital</Text>
            <View style={styles.botoes}>
                <TouchableOpacity onPress={incrementar}>
                    <Text style={styles.contadorBotao}>+</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={resetar}>
                    <Text style={styles.resetarBotao}>Reset</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={decrementar}>
                    <Text style={styles.contadorBotao}>-</Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.numero}>{contador}</Text>
            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#d8afc5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    titulo: {
        fontSize: 25,
        fontWeight: 600,
        color: '#ffffff',
    },
    botoes: {
        flexDirection: 'row',
        width: 250,
        height: 70,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 5,
        gap: 20,
        marginTop: 20,
    },
    contadorBotao: {
        width: 45,
        height: 40,
        borderRadius: 5,
        fontSize: 23,
        textAlign: 'center',
        justifyItems: 'center;',
        color: '#fff',
        backgroundColor: '#aa8f9e',
    },
    resetarBotao: {
        width: 85,
        height: 40,
        borderRadius: 5,
        fontSize: 20,
        textAlign: 'center',
        justifyItems: 'center;',
        color: '#fff',
        backgroundColor: '#aa8f9e',
    },
    numero: {
        marginTop: 10,
        fontSize: 40,
        color: '#ffffff',
    },
});
