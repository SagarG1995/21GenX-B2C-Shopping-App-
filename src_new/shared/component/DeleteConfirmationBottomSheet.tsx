import { View, Text, StyleSheet, BackHandler } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef } from 'react'
import { colors } from '../constants/colors'
import { fonts } from '../constants/fonts'
import { ms, nf } from '../constants/scale'
import CustomButton from './CustomButton'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import CacheImage from './CacheImage'

interface DeleteConfirmationBottomSheet {
    type: string
    data?: any
    addToCart?: () => void
    saveForLater?: () => void
    onCancel?: () => void
    onSure?: () => void
}
const DeleteConfirmationBottomSheet: FC<DeleteConfirmationBottomSheet> = ({
    type = '',
    data,
    addToCart,
    saveForLater,
    onCancel,
    onSure
}) => {

    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);

    const closeSheet = useCallback(() => {
        sheetRef.current?.dismiss();
        onCancel?.()
        return true;
    }, [onCancel]);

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
            topInset={insets.top}
            style={styles.sheet}
            enableOverDrag={false}
        >
            <BottomSheetView style={styles.content}>
                {
                    (data?.item_image ?? data?.main_img) &&
                    <View style={styles.pImageContainer}>
                        <CacheImage
                            uri={data?.item_image ?? data?.main_img}
                            style={styles.pImage}
                            resizeMode='cover'
                        />
                    </View>
                }
                {
                    (type === 'product-delete' || type === 'save-for-later-product-delete') ?
                        <>
                            <Text style={[styles.heading, { marginTop: 20 }]}>Remove this item from your cart?</Text>
                            <Text style={[styles.subHeading, { marginTop: 10 }]}>Are you sure want to remove this item?</Text>
                            <Text style={[styles.subHeading, { marginTop: 5, fontSize: 10 }]}>You can add it again later if needed.</Text>
                        </>
                        :
                        type === 'address-delete' ?
                            <>
                                <Text style={[styles.heading, { width: '80%', alignSelf: 'center' }]}>Are you sure you want to delete this address?</Text>
                                <Text style={[styles.subHeading, { marginTop: 10 }]}>This action cannot be undone.</Text>
                            </>
                            :
                            <></>
                }
                <View style={[styles.buttonRow]}>
                    <CustomButton
                        label={type === 'save-for-later-product-delete' ? 'Add To Cart' : type === 'product-delete' ? 'Save For Later' : 'Cancel'}
                        labelStyle={[{ fontFamily: fonts.semiBold, color: colors.black }]}
                        containerStyle={[styles.button, styles.bButton]}
                        onPress={type === 'save-for-later-product-delete' ? addToCart : type === 'product-delete' ? () => { closeSheet(); saveForLater?.() } : closeSheet}
                    />
                    <CustomButton
                        label='Delete'
                        labelStyle={{ fontFamily: fonts.semiBold }}
                        containerStyle={styles.button}
                        onPress={() => { closeSheet(); onSure?.() }}
                    />
                </View>
            </BottomSheetView>
        </BottomSheetModal>
    )
}

export default memo(DeleteConfirmationBottomSheet)


const styles = StyleSheet.create({
    sheet: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(60),
    },
    content: {
        backgroundColor: colors.white,
        paddingTop: 10,
        paddingBottom: 10,
        paddingHorizontal: 15
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(16),
        color: colors.black,
        textAlign: 'center',
        marginTop: 10
    },
    subHeading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.grey2,
        textAlign: 'center',
    },
    pImageContainer: {
        width: 100,
        height: 100,
        borderRadius: 100,
        overflow: 'hidden',
        alignSelf: 'center',
        borderWidth: 1,
        borderColor: colors.grey1
    },
    pImage: {
        width: '100%',
        height: '100%'
    },
    buttonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 35,
        gap: 15,
    },
    bButton: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.grey1
    },
    button: {
        // width: '34%',
        flex: 1,
        backgroundColor: colors.red1
    }
})