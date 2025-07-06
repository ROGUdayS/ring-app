# Ring App

A React Native application with Firebase authentication supporting both email/password and Google Sign-In, built with Expo and EAS.

## Features

- 🔐 Firebase Authentication
- 📧 Email/Password Sign-In
- 🔍 Google Sign-In
- 📱 User Registration
- 🔒 Password Reset
- 🚀 EAS Build Support
- 📱 iOS and Android Compatible

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- EAS CLI (`npm install -g eas-cli`)
- Firebase project
- Google Cloud Console project (for Google Sign-In)

## Setup Instructions

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable Authentication and configure sign-in methods:
   - Email/Password
   - Google
4. Add your app to the Firebase project:
   - For iOS: Add iOS app with bundle ID `com.yourcompany.ringapp`
   - For Android: Add Android app with package name `com.yourcompany.ringapp`
5. Download configuration files:
   - `GoogleService-Info.plist` for iOS
   - `google-services.json` for Android
6. Place these files in the root directory of your project

### 2. Google Sign-In Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project (same as Firebase project)
3. Enable Google+ API
4. Go to Credentials and create OAuth 2.0 client IDs:
   - Web client (for Firebase)
   - iOS client (if building for iOS)
   - Android client (if building for Android)

### 3. Environment Configuration

1. Copy the `.env.local` file and fill in your Firebase configuration:

```env
# Firebase Configuration
FIREBASE_API_KEY=your_firebase_api_key_here
FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id_here
FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
FIREBASE_APP_ID=your_app_id_here

# Google Sign-In Configuration
GOOGLE_WEB_CLIENT_ID=your_google_web_client_id_here
GOOGLE_IOS_CLIENT_ID=your_google_ios_client_id_here
GOOGLE_ANDROID_CLIENT_ID=your_google_android_client_id_here
```

### 4. Installation

```bash
# Install dependencies
npm install

# Install EAS CLI globally (if not already installed)
npm install -g eas-cli

# Login to your Expo account
eas login
```

### 5. Development

```bash
# Start the development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android
```

### 6. Building with EAS

```bash
# Configure EAS (already done)
eas build:configure

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Build for both platforms
eas build --platform all
```

## Project Structure

```
ring-app/
├── src/
│   ├── config/
│   │   └── firebase.ts          # Firebase configuration
│   ├── contexts/
│   │   └── AuthContext.tsx      # Authentication context
│   ├── navigation/
│   │   └── AppNavigator.tsx     # Navigation configuration
│   └── screens/
│       ├── LoginScreen.tsx      # Login screen
│       ├── SignUpScreen.tsx     # Sign-up screen
│       ├── ForgotPasswordScreen.tsx # Password reset screen
│       └── HomeScreen.tsx       # Main app screen
├── types/
│   └── env.d.ts                 # Environment types
├── .env.local                   # Environment variables
├── app.json                     # Expo configuration
├── eas.json                     # EAS build configuration
└── package.json
```

## Key Dependencies

- `expo` - Expo framework
- `firebase` - Firebase SDK
- `@react-native-google-signin/google-signin` - Google Sign-In
- `@react-navigation/native` - Navigation
- `@react-navigation/stack` - Stack navigation
- `react-native-dotenv` - Environment variables
- `react-native-screens` - Native screens
- `react-native-safe-area-context` - Safe area handling

## Configuration Notes

### Bundle Identifiers

- iOS: `com.yourcompany.ringapp`
- Android: `com.yourcompany.ringapp`

**Important**: Update these bundle identifiers in `app.json` to match your Firebase project configuration.

### Google Services Files

Make sure to place the following files in your project root:

- `GoogleService-Info.plist` (iOS)
- `google-services.json` (Android)

### Environment Variables

All sensitive configuration is stored in `.env.local`. Never commit this file to version control.

## Troubleshooting

### Common Issues

1. **Google Sign-In not working**:

   - Ensure you have the correct client IDs in your `.env.local`
   - Verify that your bundle identifier matches your Firebase configuration

2. **Build errors**:

   - Make sure all dependencies are installed
   - Check that your Firebase configuration files are in the correct location

3. **Authentication errors**:
   - Verify your Firebase project settings
   - Check that authentication methods are enabled in Firebase Console

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
