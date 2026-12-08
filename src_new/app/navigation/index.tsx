
import React, { useEffect, useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import Splash from '../../features/splash/Splash'
import DashboardNavigator from './DashboardNavigator'
import AuthBottomSheet from '../../features/auth/component/AuthBottomSheet'
import { useAppDispatch, useAppSelector } from '../../redux/store'
import { navigationRef } from './NavigationRef'
import { deepLinkConfig } from '../../deeplink/config'
import ProductNotifyBottomSheet from '../../shared/component/ProductNotifyBottomSheet'
import AppUpdateBottomSheet from '../../shared/component/AppUpdateBottomSheet'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import CountryCodeBottomSheet from '../../shared/component/CountryCodeBottomSheet'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useIsLoggedIn } from '../../features/auth/hooks/useIsLoggedIn'
import { addToCart } from '../../features/product/productApi'
import { clearPendingAction } from '../../features/auth/authSlice'

const Navigation = () => {

    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const { showAuthModal, showCountryCodeModal, pendingAction } = useAppSelector(state => state.auth)
    const { showAppUpdateModal } = useAppSelector(s => s.profile)
    const { showProductNotifyModal } = useAppSelector(state => state.product)
    const [showSplash, setShowSplash] = useState(true)
    const [showOnboarding, setShowOnboarding] = useState(true)


    useEffect(() => {
        const executePendingAction = async () => {
            if (!isLoggedIn || pendingAction.type !== 'BUY_NOW') return;
            const res = await addToCart(pendingAction?.productId, true);
            if (res?.success && navigationRef.isReady()) {
                navigationRef.navigate('checkout', { isBuyNow: true });
            }
            dispatch(clearPendingAction());
        };
        executePendingAction();
    }, [dispatch, isLoggedIn, pendingAction]);

    useEffect(() => {
        const init = async () => {
            try {
                const value = await AsyncStorage.getItem('showOnboarding');

                if (value === '1') {
                    setShowOnboarding(false);
                } else {
                    setShowOnboarding(true);
                    await AsyncStorage.setItem('showOnboarding', '1');
                }

                // Keep splash for minimum 2.5 seconds
                setTimeout(() => {
                    setShowSplash(false);
                }, 2500);
            } catch (e: any) {
                setShowSplash(false);
            }
        };

        init();
    }, []);


    return (
        <NavigationContainer ref={navigationRef} linking={deepLinkConfig}>
            <BottomSheetModalProvider>

                {
                    showSplash ?
                        <Splash />
                        :
                        <DashboardNavigator showOnboarding={showOnboarding} />
                }
                {
                    showAuthModal &&
                    <AuthBottomSheet />
                }
                {
                    showProductNotifyModal &&
                    <ProductNotifyBottomSheet />
                }
                {
                    showAppUpdateModal &&
                    <AppUpdateBottomSheet />
                }
                {
                    showCountryCodeModal &&
                    <CountryCodeBottomSheet />
                }
            </BottomSheetModalProvider>
        </NavigationContainer>
    )
}

export default Navigation