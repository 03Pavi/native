import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const Profile = () => (
    <View style={styles.container}>
        <Text style={styles.text}>🏠 Welcome to Profile!</Text>
    </View>
);

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    text: { fontSize: 18 },
});
