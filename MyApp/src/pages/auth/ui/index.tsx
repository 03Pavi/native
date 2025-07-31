import React, { Dispatch, SetStateAction } from "react";
import { View, Text, Button } from "react-native";

interface AuthNavigatorProps {
	setUserLogin: Dispatch<SetStateAction<boolean>>;
}

const LoginScreen = ({ setUserLogin }: AuthNavigatorProps) => {
	return (
		<View>
			<Text>Login Page</Text>
			<Button title="Login" onPress={() => setUserLogin(true)} />
		</View>
	);
};

export default LoginScreen;
