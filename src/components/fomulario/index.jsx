import react from "react";
import { Text, View, TextInput, } from 'react-native';
import { StyleSheet } from "react-native";
import { Colors } from "../../../Colors";

export default function Form() {
    return (
        <View style={styles.container_form}>
            <View style={styles.form}>
                <Text style={{ fontSize: 30, fontWeight: 500 }}>Idade</Text>
                <View style={styles.ctInp}>
                    <TextInput
                        style={styles.inp_idade}
                        placeholder='Digite sua Idade'
                        keyboardType="numeric"
                        maxLength={5}
                    />
                    <Text style={{ color: Colors.grey, fontSize: 25, fontWeight: 700 }}>Anos</Text>
                </View>

            </View>

            <View style={styles.form}>
                <Text style={{ fontSize: 30, fontWeight: 500 }}>Altura</Text>
                <View style={styles.ctInp}>
                    <TextInput
                        style={styles.inp_alt}
                        placeholder='Digite sua Altura'
                        keyboardType="numeric"
                        maxLength={5}
                    />
                    <Text style={{ color: Colors.grey, fontSize: 25, fontWeight: 700 }}>Metros</Text>
                </View>

            </View>
            <View style={styles.form}>
                <Text style={{ fontSize: 30, fontWeight: 500 }}>Peso</Text>
                <View style={styles.ctInp}>
                    <TextInput
                        style={styles.inp_peso}
                        placeholder='Digite seu Peso'
                        keyboardType="numeric"
                        maxLength={5}
                    />
                    <Text style={{ color: Colors.grey, fontSize: 25, fontWeight: 700 }}>KG</Text>
                </View>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({

    ctInp: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15
    },
    inp_idade: {
        backgroundColor: Colors.bgzinc,
        marginVertical: 5,
        width: 270,
        borderRadius: 10,
        paddingHorizontal: 10,
         height: 50
    },
    inp_peso: {
        backgroundColor: Colors.bgzinc,
        marginVertical: 5,
        width: 270,
        borderRadius: 10,
        paddingHorizontal: 10,
         height: 50
    },
    inp_alt: {
        backgroundColor: Colors.bgzinc,
        marginVertical: 5,
        width: 270,
        borderRadius: 10,
        paddingHorizontal: 10,
        height: 50
      
    },
});