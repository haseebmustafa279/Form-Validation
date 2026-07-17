import { View, Button, Text, TextInput, StyleSheet, Alert } from "react-native";
import React, { useState } from "react";

function Login({ navigation }: any) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordagain, setPasswordAgain] = useState("");
    const [errormsg, setErrorMsg] = useState("");

    const handleLogin = () => {
        setErrorMsg("");
        if (email === "" || password === "" || passwordagain === "") {
            setErrorMsg("Please fill all fields");
            return;
        }
        if (password !== passwordagain) {
            setErrorMsg("Passwords do not match");
            return;
        }
        if (password.length < 6) {
            setErrorMsg("Password must be at least 6 characters");
            return;
        }
        const regex_email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex_email.test(email)) {
            setErrorMsg("Please enter a valid email address");
            return;
        }

        setErrorMsg('');
        Alert.alert('Success', 'Form submitted successfully!', [
        {
            text: 'OK',
            onPress: () => navigation.navigate("Home")
        }
    ]);
    }

    return (

        <View style={styles.container}>
            {errormsg ? <Text style={{ color: 'red', marginBottom: 10, fontWeight: 'bold' }}>{errormsg}</Text> : null}
            <TextInput style={styles.input}
                placeholder="Enter your email !!!"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextInput style={styles.input}
                placeholder="Enter your password !!!"
                secureTextEntry={true}
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
            />

            <TextInput style={styles.input}
                placeholder="Enter password again !!!"
                secureTextEntry={true}
                value={passwordagain}
                onChangeText={setPasswordAgain}
                autoCapitalize="none"
            />
            <View style={styles.button}>
                <Button
                    title="Login"
                    onPress={() => {
                        handleLogin();
                    }
                    }
                />
            </View>
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    input: {
        width: '90%',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        marginVertical: 10,
    },
    
    button: {
        width: '50%',
        marginTop: 20,
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
});

export default Login;