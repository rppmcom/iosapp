# RPPM Mobile App

React Native mobile application for **RPPM — Real Property Portfolio Management**, a Miami-based luxury real estate firm.

## Features

- **Property Listings** — Browse and search properties for sale and rent with filtering
- **Property Detail** — Full property info, features, photos placeholder, and agent contact
- **Agent Profiles** — Meet the team with bios, specialties, and performance stats
- **Agent Detail** — Full agent profile with direct call/email and their current listings
- **Mortgage Calculator** — Estimate monthly payments with loan breakdown visualization
- **Contact / Inquiry Form** — Submit inquiries with inquiry type and preferred agent selection

## Tech Stack

- React Native 0.73
- TypeScript
- React Navigation (Bottom Tabs + Native Stack)
- React Native Safe Area Context

## Project Structure

```
src/
├── navigation/
│   └── AppNavigator.tsx     # Bottom tab + stack navigation
├── screens/
│   ├── HomeScreen.tsx
│   ├── PropertyListingsScreen.tsx
│   ├── PropertyDetailScreen.tsx
│   ├── AgentsScreen.tsx
│   ├── AgentDetailScreen.tsx
│   ├── ContactScreen.tsx
│   └── MortgageCalculatorScreen.tsx
├── components/
│   ├── PropertyCard.tsx
│   └── AgentCard.tsx
├── data/
│   ├── properties.ts        # Mock property listings
│   └── agents.ts            # Mock agent profiles
└── theme/
    └── colors.ts            # Brand color palette
```

## Getting Started

```bash
npm install
npx react-native run-ios
# or
npx react-native run-android
```
