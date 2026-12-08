// src/navigation/NavigationRef.ts
import { createNavigationContainerRef, StackActions } from '@react-navigation/native';

export type RootStackParamList = {
    productdetails: { product_id: string };
    checkout: Record<string, any> | undefined;
    editaddress: { addressData?: any }
    // ...add the rest of your actual screens here
};

// Global augmentation — makes useNavigation() correctly typed everywhere, no generics needed
declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export const navigate = <RouteName extends keyof RootStackParamList>(
    name: RouteName,
    params?: RootStackParamList[RouteName]
) => {
    if (navigationRef.isReady()) {
        navigationRef.navigate(name as any, params as any);
    }
};

export const push = <RouteName extends keyof RootStackParamList>(
    name: RouteName,
    params: RootStackParamList[RouteName]
) => {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(StackActions.push(name as string, params));
    }
};

export const setParams = <RouteName extends keyof RootStackParamList>(
    params: Partial<RootStackParamList[RouteName]>
) => {
    if (navigationRef.isReady()) {
        navigationRef.setParams(params as any);
    }
};

export const goBack = () => {
    if (navigationRef.isReady() && navigationRef.canGoBack()) {
        navigationRef.goBack();
    }
};

export const replace = <RouteName extends keyof RootStackParamList>(
    name: RouteName,
    params: RootStackParamList[RouteName]
) => {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(StackActions.replace(name as string, params));
    }
};