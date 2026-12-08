import { View, Text, StyleSheet, BackHandler, Image } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { colors } from '../../../shared/constants/colors'
import { ms } from '../../../shared/constants/scale'
import { fonts } from '../../../shared/constants/fonts'
import CustomButton from '../../../shared/component/CustomButton'
import { images } from '../../../shared/constants/images'
import { askcleverTapNotificationPermission } from '../helper/notificationHelper'

interface NotificationPermissionBottomSheet {
    onClose?: () => void
}

const NotificationPermissionBottomSheet: FC<NotificationPermissionBottomSheet> = ({
    onClose
}) => {

    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);

    const closeSheet = useCallback(() => {
        sheetRef.current?.dismiss();
        onClose?.()
        return true;
    }, [onClose]);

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
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior="extend"
            keyboardBlurBehavior="restore"
            topInset={insets.top}
            style={styles.sheet}
        >
            <BottomSheetView style={styles.content}>
                <View style={styles.row}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.heading}>Never Miss a Beat!</Text>
                        <Text style={[styles.subheading, { marginTop: 10 }]}>Enable notifications to get real-time updates, exclusive offers, and more</Text>
                        <Text style={styles.subheading}>—right at your fingertips!</Text>
                    </View>
                    <Image source={images.notification} style={styles.image} resizeMode="contain" />
                </View>

                <View style={[styles.row, { marginTop: 20, gap: 15 }]}>
                    <CustomButton
                        label="Not Now"
                        containerStyle={[styles.button, styles.wButton]}
                        labelStyle={{ color: colors.black }}
                        onPress={closeSheet}
                    />
                    <CustomButton
                        label="Yes, Please"
                        containerStyle={styles.button}
                        onPress={askcleverTapNotificationPermission}
                    />
                </View>
            </BottomSheetView>
        </BottomSheetModal>
    )
}

export default memo(NotificationPermissionBottomSheet)

const styles = StyleSheet.create({
    content: {
        paddingTop: 10,
        paddingBottom: 20,
        backgroundColor: colors.white,
        paddingHorizontal: 15
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    sheet: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(60),
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 16,
        color: colors.black
    },
    subheading: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.grey23,
        lineHeight: 20
    },
    image: {
        width: 100,
        height: 100,
    },
    button: {
        height: 35,
        paddingHorizontal: 10,
    },
    wButton: {
        backgroundColor: colors.bgcolor,
        borderWidth: 1,
        borderColor: colors.grey1
    }
})