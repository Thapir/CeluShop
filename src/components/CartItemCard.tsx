import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
  SlideOutLeft,
  Layout,
} from 'react-native-reanimated';
import { CartItem } from '../types';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';
import { formatCLP } from '../utils/format';

interface Props {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export function CartItemCard({ item, onUpdateQuantity, onRemove }: Props) {
  const translateX = useSharedValue(0);
  const itemHeight = useSharedValue<number | undefined>(undefined);
  const opacity = useSharedValue(1);

  const triggerRemove = () => {
    opacity.value = withTiming(0, { duration: 200 });
    translateX.value = withTiming(-500, { duration: 250 }, (finished) => {
      if (finished) runOnJS(onRemove)();
    });
  };

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationX < 0) {
        translateX.value = Math.max(e.translationX, -150);
      }
    })
    .onEnd(() => {
      if (translateX.value < -80) {
        runOnJS(triggerRemove)();
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={styles.wrapper}
      exiting={SlideOutLeft.duration(250)}
      layout={Layout.springify()}
    >
      <View style={styles.deleteBackground}>
        <Text style={styles.deleteText}>Eliminar</Text>
      </View>
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.container, animatedStyle]}>
          <Image source={{ uri: item.product.image }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name} numberOfLines={1}>
              {item.product.name}
            </Text>
            <Text style={styles.price}>{formatCLP(item.product.price * item.quantity)}</Text>
            <View style={styles.quantityRow}>
              <Pressable
                style={styles.quantityButton}
                onPress={() => onUpdateQuantity(item.quantity - 1)}
              >
                <Text style={styles.quantityButtonText}>-</Text>
              </Pressable>
              <Text style={styles.quantity}>{item.quantity}</Text>
              <Pressable
                style={styles.quantityButton}
                onPress={() => onUpdateQuantity(item.quantity + 1)}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </Pressable>
              <Pressable style={styles.removeButton} onPress={triggerRemove}>
                <Text style={styles.removeIcon}>🗑️</Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  deleteBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.error,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
  },
  deleteText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: FONT_SIZES.sm,
  },
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.sm,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.border,
  },
  info: {
    flex: 1,
    marginLeft: SPACING.md,
    justifyContent: 'center',
  },
  name: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  price: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.primary,
    marginVertical: SPACING.xs,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  quantity: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    marginHorizontal: SPACING.md,
    color: COLORS.text,
  },
  removeButton: {
    marginLeft: 'auto',
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeIcon: {
    fontSize: 18,
  },
});
