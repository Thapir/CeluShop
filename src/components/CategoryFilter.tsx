import React from 'react';
import { ScrollView, Text, StyleSheet, Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Category } from '../types';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

interface Props {
  categories: Category[];
  selected: string | null;
  onSelect: (categoryId: string | null) => void;
}

function CategoryChip({
  category,
  isSelected,
  onPress,
}: {
  category: { id: string; name: string; icon: string };
  isSelected: boolean;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        style={[styles.chip, isSelected && styles.chipSelected]}
        onPressIn={() => { scale.value = withSpring(0.93); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        onPress={onPress}
      >
        <Text style={styles.chipIcon}>{category.icon}</Text>
        <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
          {category.name}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

export function CategoryFilter({ categories, selected, onSelect }: Props) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <CategoryChip
          category={{ id: 'all', name: 'Todos', icon: '🏪' }}
          isSelected={selected === null}
          onPress={() => onSelect(null)}
        />
        {categories.map((cat) => (
          <CategoryChip
            key={cat.id}
            category={cat}
            isSelected={selected === cat.id}
            onPress={() => onSelect(cat.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    height: 56,
  },
  container: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
    alignItems: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipIcon: {
    fontSize: 16,
    marginRight: SPACING.xs,
  },
  chipText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: '#FFF',
  },
});
