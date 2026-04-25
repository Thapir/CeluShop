import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

const STORE_LOCATIONS = [
  {
    id: '1',
    name: 'Tienda Centro',
    description: 'Paseo Ahumada 123, Santiago',
    coordinate: { latitude: -33.4378, longitude: -70.6504 },
  },
  {
    id: '2',
    name: 'Tienda Providencia',
    description: 'Av. Providencia 1234',
    coordinate: { latitude: -33.4233, longitude: -70.6109 },
  },
  {
    id: '3',
    name: 'Tienda Las Condes',
    description: 'Av. Apoquindo 4567',
    coordinate: { latitude: -33.4084, longitude: -70.5681 },
  },
];

const INITIAL_REGION: Region = {
  latitude: -33.4378,
  longitude: -70.6504,
  latitudeDelta: 0.12,
  longitudeDelta: 0.12,
};

export function MapScreen() {
  const [selectedStore, setSelectedStore] = useState<(typeof STORE_LOCATIONS)[0] | null>(null);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={INITIAL_REGION}
        showsUserLocation
        showsMyLocationButton
      >
        {STORE_LOCATIONS.map((store) => (
          <Marker
            key={store.id}
            coordinate={store.coordinate}
            title={store.name}
            description={store.description}
            onPress={() => setSelectedStore(store)}
          />
        ))}
      </MapView>

      {selectedStore && (
        <View style={styles.storeCard}>
          <Text style={styles.storeName}>{selectedStore.name}</Text>
          <Text style={styles.storeAddress}>{selectedStore.description}</Text>
          <Pressable style={styles.directionsButton}>
            <Text style={styles.directionsText}>Cómo llegar pa' allá</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  storeCard: {
    position: 'absolute',
    bottom: SPACING.lg,
    left: SPACING.md,
    right: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  storeName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  storeAddress: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  directionsButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  directionsText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: FONT_SIZES.sm,
  },
});
