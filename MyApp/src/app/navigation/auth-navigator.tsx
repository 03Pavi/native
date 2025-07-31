import React, { Dispatch, SetStateAction } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "@/pages/auth/ui";

const Stack = createNativeStackNavigator();

interface AuthNavigatorProps {
	setUserLogin: Dispatch<SetStateAction<boolean>>;
}

const AuthNavigator = ({ setUserLogin }: AuthNavigatorProps) => {
	return (
		<Stack.Navigator>
			<Stack.Screen
				name="Login"
				children={() => <LoginScreen setUserLogin={setUserLogin} />}
			/>
		</Stack.Navigator>
	);
};

export default AuthNavigator;
