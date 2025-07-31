import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface props {
	title: string;
	onPress: () => void;
}
export const Button = ({ title, onPress }: props) => {
	return (
		<TouchableOpacity onPress={onPress} style={styles.btn}>
			<Text style={styles.text}>{title}</Text>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	btn: {
		backgroundColor: "#007AFF",
		padding: 12,
		borderRadius: 8,
		marginTop: 20,
	},
	text: {
		color: "white",
		fontWeight: "bold",
		textAlign: "center",
	},
});
