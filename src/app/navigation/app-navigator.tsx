import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { HomePage } from "@/pages/home";
import { Trending } from "@/pages/trending";
import FontAwesome from "react-native-vector-icons/FontAwesome";

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
	return (
		<Tab.Navigator
			screenOptions={{
				headerShown: false,
				tabBarShowLabel: false,
			}}
		>
			<Tab.Screen
				name="Home"
				component={Trending}
				options={{
					title: "Home",
					tabBarIcon: () => <IconWrapper label={"home"} />,
				}}
			/>
			<Tab.Screen
				name="explore"
				component={HomePage}
				options={{
					title: "Home",
					tabBarIcon: () => <IconWrapper label={"search"} />,
				}}
			/>
		</Tab.Navigator>
	);
};

const IconWrapper = ({ label }: { label: string }) => {
	return <FontAwesome name={label} size={25} color={"#000"} />;
};
export default AppNavigator;
