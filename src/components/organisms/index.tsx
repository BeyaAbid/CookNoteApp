import React from "react";
import { FlatList, View } from "react-native";
import { Recipe, Status } from "@/types";
import { RecipeCard } from "../molecules";
import { Button, Busy, Txt } from "../atoms";
export function Header({
  title,
  onProfile,
}: {
  title: string;
  onProfile?: () => void;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingBottom: 8,
      }}
    >
      <Txt big>{title}</Txt>
      {onProfile && <Button label="Profil" secondary onPress={onProfile} />}
    </View>
  );
}
export function RecipeList({
  items,
  onOpen,
  status = "success",
  error = "",
  retry,
}: {
  items: Recipe[];
  onOpen: (id: string) => void;
  status?: Status;
  error?: string;
  retry?: () => void;
}) {
  if (status === "loading") return <Busy />;
  if (status === "error")
    return (
      <View style={{ gap: 10 }}>
        <Txt>{error}</Txt>
        {retry && <Button label="Réessayer" onPress={retry} />}
      </View>
    );
  return (
    <FlatList
      removeClippedSubviews={false}
      data={items}
      keyExtractor={(r) => r.id}
      renderItem={({ item }) => (
        <RecipeCard recipe={item} onPress={() => onOpen(item.id)} />
      )}
      ListEmptyComponent={<Txt>Aucune recette.</Txt>}
      keyboardShouldPersistTaps="handled"
    />
  );
}
