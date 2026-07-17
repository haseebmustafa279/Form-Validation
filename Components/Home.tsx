import { View, Button, Text,StyleSheet } from "react-native";
import React, { useState } from "react";

function Home({ navigation }: any) {
    return (

        <View style={styles.container}>
            <Text style={styles.text}>Welcome to the Home Screen</Text>

        <Button
                        title="View Users"
                        onPress={() => {
                            navigation.navigate("Users");
                        }
                        }
                    />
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
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: 'blue',
    },
});

export default Home;