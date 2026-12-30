import React from "react";
import { View, Image, Pressable, Text } from "react-native";
import { Button, Input, Txt, Badge } from "../atoms";
import { Recipe, Category } from "@/types";
import { useTheme } from "@/theme";
import { recipeImage, categoryImage } from "@/utils/images";
export function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (s: string) => void;
}) {
  return (
    <Input
      value={value}
      onChangeText={onChange}
      placeholder="Chercher une recette ou un ingrédient"
    />
  );
}
export function RecipeCard({
  recipe,
  onPress,
}: {
  recipe: Recipe;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{
        backgroundColor: colors.surface,
        borderRadius: 18,
        overflow: "hidden",
        marginBottom: 14,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <Image
        source={recipeImage(recipe)}
        resizeMode="cover"
        style={{ height: 185, width: "100%" }}
      />
      <View style={{ padding: 14, gap: 8 }}>
        <Text style={{ fontSize: 20, fontWeight: "700", color: colors.text }}>
          {recipe.title}
        </Text>
        <Badge label={recipe.category} />
        <Text style={{ color: colors.muted, fontSize: 14 }}>
          {recipe.durationMin} min · {recipe.servings} pers. ·{" "}
          {recipe.difficulty}
        </Text>
        <Text style={{ color: colors.primary, fontWeight: "700" }}>
          Voir la recette ›
        </Text>
      </View>
    </Pressable>
  );
}
export function CategoryCard({
  category,
  onPress,
}: {
  category: Category;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const labels: Record<Category, string> = {
    plat: "Plats",
    entrée: "Entrées",
    dessert: "Desserts",
    soupe: "Soupes",
    snack: "Snacks",
  };
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 14,
        overflow: "hidden",
      }}
    >
      <Image
        source={categoryImage(category)}
        resizeMode="cover"
        style={{ width: "100%", height: 95 }}
      />
      <Text
        style={{
          color: colors.text,
          fontWeight: "700",
          textAlign: "center",
          padding: 10,
        }}
      >
        {labels[category]}
      </Text>
    </Pressable>
  );
}
export function RatingStars({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <View style={{ flexDirection: "row", gap: 8 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Pressable
          accessibilityLabel={`${n} étoiles`}
          key={n}
          onPress={() => onChange(n)}
        >
          <Text style={{ fontSize: 32, color: "#D49B28" }}>
            {n <= value ? "★" : "☆"}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
export function Options<T extends string>({
  values,
  value,
  onChange,
}: {
  values: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
      {values.map((v) => (
        <Button
          key={v}
          label={v}
          secondary={v !== value}
          onPress={() => onChange(v)}
        />
      ))}
    </View>
  );
}
