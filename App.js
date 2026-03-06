import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';

export default function App() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    return (
        <View style={styles.container}>
            <Text>Cadastro</Text>
            <StatusBar style="auto" />

            <TextInput
                style={styles.input}
                placeholder="Digite seu nome"
                placeholderTextColor="#ffa300"
                secureTextEntry={false}
                keyboardType="password"
                value={email}
                onChangeText={setEmail}
            />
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

    input: {
        height: 40,
        width: 200,
        borderColor: 'gray',
        borderWidth: 1,
        margin: 10,
        backgroundColor: "#2d2d2d",
        padding: 10
    },
});
