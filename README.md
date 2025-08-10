# WC Locator / WC Lokator

A React Native mobile application for finding and rating public toilets. Users can discover nearby restrooms, add new locations, rate facilities, and share experiences through comments.

## Features

### 🗺️ Interactive Map
- View nearby toilets on an interactive map
- Blue markers indicate toilet locations
- User location tracking with permission management
- Tap markers to view detailed information

### ➕ Add New Toilets
- Simple form to add new toilet locations
- Auto-detect current location or manually select
- Rate facilities from 1-5 stars
- Upload photos from camera or gallery
- Add descriptions for better context

### ⭐ Rating & Reviews
- Star-based rating system (1-5 stars)
- Average ratings calculated from all reviews
- Individual comment ratings
- Sort reviews by date

### 💬 Comments System
- Add detailed comments and experiences
- Rate individual visits
- View all comments for each toilet
- Anonymous user system (can be extended for user accounts)

### 🌍 Multilingual Support
- **English** and **Slovenian** language support
- Automatic language detection based on device settings
- Easy switching between languages

### 🎨 Modern UI Design
- Material Design 3 components
- Sea-themed color scheme (dark blue, light cyan)
- Custom 3D toilet bowl logo
- Responsive design for different screen sizes

## Technical Stack

- **Framework**: React Native 0.72.6
- **Language**: TypeScript
- **Navigation**: React Navigation 6
- **UI Components**: React Native Paper (Material Design 3)
- **Maps**: React Native Maps
- **Internationalization**: react-i18next
- **Storage**: AsyncStorage
- **State Management**: React Hooks
- **Image Handling**: React Native Image Picker
- **Location Services**: React Native Geolocation Service

## Installation

### Prerequisites
- Node.js (>=16)
- React Native development environment
- Android Studio (for Android)
- Xcode (for iOS, macOS only)

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wc-locator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Android Permissions**
   The app requires location and camera permissions. These are handled automatically through the app's permission system.

### Running the App

**For Android:**
```bash
npm run android
```

**For iOS:**
```bash
npm run ios
```

**Metro Bundler:**
```bash
npm start
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Logo.tsx        # 3D toilet bowl logo
├── constants/          # App constants
│   └── theme.ts        # Material Design theme and colors
├── i18n/               # Internationalization
│   ├── index.ts        # i18n configuration
│   └── locales/        # Translation files
│       ├── en.json     # English translations
│       └── sl.json     # Slovenian translations
├── navigation/         # Navigation configuration
│   └── AppNavigator.tsx # Main navigation stack
├── screens/            # App screens
│   ├── MapScreen.tsx           # Main map view
│   ├── AddWCScreen.tsx         # Add new toilet form
│   ├── WCDetailsScreen.tsx     # Toilet details and comments
│   └── CommentsScreen.tsx      # Comments management
├── services/           # Data services
│   └── storage.ts      # AsyncStorage service
├── types/              # TypeScript interfaces
│   └── index.ts        # App-wide type definitions
└── App.tsx             # Main app component
```

## Key Features Implementation

### Data Storage
- Uses AsyncStorage for local data persistence
- Automatic sample data initialization
- Real-time rating calculation based on comments

### Location Services
- Automatic permission handling for Android and iOS
- Current location detection for adding new toilets
- Integration with device's maps app for directions

### Image Management
- Camera and gallery integration
- Image compression and resizing
- Local storage of image URIs

### Rating System
- Individual toilet ratings
- Comment-based rating updates
- Visual star rating components

### Internationalization
- Device language detection
- Fallback to English for unsupported languages
- Comprehensive translation coverage

## Sample Data

The app includes sample toilet locations in Ljubljana, Slovenia:
- Central Mall Toilet (City center)
- Park Public Restroom (Tivoli Park)
- Train Station WC (Ljubljana railway station)

## Permissions

### Android
- `ACCESS_FINE_LOCATION` - For finding nearby toilets and current location
- `CAMERA` - For taking photos of toilets
- `READ_EXTERNAL_STORAGE` - For selecting photos from gallery

### iOS
- Location Services - For nearby toilet discovery
- Camera Access - For toilet photography
- Photo Library Access - For image selection

## Future Enhancements

- User authentication and profiles
- Offline map caching
- Push notifications for nearby facilities
- Social features (favorites, sharing)
- Advanced filtering (accessibility, cleanliness ratings)
- Integration with public toilet APIs
- Real-time availability status

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, feature requests, or questions, please open an issue in the repository.

---

**Built with ❤️ for the community**