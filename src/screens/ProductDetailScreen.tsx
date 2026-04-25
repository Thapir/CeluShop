import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Pressable } from 'react-native';
import Animated, {
  FadeIn,
  SlideInUp,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
  runOnJS,
  FadeInUp,
  FadeOut,
} from 'react-native-reanimated';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';
import { formatCLP } from '../utils/format';

type Props = NativeStackScreenProps<any>;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ProductDetailScreen({ route }: Props) {
  const { product } = route.params as { product: Product };
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [showToast, setShowToast] = useState(false);
  const buttonScale = useSharedValue(1);

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const hideToast = () => setShowToast(false);

  const handleAdd = () => {
    if (product.stock === 0) return;
    addItem(product);
    buttonScale.value = withSequence(
      withTiming(0.92, { duration: 90 }),
      withSpring(1.06, { damping: 6 }),
      withSpring(1)
    );
    setShowToast(true);
    setTimeout(() => {
      runOnJS(hideToast)();
    }, 1400);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: SPACING.xl }}>
        <Animated.View entering={FadeIn.duration(400)}>
          <Image source={{ uri: product.image }} style={styles.image} />
        </Animated.View>
        <Animated.View style={styles.content} entering={SlideInUp.delay(200).duration(400)}>
          <View style={styles.titleRow}>
            <Text style={styles.name}>{product.name}</Text>
            <Pressable onPress={() => toggleFavorite(product.id)}>
              <Text style={styles.favoriteIcon}>
                {isFavorite(product.id) ? '❤️' : '🤍'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.price}>{formatCLP(product.price)}</Text>
            <Text style={styles.rating}>⭐ {product.rating}</Text>
          </View>

          <Text style={styles.stockText}>
            {product.stock > 0 ? `${product.stock} en stock` : 'Sin stock'}
          </Text>

          <Text style={styles.sectionTitle}>Descripción</Text>
          <Text style={styles.description}>{product.description}</Text>
        </Animated.View>
      </ScrollView>

      {showToast && (
        <Animated.View
          entering={FadeInUp.duration(220)}
          exiting={FadeOut.duration(220)}
          style={styles.toast}
        >
          <Text style={styles.toastText}>✅ Agregado al carro</Text>
        </Animated.View>
      )}

      <View style={styles.footer}>
        <AnimatedPressable
          style={[
            styles.addButton,
            product.stock === 0 && styles.addButtonDisabled,
            buttonAnimatedStyle,
          ]}
          onPress={handleAdd}
          disabled={product.stock === 0}
        >
          <Text style={styles.addButtonText}>
            {product.stock > 0 ? 'Agregar al carro' : 'Sin stock'}
          </Text>
        </AnimatedPressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: COLORS.border,
  },
  content: {
    padding: SPACING.lg,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    flex: 1,
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    marginRight: SPACING.md,
  },
  favoriteIcon: {
    fontSize: 24,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  price: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  rating: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  stockText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.success,
    marginTop: SPACING.sm,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  footer: {
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: COLORS.disabled,
  },
  addButtonText: {
    color: '#FFF',
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
  },
  toast: {
    position: 'absolute',
    bottom: 90,
    alignSelf: 'center',
    backgroundColor: COLORS.text,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  toastText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: FONT_SIZES.sm,
  },
});
