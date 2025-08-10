import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { FAB, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Geolocation from 'react-native-geolocation-service';

import { WC, RootStackParamList, Location } from '../types';
import { StorageService } from '../services/storage';
import { colors } from '../constants/theme';

type MapScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Map'>;

const MapScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<MapScreenNavigationProp>();

  const [wcs, setWCs] = useState<WC[]>([]);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [region, setRegion] = useState<Region>({
    latitude: 46.0569, // Ljubljana coordinates
    longitude: 14.5058,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  });

  useEffect(() => {
    loadWCs();
    requestLocationPermission();
  }, []);

  const loadWCs = async () => {
    try {
      const wcData = await StorageService.getWCs();
      setWCs(wcData);
    } catch (error) {
      console.error('Error loading WCs:', error);
      Alert.alert(t('common.error'), t('map.loading'));
    } finally {
      setLoading(false);
    }
  };

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app needs access to location to show nearby toilets',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        getCurrentLocation();
      }
    } else {
      getCurrentLocation();
    }
  };

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ latitude, longitude });
        setRegion({
          latitude,
          longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        });
      },
      (error) => {
        console.log('Location error:', error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  const onMarkerPress = (wc: WC) => {
    navigation.navigate('WCDetails', { wcId: wc.id });
  };

  const onAddWCPress = () => {
    navigation.navigate('AddWC');
  };

  const refreshWCs = () => {
    loadWCs();
  };

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', refreshWCs);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {wcs.map((wc) => (
          <Marker
            key={wc.id}
            coordinate={{
              latitude: wc.latitude,
              longitude: wc.longitude,
            }}
            title={wc.name}
            description={`${t('wcDetails.rating')}: ${wc.rating.toFixed(1)}/5`}
            onPress={() => onMarkerPress(wc)}
            pinColor={colors.darkBlue}
          />
        ))}
      </MapView>

      {loading && (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>{t('map.loading')}</Text>
        </View>
      )}

      {!loading && wcs.length === 0 && (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>{t('map.noWCs')}</Text>
        </View>
      )}

      <FAB
        style={styles.fab}
        icon="plus"
        mode="elevated"
        onPress={onAddWCPress}
        label={t('addWC.title')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
    margin: 16,
    borderRadius: 8,
    elevation: 4,
  },
  loadingText: {
    fontSize: 16,
    color: colors.darkBlue,
  },
  noDataContainer: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
    margin: 16,
    borderRadius: 8,
    elevation: 4,
  },
  noDataText: {
    fontSize: 16,
    color: colors.gray,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: colors.darkBlue,
  },
});

export default MapScreen;