import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import {
  TextInput,
  Button,
  Text,
  Card,
  IconButton,
  ActivityIndicator,
} from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { launchImageLibrary, launchCamera, ImagePickerResponse } from 'react-native-image-picker';
import StarRating from 'react-native-star-rating-widget';
import Geolocation from 'react-native-geolocation-service';

import { RootStackParamList, Location, WC } from '../types';
import { StorageService } from '../services/storage';
import { colors } from '../constants/theme';

type AddWCScreenNavigationProp = StackNavigationProp<RootStackParamList, 'AddWC'>;

const AddWCScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<AddWCScreenNavigationProp>();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState(3);
  const [location, setLocation] = useState<Location | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    setGettingLocation(true);
    
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        setGettingLocation(false);
        return;
      }
    }

    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        setGettingLocation(false);
      },
      (error) => {
        console.log('Location error:', error);
        setGettingLocation(false);
        Alert.alert(
          t('common.error'),
          'Could not get current location. Please try again.'
        );
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  const selectImage = () => {
    Alert.alert(
      t('addWC.photo'),
      'Choose an option',
      [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('addWC.takePhoto'), onPress: openCamera },
        { text: t('addWC.selectPhoto'), onPress: openGallery },
      ]
    );
  };

  const openCamera = () => {
    launchCamera(
      {
        mediaType: 'photo',
        quality: 0.8,
        maxWidth: 800,
        maxHeight: 800,
      },
      handleImageResponse
    );
  };

  const openGallery = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
        maxWidth: 800,
        maxHeight: 800,
      },
      handleImageResponse
    );
  };

  const handleImageResponse = (response: ImagePickerResponse) => {
    if (response.didCancel || response.errorMessage) {
      return;
    }

    if (response.assets && response.assets[0]) {
      setImage(response.assets[0].uri || null);
    }
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert(t('common.error'), t('addWC.nameRequired'));
      return;
    }

    if (!location) {
      Alert.alert(t('common.error'), t('addWC.locationRequired'));
      return;
    }

    setLoading(true);

    try {
      const newWC: WC = {
        id: Date.now().toString(),
        name: name.trim(),
        description: description.trim() || undefined,
        rating,
        latitude: location.latitude,
        longitude: location.longitude,
        image: image || undefined,
        createdAt: new Date(),
      };

      await StorageService.saveWC(newWC);
      
      Alert.alert(
        t('common.success'),
        t('addWC.success'),
        [
          {
            text: t('common.ok'),
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      console.error('Error saving WC:', error);
      Alert.alert(t('common.error'), t('addWC.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall" style={styles.title}>
            {t('addWC.title')}
          </Text>

          <TextInput
            label={t('addWC.name')}
            value={name}
            onChangeText={setName}
            mode="outlined"
            style={styles.input}
            placeholder={t('addWC.namePlaceholder')}
          />

          <TextInput
            label={t('addWC.description')}
            value={description}
            onChangeText={setDescription}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.input}
            placeholder={t('addWC.descriptionPlaceholder')}
          />

          <View style={styles.ratingContainer}>
            <Text variant="titleMedium" style={styles.ratingLabel}>
              {t('addWC.rating')}
            </Text>
            <StarRating
              rating={rating}
              onChange={setRating}
              starSize={30}
              color={colors.darkBlue}
              starStyle={styles.star}
            />
          </View>

          <View style={styles.locationContainer}>
            <Text variant="titleMedium" style={styles.locationLabel}>
              {t('addWC.location')}
            </Text>
            {gettingLocation ? (
              <View style={styles.locationStatus}>
                <ActivityIndicator size="small" color={colors.darkBlue} />
                <Text style={styles.locationText}>Getting location...</Text>
              </View>
            ) : location ? (
              <View style={styles.locationStatus}>
                <Text style={styles.locationText}>
                  {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                </Text>
                <IconButton
                  icon="refresh"
                  size={20}
                  onPress={getCurrentLocation}
                />
              </View>
            ) : (
              <Button mode="outlined" onPress={getCurrentLocation}>
                {t('addWC.currentLocation')}
              </Button>
            )}
          </View>

          <View style={styles.photoContainer}>
            <Text variant="titleMedium" style={styles.photoLabel}>
              {t('addWC.photo')}
            </Text>
            {image ? (
              <View style={styles.imageContainer}>
                <Image source={{ uri: image }} style={styles.image} />
                <IconButton
                  icon="close"
                  size={20}
                  onPress={() => setImage(null)}
                  style={styles.removeImageButton}
                />
              </View>
            ) : (
              <Button mode="outlined" onPress={selectImage} icon="camera">
                {t('addWC.selectPhoto')}
              </Button>
            )}
          </View>

          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
            style={styles.submitButton}
          >
            {t('addWC.submit')}
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: colors.white,
  },
  title: {
    marginBottom: 16,
    color: colors.darkBlue,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
  },
  ratingContainer: {
    marginBottom: 16,
  },
  ratingLabel: {
    marginBottom: 8,
    color: colors.darkBlue,
  },
  star: {
    marginHorizontal: 2,
  },
  locationContainer: {
    marginBottom: 16,
  },
  locationLabel: {
    marginBottom: 8,
    color: colors.darkBlue,
  },
  locationStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationText: {
    flex: 1,
    color: colors.gray,
  },
  photoContainer: {
    marginBottom: 24,
  },
  photoLabel: {
    marginBottom: 8,
    color: colors.darkBlue,
  },
  imageContainer: {
    position: 'relative',
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: '25%',
    backgroundColor: colors.error,
  },
  submitButton: {
    backgroundColor: colors.darkBlue,
  },
});

export default AddWCScreen;