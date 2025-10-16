import react from "react";
import { Text, View, TextInput, } from 'react-native';
import { StyleSheet } from "react-native";

export default function Form() {
    return (
        <View style={styles.container_form}>
            <View style={styles.form}>
                <Text style={{ fontSize: 30, fontWeight: 500 }}>Idade</Text>
                <TextInput
                    style={styles.inp_idade}
                    placeholder='Digite sua Idade'
                    keyboardType="numeric"
                    maxLength={5}
                />
            </View>

            <View style={styles.form}>
                <Text style={{ fontSize: 30, fontWeight: 500 }}>Altura</Text>
                <TextInput
                    style={styles.inp_alt}
                    placeholder='Digite sua Altura'
                    keyboardType="numeric"
                    maxLength={5}
                />
            </View>
            <View style={styles.form}>
                <Text style={{ fontSize: 30, fontWeight: 500 }}>Peso</Text>
                <TextInput
                    style={styles.inp_peso}
                    placeholder='Digite seu Peso'
                    keyboardType="numeric"
                    maxLength={5}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
   
   
    inp_idade: {
        backgroundColor: '#f2f2f2',
        marginVertical: 10
    },
    inp_peso: {
        backgroundColor: '#f2f2f2',
        marginVertical: 10
    },
    inp_alt: {
        backgroundColor: '#f2f2f2',
        marginVertical: 10
    },
});