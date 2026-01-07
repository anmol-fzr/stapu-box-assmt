# StapuBox App - Authentication Flow

## Overview
This project implements a 3-screen React Native flow for mobile number login via OTP using Expo. It includes Send OTP, Verify OTP with auto-fill (Android), and Resend OTP functionality.

## Features
- **Send OTP**: Validate 10-digit mobile number and send OTP.
- **Verify OTP**: 
  - 4-digit input with auto-focus and auto-submit.
  - SMS Retriever API integration for Android (auto-read OTP).
  - Resend OTP with 60-second cooldown timer.
  - "Change Number" option.
- **Error Handling**: Visual feedback for validation errors and API failures.
- **Design**: Built with NativeWind for styling and supports dark mode.

## Setup & Run

1. **Install Dependencies**
   ```bash
   bun install
   ```

2. **Run on Android**
   ```bash
   npx expo run:android
   ```
   *Note: SMS Retriever functionality requires a real Android device or emulator with Google Play Services.*

## Project Structure
- `modules/auth`: Contains authentication screens (`LoginScreen`, `VerifyScreen`), hooks, and API definitions.
- `api/axios.ts`: Axios instance configuration.
- `store/store.ts`: Zustand store for user state.
