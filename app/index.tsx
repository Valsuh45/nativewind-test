import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useColorScheme } from "nativewind";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

/**
 * Main Screen
 * 
 * Features:
 * - Centered card that adapts to dark mode.
 * - Manual theme toggle button.
 * - Dynamic StatusBar styling.
 */
export default function Index() {
  // useColorScheme from NativeWind provides the current scheme and a toggle function.
  // In tailwind.config.js, we set darkMode: "class", which allows manual control.
  const { colorScheme, toggleColorScheme } = useColorScheme();

  const isDark = colorScheme === "dark";

  return (
    // Entire background changes between white and black
    <SafeAreaView className="flex-1 bg-white dark:bg-black">
      {/* StatusBar styling based on theme */}
      <StatusBar style={isDark ? "light" : "dark"} />
      
      <View className="flex-1 items-center justify-center p-6">
        {/* Centered Card: Changes between light gray and dark gray */}
        <View className="w-full max-w-sm p-8 rounded-3xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl">
          
          {/* Title Text: Changes between black and white */}
          <Text className="text-2xl font-bold text-center text-black dark:text-white mb-2">
            NativeWind Dark Mode Test
          </Text>
          
          {/* Subtitle showing current mode */}
          <Text className="text-lg text-center text-gray-600 dark:text-gray-400 mb-8">
            Current Theme: {isDark ? "Dark" : "Light"}
          </Text>
          
          {/* Button: Changes colors depending on theme */}
          <TouchableOpacity
            onPress={toggleColorScheme}
            activeOpacity={0.8}
            className="w-full py-4 rounded-2xl bg-indigo-600 dark:bg-indigo-500"
          >
            <Text className="text-white text-center font-bold text-lg">
              Toggle Theme
            </Text>
          </TouchableOpacity>
        </View>
        
        {/* Implementation details label */}
        <View className="mt-10">
          <Text className="text-gray-400 dark:text-gray-600 text-xs text-center italic">
            NativeWind v4 + darkMode: "class"
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
