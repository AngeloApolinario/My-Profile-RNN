import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import { View, Text, TouchableOpacity } from "react-native";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contacts";

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          header: ({ navigation, route }) => (
            <View className="flex-row items-center justify-between bg-indigo-600 px-4 pt-14 pb-4">
              <TouchableOpacity onPress={() => navigation.toggleDrawer()}>
                <Text className="text-white text-2xl">☰</Text>
              </TouchableOpacity>

              <Text className="text-white text-lg font-bold">{route.name}</Text>
            </View>
          ),
          headerStyle: { backgroundColor: "#4f46e5" },
          headerTintColor: "white",
          headerTitleStyle: { fontWeight: "bold" },
          drawerStyle: {
            backgroundColor: "#111827",
            width: 240,
          },
          drawerLabelStyle: {
            color: "white",
            fontSize: 16,
          },
          drawerActiveBackgroundColor: "#2563eb",
          drawerActiveTintColor: "white",
          drawerInactiveTintColor: "#9ca3af",
        }}
      >
        <Drawer.Screen name="HOME" component={Home} />
        <Drawer.Screen name="ABOUT" component={About} />
        <Drawer.Screen name="PROJECTS" component={Projects} />
        <Drawer.Screen name="CONTACT" component={Contact} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
