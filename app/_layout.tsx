import { Slot } from "expo-router";

// Import the global CSS file for NativeWind
import "../global.css";

/**
 * Root Layout
 * This is the entry point for Expo Router.
 * We import global.css here so that NativeWind styles are applied globally.
 */
export default function RootLayout() {
  return <Slot />;
}
