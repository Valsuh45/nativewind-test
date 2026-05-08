# NativeWind Dark Mode Test

This is a minimal Expo application designed to test NativeWind v4 dark mode functionality in isolation.

## Tech Stack
- **Expo SDK 54**
- **Expo Router**
- **TypeScript**
- **NativeWind v4**
- **TailwindCSS**

## Dark Mode Implementation
This project uses `darkMode: "class"` in `tailwind.config.js`. 

### Why `darkMode: "class"`?
- **Manual Control**: Unlike "media" mode (which follows system settings), "class" mode allows the application to manually toggle the theme using state.
- **NativeWind Integration**: NativeWind's `useColorScheme` hook interacts with this mode to apply `dark:` utility classes instantly across the app.

## Project Structure
- `app/_layout.tsx`: Root layout that imports `global.css`.
- `app/index.tsx`: Main screen with the toggle logic and centered card.
- `tailwind.config.js`: Configuration for NativeWind and Tailwind.
- `babel.config.js`: Configured with `nativewind/babel` and `jsxImportSource`.
- `metro.config.js`: Integrated with `withNativeWind`.
- `global.css`: Tailwind directives.

## Setup Instructions

1. **Install Dependencies** (if not already installed):
   ```bash
   npm install
   ```

2. **Run the App**:
   ```bash
   npx expo start
   ```

3. **Test Dark Mode**:
   - Tap the **Toggle Theme** button on the screen.
   - Observe the background, card, and text colors changing instantly.
