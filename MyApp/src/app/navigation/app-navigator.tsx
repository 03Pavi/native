import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { HomePage } from "@/pages/home";
import { Profile } from "@/pages/profile";
import FontAwesome from "react-native-vector-icons/FontAwesome";

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
	return (
		<Tab.Navigator screenOptions={{ tabBarShowLabel: false }}>
			<Tab.Screen
				name="Home"
				component={HomePage}
				options={{ title: "Home", tabBarIcon: () => <IconWrapper label={"home"} /> }}
			/>
			<Tab.Screen
				name="Settings"
				component={Profile}
				options={{ title: "Profile", tabBarIcon: () => <IconWrapper label={"user"} /> }}
			/>
		</Tab.Navigator>
	);
};

const IconWrapper = ({ label }: { label: string }) => {
	return (
		<FontAwesome name={label} size={25} color={"#000"}>
			{" "}
		</FontAwesome>
	);
};
export default AppNavigator;
