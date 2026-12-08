import { View, Text, BackHandler, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import AddressCard from './AddressCard'
import { useAppSelector } from '../../../redux/store'
import CustomButton from '../../../shared/component/CustomButton'

interface DeleteAddressBottomSheet {
    onCancel?: () => void
    onSure?: () => void
}

const DeleteDefaultAddressBottomSheet: FC<DeleteAddressBottomSheet> = ({
    onCancel,
    onSure
}) => {

    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);
    const { defaultAddress } = useAppSelector(s => s?.address)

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
                <Text style={[styles.heading, { alignSelf: 'center' }]}>This address is used as your default address.</Text>
                <Text style={[styles.subHeading, { marginTop: 10 }]}>This action cannot be undone.{'\n'}Are you sure to delete it?</Text>

                <AddressCard
                    data={defaultAddress}
                    showActionButton={false}
                    showEditButton={false}
                    canGoBack={false}
                />

                <View style={[styles.buttonRow]}>
                    <CustomButton
                        label='Cancel'
                        labelStyle={[{ fontFamily: fonts.semiBold, color: colors.black }]}
                        containerStyle={[styles.button, styles.bButton]}
                        onPress={onCancel}
                    />
                    <CustomButton
                        label='Delete'
                        labelStyle={{ fontFamily: fonts.semiBold }}
                        containerStyle={styles.button}
                        onPress={onSure}
                    />
                </View>
            </BottomSheetView>
        </BottomSheetModal>
    )
}

export default memo(DeleteDefaultAddressBottomSheet)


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
        lineHeight: 18
    },
    buttonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 25,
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