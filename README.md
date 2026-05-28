# Emmatech - Remote Chat App

A cross-platform React Native application for remote chat and TV control using Supabase backend.

## Features

- 🔐 **Authentication**: Secure login/signup with Supabase
- 💬 **Real-time Chat**: Send and receive messages in real-time
- 📺 **TV Remote Control**: Control TCL TVs and other devices via IP
- 📱 **Native Android App**: Built with React Native & Expo

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- EAS CLI: `npm install -g eas-cli`

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Emmanuel20code/emmatech-apk.git
   cd emmatech-apk
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Development

### Run on Web
```bash
npm run web
```

### Run on Android Device/Emulator
```bash
npm run android
```

### Start Expo Development Server
```bash
npm start
```

## Building APK

### Cloud Build (Recommended)
```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

The APK will be available on https://expo.dev

## Project Structure

```
emmatech-apk/
├── App.tsx                 # Main app component with navigation
├── app.json               # Expo configuration
├── package.json           # Project dependencies
├── eas.json              # EAS build configuration
├── lib/
│   └── supabase.ts       # Supabase client setup
└── screens/
    ├── AuthScreen.tsx    # Login/signup screen
    ├── ChatScreen.tsx    # Chat interface
    └── RemoteScreen.tsx  # TV remote control
```

## Configuration

### Supabase
Update your Supabase credentials in `lib/supabase.ts`

### Create Database Tables

In your Supabase console, run:

```sql
CREATE TABLE messages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  content TEXT NOT NULL,
  sender_id uuid NOT NULL REFERENCES auth.users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow users to read all messages" ON messages
  FOR SELECT USING (true);

CREATE POLICY "Allow users to insert their own messages" ON messages
  FOR INSERT WITH CHECK (auth.uid() = sender_id);
```

## License

MIT
