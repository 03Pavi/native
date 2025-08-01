import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AuthNavigator from "./auth-navigator";
import AppNavigator from "./app-navigator";
import { SafeAreaView } from "react-native-safe-area-context";

const MainNavigator = () => {
	const [isLoggedIn, setIsLoggedIn] = useState(true);

	return (
		<NavigationContainer>
			{isLoggedIn ? (
				<AppNavigator />
			) : (
				<AuthNavigator setUserLogin={setIsLoggedIn} />
			)}
		</NavigationContainer>
	);
};

export default MainNavigator;
