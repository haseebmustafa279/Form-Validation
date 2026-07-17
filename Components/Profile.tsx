import { View, Text, StyleSheet } from "react-native";
import React, { useState } from "react";

function Profile({ route, navigation }: any) {
    const { userName, userEmail } = route.params;

    return (

        <View style={styles.container}>
            <Text style={styles.text}>Welcome to the User's Profile Screen</Text>
            <View style={styles.ProfileCard}>
                <Text style={styles.label}>User Name</Text>
                <Text style={styles.value}>{userName}</Text>

                <Text style={styles.label}>User Email</Text>
                <Text style={styles.value}>{userEmail}</Text>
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
    text: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    ProfileCard: {
        padding: 20,
        borderRadius: 10,
        backgroundColor: '#f9f9f9',
        borderWidth: 1,
        borderColor: '#eee',
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginTop: 10,
    },
    value: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'blue',
    },
});

export default Profile;