import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import Form from '../../components/fomulario';
import { Colors } from '../../../Colors'
import { KeyboardAvoidingView } from 'react-native';

export default function HomeScreen() {
    const [selected, setSelected] = useState(null); // 'A' para masculino, 'B' para feminino

    return (
        <KeyboardAvoidingView >
            <View style={styles.container}>
                <View style={styles.bx_title}>
                    <Text style={styles.tx}>Calculadora de IMC</Text>
                    <Ionicons name="fitness-outline" size={40} color="black" />
                </View>

                <View style={styles.genero}>
                    <TouchableOpacity
                        style={[
                            styles.bx_masc,
                            selected === 'A' ? styles.buttonActive : styles.buttonInactive,
                        ]}
                        onPress={() => setSelected('A')}
                    >
                        <FontAwesome5 name="mars" size={30} color={selected === 'A' ? '#fff' : '#2db566'} />
                        <Text style={styles.tx_gen}>Masculino</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.bx_fem,
                            selected === 'B' ? styles.buttonActive : styles.buttonInactive,
                        ]}
                        onPress={() => setSelected('B')}
                    >
                        <FontAwesome5 name="venus" size={30} color={selected === 'B' ? '#fff' : '#2db566'} />
                        <Text style={styles.tx_gen}>Feminino</Text>
                    </TouchableOpacity>
                </View>

                <Form />

                <TouchableOpacity style={styles.btn}>
                    <Text style={styles.tx_btn}>Calcular</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}
const styles = StyleSheet.create({
    container: {
        marginTop: 50,
        paddingHorizontal: 10

    },
    bx_title: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 30
    },
    tx: {
        width: 200,
        fontSize: 30,
        fontWeight: 700,
        color: Colors.text

    },
    genero: {
        flexDirection: 'row',
        justifyContent: 'center',
        borderRadius: 5,
        marginBottom: 100,
        gap: 5
    },
    bx_masc: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: Colors.greem,
        paddingHorizontal: 20,
        paddingVertical: '5',
        borderRadius: 10,
        borderColor: Colors.greem,
        borderWidth: 1,
    },
    bx_fem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 20,
        paddingVertical: '5',
        borderRadius: 10,
        borderColor: '#2db566',
        borderWidth: 1,
    },
    tx_gen: {
        fontSize: 20,
        fontWeight: 600,
        color: Colors.text


    },

    btn: {
        width: '100%',
        paddingVertical: 20,
        backgroundColor: '#2db566',
        marginTop: 30,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
     
        


    },
    tx_btn:{
           color: Colors.white,
           fontSize: 20,
           fontWeight:600
    },
    buttonActive: {
        backgroundColor: '#4CAF50',
    },
    buttonInactive: {
        backgroundColor: '#fff',
    }

});