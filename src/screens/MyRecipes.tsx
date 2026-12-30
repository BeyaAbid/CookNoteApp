import { useFocusEffect } from "@react-navigation/native";
import { takeCameraResult } from "@/utils/cameraResult";
import React, { useState, useEffect, useCallback } from "react";
import { Alert, Image, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MyParams, RootParams } from "@/navigation/types";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useUid, usePersonal, useAllRecipes, EMPTY_IDS } from "@/hooks";
import { useRecipesStore } from "@/store/useRecipesStore";
import { useFavoritesStore } from "@/store/useFavoritesStore";
import {
  categories,
  difficulties,
  Category,
  Difficulty,
  RecipeDraft,
} from "@/types";
import { AppLayout } from "@/components/templates/AppLayout";
import { Button, Input, Txt } from "@/components/atoms";
import { Options, RecipeCard } from "@/components/molecules";
import { validateRecipe } from "@/utils/validators";
import { pickPhoto } from "@/utils/photos";
export function MyRecipes({
  navigation,
}: NativeStackScreenProps<MyParams, "MyRecipes">) {
  const uid = useUid(),
    personal = usePersonal(),
    all = useAllRecipes(),
    ids = useFavoritesStore((s) => s.byUser[uid] ?? EMPTY_IDS),
    remove = useRecipesStore((s) => s.remove),
    toggle = useFavoritesStore((s) => s.toggle);
  const [segment, setSegment] = useState<"Favoris" | "Créées par moi">(
    "Favoris",
  );
  const items =
    segment === "Favoris" ? all.filter((r) => ids.includes(r.id)) : personal;
  return (
    <AppLayout>
      <Txt big>Mes recettes</Txt>
      <Options
        values={["Favoris", "Créées par moi"]}
        value={segment}
        onChange={setSegment}
      />
      <Button
        label="+ Nouvelle recette"
        onPress={() => navigation.navigate("RecipeForm")}
      />
      {!items.length && <Txt>Aucune recette pour le moment.</Txt>}
      {items.map((r) => (
        <View key={r.id}>
          <RecipeCard
            recipe={r}
            onPress={() => navigation.navigate("Detail", { id: r.id })}
          />
          {segment === "Créées par moi" && (
            <View style={{ flexDirection: "row", gap: 8, marginBottom: 14 }}>
              <Button
                secondary
                label="Modifier"
                onPress={() => navigation.navigate("RecipeForm", { id: r.id })}
              />
              <Button
                secondary
                label="Supprimer"
                onPress={() =>
                  Alert.alert("Supprimer ?", r.title, [
                    { text: "Annuler" },
                    {
                      text: "Supprimer",
                      style: "destructive",
                      onPress: () => {
                        remove(uid, r.id);
                        if (ids.includes(r.id)) toggle(uid, r.id);
                      },
                    },
                  ])
                }
              />
            </View>
          )}
        </View>
      ))}
    </AppLayout>
  );
}
type Row = { name: string; quantity: string; unit: string };
export function RecipeForm({
  route,
  navigation,
}: NativeStackScreenProps<MyParams, "RecipeForm">) {
  const root = useNavigation<NavigationProp<RootParams>>(),
    uid = useUid(),
    personal = usePersonal(),
    existing = personal.find((r) => r.id === route.params?.id),
    save = useRecipesStore((s) => s.save);
  const [title, setTitle] = useState(existing?.title ?? ""),
    [category, setCategory] = useState<Category>(existing?.category ?? "plat"),
    [difficulty, setDifficulty] = useState<Difficulty>(
      existing?.difficulty ?? "facile",
    ),
    [duration, setDuration] = useState(String(existing?.durationMin ?? 20)),
    [servings, setServings] = useState(String(existing?.servings ?? 2)),
    [image, setImage] = useState(existing?.image ?? ""),
    [rows, setRows] = useState<Row[]>(
      existing?.ingredients.map((i) => ({
        ...i,
        quantity: String(i.quantity),
      })) ?? [{ name: "", quantity: "", unit: "g" }],
    ),
    [steps, setSteps] = useState(existing?.steps ?? [""]),
    [error, setError] = useState("");
  useFocusEffect(
    useCallback(() => {
      const r = takeCameraResult("recipe");
      if (r?.photo) setImage(r.photo);
    }, []),
  );
  useEffect(() => {
    if (route.params?.photo) {
      setImage(route.params.photo);
      navigation.setParams({ photo: undefined });
    }
  }, [route.params?.photo, navigation]);
  const update = (n: number, key: keyof Row, value: string) =>
    setRows((a) => a.map((r, i) => (i === n ? { ...r, [key]: value } : r)));
  const submit = () => {
    const draft: RecipeDraft = {
      title,
      category,
      difficulty,
      durationMin: Number(duration),
      servings: Number(servings),
      image,
      ingredients: rows.map((r) => ({
        ...r,
        quantity: Number(r.quantity.replace(",", ".")),
      })),
      steps,
    };
    const e = validateRecipe(draft);
    setError(e);
    if (e) return;
    save(uid, draft, existing?.id);
    navigation.goBack();
  };
  return (
    <AppLayout>
      <Txt big>{existing ? "Modifier" : "Créer une recette"}</Txt>
      <Input placeholder="Titre" value={title} onChangeText={setTitle} />
      <Txt>Catégorie</Txt>
      <Options values={categories} value={category} onChange={setCategory} />
      <Txt>Difficulté</Txt>
      <Options
        values={difficulties}
        value={difficulty}
        onChange={setDifficulty}
      />
      <Input
        placeholder="Durée en minutes"
        keyboardType="number-pad"
        inputMode="numeric"
        value={duration}
        onChangeText={setDuration}
      />
      <Input
        placeholder="Personnes"
        keyboardType="number-pad"
        inputMode="numeric"
        value={servings}
        onChangeText={setServings}
      />
      {image ? (
        <Image
          source={{ uri: image }}
          style={{ height: 180, borderRadius: 12 }}
        />
      ) : null}
      <Button
        secondary
        label="Prendre une photo"
        onPress={() =>
          root.navigate("Camera", { mode: "photo", target: "recipe" })
        }
      />
      <Button
        secondary
        label="Galerie"
        onPress={() =>
          void pickPhoto()
            .then((v) => {
              if (v) setImage(v);
            })
            .catch((e) => setError(String(e)))
        }
      />
      <Txt big>Ingrédients</Txt>
      {rows.map((r, n) => (
        <View key={n} style={{ gap: 6 }}>
          <Input
            placeholder="Nom"
            value={r.name}
            onChangeText={(v) => update(n, "name", v)}
          />
          <Input
            placeholder="Quantité"
            keyboardType="decimal-pad"
            inputMode="decimal"
            value={r.quantity}
            onChangeText={(v) =>
              update(n, "quantity", v.replace(/[^0-9.,]/g, ""))
            }
          />
          <Input
            placeholder="Unité"
            value={r.unit}
            onChangeText={(v) => update(n, "unit", v)}
          />
          <Button
            secondary
            label="Retirer"
            onPress={() => setRows((a) => a.filter((_, i) => i !== n))}
          />
        </View>
      ))}
      <Button
        secondary
        label="+ Ingrédient"
        onPress={() =>
          setRows((a) => [...a, { name: "", quantity: "", unit: "g" }])
        }
      />
      <Txt big>Étapes</Txt>
      {steps.map((s, n) => (
        <View key={n} style={{ gap: 6 }}>
          <Input
            multiline
            placeholder={`Étape ${n + 1}`}
            value={s}
            onChangeText={(v) =>
              setSteps((a) => a.map((x, i) => (i === n ? v : x)))
            }
          />
          <Button
            secondary
            label="Retirer"
            onPress={() => setSteps((a) => a.filter((_, i) => i !== n))}
          />
        </View>
      ))}
      <Button
        secondary
        label="+ Étape"
        onPress={() => setSteps((a) => [...a, ""])}
      />
      {error ? <Txt>{error}</Txt> : null}
      <Button label="Enregistrer" onPress={submit} />
    </AppLayout>
  );
}
