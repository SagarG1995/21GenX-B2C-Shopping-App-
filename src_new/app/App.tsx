import { View, StyleSheet, AppState } from 'react-native'
import React, { useEffect } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context'
import { Provider } from 'react-redux'
import { persistor, store, useAppDispatch } from '../redux/store'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { KeyboardProvider } from 'react-native-keyboard-controller'
import { colors } from '../shared/constants/colors'
import env from '../api/env'
import AppStatusBar from '../shared/component/AppStatusBar'
import Navigation from './navigation'
import Toast from 'react-native-toast-message'
import { toastConfig } from '../shared/utils/toastConfig'
import { useIsLoggedIn } from '../features/auth/hooks/useIsLoggedIn'
import { loadEssentialAppData, loadInitialLoggedInAppData } from '../features/auth/helper/initialContentLoader'
import { connectSocket, disconnectSocket } from '../socket/socket'
import { Settings } from 'react-native-fbsdk-next'
import { isIOS } from '../shared/constants/dimensions'
import * as Clarity from '@microsoft/react-native-clarity';
import { checkCleverTapNotificationPermission } from '../features/notification/helper/notificationHelper'
import { getAppVersion } from '../features/profile/profileApi'
import { logAnalyticsAppOpen } from '../shared/analytics/events'
import { clearAllFilters } from '../features/filter/filterSlice'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { logout } from '../features/auth/helper/logout'
import { setIsWalletAdded, setSelectedCoupon } from '../features/cart/cartSlice'
const CleverTap = require('clevertap-react-native');

const AppContent = () => {

    const insets = useSafeAreaInsets()
    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const appState = React.useRef(AppState.currentState);

    useEffect(() => {
        Settings.initializeSDK();
        Settings.setAdvertiserIDCollectionEnabled(true)
        Settings.setAutoLogAppEventsEnabled(true)
        if (isIOS) {
            Settings.setAdvertiserTrackingEnabled(true)
        }
        logAnalyticsAppOpen()
        GoogleSignin.configure({
            webClientId: env.webClientId,
        })
        Clarity.initialize(env.clarityId, {
            logLevel: Clarity.LogLevel.Verbose, // Note: Use "LogLevel.Verbose" value while testing to debug initialization issues.
        });
        if (isIOS) {
            CleverTap.registerForPush();
        }
        checkCleverTapNotificationPermission()
        dispatch(clearAllFilters())
    }, [dispatch]);

    useEffect(() => {
        CleverTap.addListener(
            CleverTap.CleverTapInboxDidInitialize,
            async () => {
                console.log("Inbox initialized");
            }
        );
        CleverTap.initializeInbox();
        return () => {
            CleverTap.removeListener(CleverTap.CleverTapInboxDidInitialize);
        };
    }, []);

    useEffect(() => {
        CleverTap.getCleverTapID((id: any) => {
            console.log('CleverTap ID:', id);
        });
        CleverTap.addListener(CleverTap.CleverTapPushNotificationClicked, (e: any) => {
            console.log('notif clicked  ==> ', e);
        })
    }, [])

    useEffect(() => {
        CleverTap.addListener(
            CleverTap.CleverTapInboxMessagesDidUpdate,
            async () => {

            }
        );
        return () => {
            CleverTap.removeListener(CleverTap.CleverTapInboxMessagesDidUpdate);
        };
    }, []);

    useEffect(() => {
        const subscription = AppState.addEventListener('change', async nextAppState => {
            if (
                appState.current.match(/inactive|background/) &&
                nextAppState === 'active'
            ) {
                await loadEssentialAppData();
                if (isLoggedIn) {
                    await loadInitialLoggedInAppData();
                }
                checkCleverTapNotificationPermission()
                getAppVersion()
                connectSocket()
            }
            appState.current = nextAppState;
        });
        return () => {
            subscription.remove();
        };
    }, [isLoggedIn]);

    useEffect(() => {
        loadEssentialAppData()
        dispatch(setSelectedCoupon(null))
        dispatch(setIsWalletAdded(false))
    }, [dispatch])

    useEffect(() => {
        if (isLoggedIn) {
            loadInitialLoggedInAppData()
        }
    }, [isLoggedIn])

    useEffect(() => {
        // performStorageMigration()
        if (isLoggedIn) {
            connectSocket();
        } else {
            disconnectSocket();
        }
        return () => disconnectSocket();
    }, [isLoggedIn]);

    const performStorageMigration = async () => {
        const STORAGE_MIGRATION_KEY = 'storage_migration_v2';
        try {
            const migrated = await AsyncStorage.getItem(STORAGE_MIGRATION_KEY);
            // console.log(migrated);
            if (migrated) {
                return;
            }
            // Logout user
            await logout();
            // Clear persisted Redux state and other stored data
            await AsyncStorage.clear();
            // Remove persisted Redux state
            await persistor.purge();
            // Flush pending writes
            await persistor.flush();
            // Mark migration as completed
            await AsyncStorage.setItem(STORAGE_MIGRATION_KEY, 'true');

        } catch (e) {
            console.log('Migration failed', e);
        }
    };

    return (
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            <AppStatusBar backgroundColor={colors.white} barStyle="dark-content" />
            <KeyboardProvider>
                <Navigation />
            </KeyboardProvider>
        </View>
    );
};

const App = () => {
    return (
        <GestureHandlerRootView style={[styles.container]}>
            <SafeAreaProvider>
                <Provider store={store}>
                    {/* <BottomSheetModalProvider> */}
                    <AppContent />
                    <Toast config={toastConfig} />
                    {/* </BottomSheetModalProvider> */}
                </Provider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    )
}

export default App

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})
