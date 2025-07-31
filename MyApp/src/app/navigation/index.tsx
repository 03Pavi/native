import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AuthNavigator from "./auth-navigator";
import AppNavigator from "./app-navigator";

const MainNavigator = () => {
	const [isLoggedIn, setIsLoggedIn] = useState(false);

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
