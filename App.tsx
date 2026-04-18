import React from "react";
import { View, Text, TouchableOpacity, Switch } from "react-native";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { Ionicons } from "@expo/vector-icons";
import { SIZES } from "./src/constants";
import { ThemeProvider, useTheme } from "./src/context/ThemeContext";

import HomeScreen from "./src/screens/HomeScreen";
import AddRecordScreen from "./src/screens/AddRecordScreen";
import CalendarScreen from "./src/screens/CalendarScreen";
import ReportsScreen from "./src/screens/ReportsScreen";
import SearchScreen from "./src/screens/SearchScreen";
import StaffScreen from "./src/screens/StaffScreen";
import ServicesScreen from "./src/screens/ServicesScreen";

const CONVEX_URL = process.env.EXPO_PUBLIC_CONVEX_URL!;
const convex = new ConvexReactClient(CONVEX_URL);

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTabs() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";
          if (route.name === "Home") iconName = focused ? "home" : "home-outline";
          else if (route.name === "Calendar") iconName = focused ? "calendar" : "calendar-outline";
          else if (route.name === "Search") iconName = focused ? "search" : "search-outline";
          else if (route.name === "Reports") iconName = focused ? "bar-chart" : "bar-chart-outline";
          else if (route.name === "Settings") iconName = focused ? "settings" : "settings-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        lazy: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
        headerStyle: { backgroundColor: colors.surface },
        headerTitleStyle: { fontWeight: "700" as const, color: colors.text },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: "Home" }} />
      <Tab.Screen name="Calendar" component={CalendarScreen} options={{ title: "Calendar" }} />
      <Tab.Screen name="Search" component={SearchScreen} options={{ title: "Search" }} />
      <Tab.Screen name="Reports" component={ReportsScreen} options={{ title: "Reports" }} />
      <Tab.Screen name="Settings" component={SettingsTab} options={{ title: "Settings" }} />
    </Tab.Navigator>
  );
}

function SettingsTab({ navigation }: any) {
  return (
    <SettingsScreen
      onStaff={() => navigation.navigate("Staff")}
      onServices={() => navigation.navigate("Services")}
    />
  );
}

function SettingsScreen({ onStaff, onServices }: { onStaff: () => void; onServices: () => void }) {
  const { colors, isDark, toggleTheme } = useTheme();

  const items = [
    { title: "Staff Members", subtitle: "Add/manage staff", icon: "people" as keyof typeof Ionicons.glyphMap, onPress: onStaff },
    { title: "Services", subtitle: "Add/manage services", icon: "cut" as keyof typeof Ionicons.glyphMap, onPress: onServices },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: SIZES.padding }}>
      {/* Dark Mode Toggle */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: colors.surface,
          borderRadius: SIZES.radius,
          padding: SIZES.padding,
          marginBottom: 10,
          marginLeft: 14,
        }}
      >
        <View
          style={{
            width: 42,
            height: 42,
            borderRadius: SIZES.radius,
            backgroundColor: colors.primaryLight,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name={isDark ? "moon" : "sunny"} size={20} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: SIZES.lg, fontWeight: "600", color: colors.text }}>
            Dark Mode
          </Text>
          <Text style={{ fontSize: SIZES.sm, color: colors.textSecondary, marginTop: 2 }}>
            {isDark ? "Dark theme is active" : "Light theme is active"}
          </Text>
        </View>
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#FFF"
        />
      </View>

      {items.map((item, i) => (
        <TouchableOpacity
          key={i}
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: colors.surface,
            borderRadius: SIZES.radius,
            padding: SIZES.padding,
            marginBottom: 10,
            marginLeft: 14,
          }}
          onPress={item.onPress}
        >
          <View
            style={{
              width: 42,
              height: 42,
              borderRadius: SIZES.radius,
              backgroundColor: colors.primaryLight,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name={item.icon} size={20} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: SIZES.lg, fontWeight: "600", color: colors.text }}>
              {item.title}
            </Text>
            <Text style={{ fontSize: SIZES.sm, color: colors.textSecondary, marginTop: 2 }}>
              {item.subtitle}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

function AppNavigator() {
  const { colors, isDark } = useTheme();

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };

  const stackHeaderOptions = {
    headerStyle: { backgroundColor: colors.surface },
    headerTitleStyle: { fontWeight: "700" as const, color: colors.text },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator>
        <Stack.Screen
          name="MainTabs"
          component={HomeTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddRecord"
          component={AddRecordScreen}
          options={{ title: "Add Record", ...stackHeaderOptions }}
        />
        <Stack.Screen
          name="Staff"
          component={StaffScreen}
          options={{ title: "Staff Members", ...stackHeaderOptions }}
        />
        <Stack.Screen
          name="Services"
          component={ServicesScreen}
          options={{ title: "Services", ...stackHeaderOptions }}
        />
      </Stack.Navigator>
      <StatusBar style={isDark ? "light" : "dark"} />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ConvexProvider client={convex}>
      <ThemeProvider>
        <AppNavigator />
      </ThemeProvider>
    </ConvexProvider>
  );
}
