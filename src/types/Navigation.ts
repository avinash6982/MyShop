import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  ProductDetails: { productId: string };
};

export type MainTabParamList = {
  List: undefined;
  Favorites: undefined;
  Settings: undefined;
};

export type ProductDetailsScreenParams = {
  productId: string;
};

// Deep linking types
export type DeepLinkParams = {
  productId?: string;
};

// Navigation prop types for screens
export type NavigationProps<T extends keyof RootStackParamList> = {
  navigation: any; // Will be properly typed when navigation is set up
  route: {
    params: RootStackParamList[T];
  };
};
