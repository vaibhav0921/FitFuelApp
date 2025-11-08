import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import api from "../api/api";
import { removeToken } from "../auth/auth";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
    const [userData, setUserData] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get("/user/profile");
                setUserData(res.data);
            } catch (e) {
                console.log(e);
            }
        };
        fetchData();
    }, []);

    const logout = async () => {
        await removeToken();
        navigation.replace("Login");
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to FitFuel</Text>
            {userData ? (
                <>
                    <Text>Email: {userData.email}</Text>
                    <Text>Protein goal: {userData.proteinGoal}</Text>
                    <Text>Calories goal: {userData.calorieGoal}</Text>
                </>
            ) : (
                <Text>Loading...</Text>
            )}
            <Button title="Logout" onPress={logout} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20 },
    title: { fontSize: 24, textAlign: "center", marginBottom: 20 },
});
