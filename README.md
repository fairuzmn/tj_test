

# TransJakarta Test (MBTA API Demo)

A React Native application for tracking live vehicle data, built as a take-home project.  
The app consumes the MBTA API and provides real-time vehicle visualization, filtering, and detail inspection.

---

## Tech Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Core** | React Native 0.79 + TS | Cross-platform native architecture |
| **Navigation** | React Navigation v7 | Type-safe, fluid screen transitions |
| **Data & Networking** | Axios + Chucker | Robust API client with in-app debugging |
| **UI & Motion** | Reanimated + Gorhom Bottom Sheet | 60 FPS gesture-driven interfaces |
| **Map** | React Native Leaflet | Interactive, lightweight tile-map visualization |
| **Optimization** | Shopify FlashList | Recycle-backed UI for butter-smooth infinite scrolling |

---

## Architecture Overview

The codebase is structured around a **Feature-First Architecture**, ensuring high scalability, isolated testing, and strict separation of concerns.

```text
src/
├── components/         # Global UI components (Buttons, Cards, Layouts)
├── core/
│   ├── api/            # Axios client configuration & base interceptors
│   ├── constants/      # Design system (Colors, Typography, Spacing)
│   └── utils/          # Global formatting engines & pure helpers
├── features/           # Feature-driven modules
│   └── vehicles/       # Isolated Vehicle Feature
│       ├── api/        # Endpoints & data-fetching logic
│       ├── components/ # Sub-components unique to vehicle UI
│       ├── hooks/      # State machines & business logic (useVehicleFilter, etc.)
│       ├── screens/    # Feature entry points (VehicleListScreen, VehicleDetailScreen)
│       └── types/      # Domain-specific TypeScript declarations
└── navigation/         # Type-safe Root & Stack Navigators

```


## Features

### Vehicle Tracking
- Live vehicle list from MBTA API
- Infinite scroll pagination
- Pull-to-refresh support
- Vehicle status indicators (revenue, occupancy, etc.)

### Filtering System
- Filter vehicles by:
  - Routes
  - Trips
- Multi-select filtering
- Active filter counter badge
- Persistent UI state (hooks-based)

### Vehicle Details
- Full vehicle metadata view
- Interactive map with Leaflet
- GPS coordinates
- Status, route, trip, and telemetry information
- Structured attribute breakdown

### Developer Tools
- Chucker interceptor integration for API debugging

---

## Getting Started

### 0. Environment
Node.js: ``v24.16.0``

Yarn ``v1.22.22``

CocoaPods: ``1.16.2`` (For iOS builds)

JDK : ``OpenJDK 21`` (Required for Android Gradle builds)

### 1. Clone & Bootstrap

```bash
yarn install

```

### 2. Ignition (Start Metro)

```bash
yarn start

```

### 3. Deploy to Device

```bash
# For iOS Simulation (Requires macOS & Xcode)
yarn run ios

# For Android Simulation (Requires Android Studio & Emulator)
yarn run android

```

---
## Previews

<table>
<thead>
  <tr>
    <th></th>
    <th>Android</th>
    <th>iOS</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left">Home Screen</td>
    <td align="center">
      <image alt="" src="https://raw.githubusercontent.com/fairuzmn/tj_test/main/previews/android/HomeScreen.png" height=500/>
    </td>
    <td align="center">
      <image alt="" src="https://raw.githubusercontent.com/fairuzmn/tj_test/main/previews/ios/HomeScreen.png" height=500/>
    </td>
  </tr>
  <tr>
    <td align="left">Detail Screen</td>
    <td align="center">
      <image alt="" src="https://raw.githubusercontent.com/fairuzmn/tj_test/main/previews/android/DetailScreen.png" height=500/>
    </td>
    <td align="center">
      <image alt="" src="https://raw.githubusercontent.com/fairuzmn/tj_test/main/previews/ios/DetailScreen.png" height=500/>
    </td>
  </tr>
  <tr>
    <td align="left">Filter Screen</td>
    <td align="center">
      <image alt="" src="https://raw.githubusercontent.com/fairuzmn/tj_test/main/previews/android/FilterScreen.png" height=500/>
    </td>
    <td align="center">
      <image alt="" src="https://raw.githubusercontent.com/fairuzmn/tj_test/main/previews/ios/FilterScreen.png" height=500/>
    </td>
  </tr>
  <tr>
    <td align="left">Download APK</td>
    <td align="center" colspan=2>
      <image alt="" src="https://raw.githubusercontent.com/fairuzmn/tj_test/main/previews/qr-download.png"/>
    </td>
  </tr>
</tbody>
</table>
