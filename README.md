# CampusStore

A campus-essentials browsing app built with Expo and React Native for the React Native course. It grows over five assignments in this one repository.

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator, `i` for an iOS simulator, or `w` for the browser.

## Assignment 1: Home screen (static)

- `SafeAreaView` wraps the screen.
- Header with the app name, the tagline "Ready for your next class" and the campus location in one horizontal row (`flexDirection: 'row'`).
- Search `TextInput` with a placeholder (not controlled yet).
- `ScrollView` with the "Shop by Category" title and intro text.
- All styles come from `StyleSheet.create`, and all text is inside `Text`.

![Home](docs/screenshots/a1-home.png)
