import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet } from "react-native";
import api from "../api/api";
import { saveToken } from "../auth/auth";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async () => {
        setError("");
        try {
            const res = await api.post("/auth/login", { email, password });
            const token = res.data.token;
            if (!token) throw new Error("Invalid response");
            await saveToken(token);
            navigation.replace("Home");
        } catch (err: any) {
            console.log(err);
            setError("Login failed");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>FitFuel Login</Text>
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <Button title="Login" onPress={handleLogin} />
            <Button title="Sign Up" onPress={() => navigation.navigate("Signup")} />
            {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20 },
    title: { fontSize: 24, textAlign: "center", marginBottom: 20 },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
    },
    error: { color: "red", textAlign: "center" },
});
