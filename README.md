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

## Assignment 2: Interactive home and data-driven categories

- The search box is controlled by `searchQuery` state (`value` + `onChangeText`).
- A Clear button shows only while the box has text.
- "Searching for: ..." shows only when the trimmed text is not empty. Nothing is filtered yet.
- `src/data/categories.ts` exports the `Category` type and six campus categories.
- `src/components/CategoryCard.tsx` takes `category` and an `onPress` callback and shows the image and name inside a `Pressable`.
- Home renders the cards with `categories.map` (key = `category.id`) in a two-column grid using `flexWrap`.
- Tapping a card shows an `Alert` with that category's name.

![Home with categories](docs/screenshots/a2-home-grid.png)
