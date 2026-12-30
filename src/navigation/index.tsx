import React from "react";
import { Image, ImageSourcePropType } from "react-native";
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
  NavigationProp,
  useNavigation,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  RootParams,
  AuthParams,
  DiscoverParams,
  MyParams,
  JournalParams,
  TabParams,
} from "./types";
import { Login, Register } from "@/screens/Auth";
import { Discover, CategoryScreen, RecipeDetail } from "@/screens/Discover";
import { MyRecipes, RecipeForm } from "@/screens/MyRecipes";
import { Shopping } from "@/screens/Shopping";
import { Journal, JournalForm, JournalDetail } from "@/screens/Journal";
import { Profile } from "@/screens/Profile";
import { CameraScreen } from "@/screens/Camera";
import { useAuthStore } from "@/store/useAuthStore";
import { useTheme } from "@/theme";
import { Button } from "@/components/atoms";
const Root = createNativeStackNavigator<RootParams>(),
  Auth = createNativeStackNavigator<AuthParams>(),
  D = createNativeStackNavigator<DiscoverParams>(),
  M = createNativeStackNavigator<MyParams>(),
  J = createNativeStackNavigator<JournalParams>(),
  Tabs = createBottomTabNavigator<TabParams>();
function ProfileButton() {
  const nav = useNavigation<NavigationProp<RootParams>>();
  return (
    <Button label="Profil" secondary onPress={() => nav.navigate("Profile")} />
  );
}
const header = () => ({ headerRight: () => <ProfileButton /> });
function AuthStack() {
  return (
    <Auth.Navigator>
      <Auth.Screen
        name="Login"
        component={Login}
        options={{ title: "Connexion" }}
      />
      <Auth.Screen
        name="Register"
        component={Register}
        options={{ title: "Inscription" }}
      />
    </Auth.Navigator>
  );
}
function DiscoverStack() {
  return (
    <D.Navigator screenOptions={header}>
      <D.Screen
        name="Discover"
        component={Discover}
        options={{ title: "Découvrir" }}
      />
      <D.Screen
        name="Category"
        component={CategoryScreen}
        options={{ title: "Catégorie" }}
      />
      <D.Screen
        name="Detail"
        component={RecipeDetail}
        options={{ title: "Recette" }}
      />
    </D.Navigator>
  );
}
function MyStack() {
  return (
    <M.Navigator screenOptions={header}>
      <M.Screen
        name="MyRecipes"
        component={MyRecipes}
        options={{ title: "Mes recettes" }}
      />
      <M.Screen
        name="RecipeForm"
        component={RecipeForm}
        options={{ title: "Formulaire" }}
      />
      <M.Screen
        name="Detail"
        component={RecipeDetail}
        options={{ title: "Recette" }}
      />
    </M.Navigator>
  );
}
function JournalStack() {
  return (
    <J.Navigator screenOptions={header}>
      <J.Screen
        name="Journal"
        component={Journal}
        options={{ title: "Carnet" }}
      />
      <J.Screen
        name="JournalForm"
        component={JournalForm}
        options={{ title: "Nouvelle entrée" }}
      />
      <J.Screen
        name="JournalDetail"
        component={JournalDetail}
        options={{ title: "Plat réalisé" }}
      />
    </J.Navigator>
  );
}
const tabIcons: Record<keyof TabParams, ImageSourcePropType> = {
  DiscoverTab: require("../../assets/images/tab-icons/discover.png"),
  MyTab: require("../../assets/images/tab-icons/recipes.png"),
  Shopping: require("../../assets/images/tab-icons/shopping.png"),
  JournalTab: require("../../assets/images/tab-icons/journal.png"),
};
function AppTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => (
          <Image
            source={tabIcons[route.name]}
            style={{ width: size, height: size, tintColor: color }}
          />
        ),
      })}
    >
      <Tabs.Screen
        name="DiscoverTab"
        component={DiscoverStack}
        options={{ title: "Découvrir" }}
      />
      <Tabs.Screen
        name="MyTab"
        component={MyStack}
        options={{ title: "Mes recettes" }}
      />
      <Tabs.Screen
        name="Shopping"
        component={Shopping}
        options={{
          title: "Courses",
          headerShown: true,
          headerRight: () => <ProfileButton />,
        }}
      />
      <Tabs.Screen
        name="JournalTab"
        component={JournalStack}
        options={{ title: "Carnet" }}
      />
    </Tabs.Navigator>
  );
}
export function RootNavigator() {
  const session = useAuthStore((s) => s.session),
    { dark, colors } = useTheme();
  const base = dark ? DarkTheme : DefaultTheme;
  return (
    <NavigationContainer
      theme={{
        ...base,
        colors: {
          ...base.colors,
          primary: colors.primary,
          background: colors.bg,
          card: colors.surface,
          text: colors.text,
          border: colors.border,
        },
      }}
    >
      <Root.Navigator>
        {session ? (
          <>
            <Root.Screen
              name="Tabs"
              component={AppTabs}
              options={{ headerShown: false }}
            />
            <Root.Screen
              name="Profile"
              component={Profile}
              options={{ title: "Profil" }}
            />
            <Root.Screen
              name="Camera"
              component={CameraScreen}
              options={{ presentation: "modal", title: "Caméra" }}
            />
          </>
        ) : (
          <Root.Screen
            name="Auth"
            component={AuthStack}
            options={{ headerShown: false }}
          />
        )}
      </Root.Navigator>
    </NavigationContainer>
  );
}
