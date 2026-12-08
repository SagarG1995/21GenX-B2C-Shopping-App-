import { BackHandler, StyleSheet } from 'react-native'
import React, { memo, useCallback, useEffect, useRef } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { colors } from '../../../shared/constants/colors';
import { ms } from '../../../shared/constants/scale';
import LoginBody from './LoginBody';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LoginHeader from './LoginHeader';
import { useAppDispatch } from '../../../redux/store';
import { clearPendingAction, setShowAuthModal } from '../authSlice';

const AuthBottomSheet = () => {

    const insets = useSafeAreaInsets()
    const dispatch = useAppDispatch()
    const sheetRef = useRef<BottomSheetModal>(null);

    const closeSheet = useCallback(() => {
        sheetRef.current?.dismiss();
        dispatch(setShowAuthModal(false))
        dispatch(clearPendingAction())
        return true;
    }, [dispatch]);

    useEffect(() => {
        sheetRef.current?.present();
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            closeSheet
        );
        return () => {
            backHandler.remove();
        };
    }, [closeSheet]);

    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            onPress={closeSheet}
        />
    );
    return (
        <BottomSheetModal
            ref={sheetRef}
            enableDynamicSizing
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleStyle={{
                backgroundColor: colors.black
            }}
            backgroundStyle={{
                backgroundColor: colors.black,
            }}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior='interactive'
            keyboardBlurBehavior="restore"
            topInset={insets.top}
            style={styles.sheet}
        >
            <BottomSheetScrollView
                contentContainerStyle={[styles.scroll]}
                keyboardShouldPersistTaps='never'
                showsVerticalScrollIndicator={false}
                bounces
            >
                <LoginHeader onSkip={closeSheet} />
                <LoginBody />
            </BottomSheetScrollView>
        </BottomSheetModal>
    )
}

export default memo(AuthBottomSheet)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white
    },
    scroll: {
        // flexGrow: 1,
        backgroundColor: colors.white,
        // paddingBottom: 100
    },
    sheet: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    indicator: {
        backgroundColor: colors.black,
        width: ms(60),
    },
})