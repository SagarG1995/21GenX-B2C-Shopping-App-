import { View, Text, BackHandler, StyleSheet, Image } from 'react-native'
import React, { FC, useCallback, useEffect, useRef } from 'react'
import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { fonts } from '../../../shared/constants/fonts'
import { ms } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'

interface CouponViewBottomSheetInterface {
    onClose?: () => void
    data?: Record<string, any> | null
}

const CouponViewBottomSheet: FC<CouponViewBottomSheetInterface> = ({
    onClose,
    data
}) => {

    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);

    const closeSheet = useCallback(() => {
        sheetRef.current?.dismiss();
        onClose?.()
        return true; // prevent default back action
    }, [onClose]);

    useEffect(() => {
        sheetRef.current?.present();
        // 👇 Add back handler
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
            pressBehavior="close"   // tap outside to close
            onPress={closeSheet}
        />
    );

    return (
        <BottomSheetModal
            ref={sheetRef}
            snapPoints={['40%']}
            enableDynamicSizing={false}
            index={0}
            enablePanDownToClose     // 👈 swipe down to close
            backdropComponent={renderBackdrop}   // 👈 backdrop
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior='interactive'
            keyboardBlurBehavior="restore"
            topInset={insets.top}
        >
            <View style={styles.container}>
                <Text style={styles.heading}>{data?.coupon_code}</Text>
                <Text style={styles.desc}>{data?.description}</Text>
                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginTop: 10,
                    }}
                >
                    <Image
                        source={icons.couponfill}
                        style={{ width: 20, height: 20 }}
                        resizeMode='contain'
                    />
                    <Text style={styles.offer}>
                        {' '}
                        Get {data?.discount}{data?.discount_type === 'percentage' && '%'} OFF
                    </Text>
                </View>
            </View>
        </BottomSheetModal>
    )
}

export default CouponViewBottomSheet

const styles = StyleSheet.create({
    indicator: {
        backgroundColor: colors.grey2,
        width: ms(60),
    },
    container: {
        flex: 1,
        paddingHorizontal: ms(15)
    }, heading: {
        fontFamily: fonts.bold,
        fontSize: 15,
        color: colors.black,
        textAlign: 'center'
    },
    desc: {
        fontSize: 13,
        fontFamily: fonts.regular,
        color: colors.black,
        marginTop: 15
    },
    offer: {
        fontFamily: fonts.bold,
        fontSize: 14,
        color: colors.black,
    },
})