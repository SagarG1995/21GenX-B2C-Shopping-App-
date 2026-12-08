import { View, Text, BackHandler, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { colors } from '../../../shared/constants/colors';
import { ms, nf } from '../../../shared/constants/scale';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fonts } from '../../../shared/constants/fonts';
import ReasonSelectionStep from './ReasonSelectionStep';
import CustomButton from '../../../shared/component/CustomButton';
import { cancelOrder, getOrderDetails } from '../orderApi';
import { useAppSelector } from '../../../redux/store';
import { showToast } from '../../../shared/utils/toastConfig';
import { cancelreason } from '../variables';

interface CancelOrderBottomSheet {
    onClose?: () => void
}

const CancelOrderBottomSheet: FC<CancelOrderBottomSheet> = ({
    onClose
}) => {
    const { orderDetails } = useAppSelector(s => s?.order)
    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);

    const [reason, setReason] = useState('')
    const [desc, setDesc] = useState('')
    const [loading, setLoading] = useState(false)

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

    const onSubmitCancel = async () => {
        const param = {
            'user_order_id': orderDetails?.user_order_id,
            'reason': reason,
            'description': desc
        }
        setLoading(true)
        const res = await cancelOrder(param)
        setLoading(false)
        if (res?.success) {
            showToast('success', res?.message)
            closeSheet()
            getOrderDetails(orderDetails?.user_order_id)
        } else {
            showToast('error', res?.message)
        }
    }

    return (
        <BottomSheetModal
            ref={sheetRef}
            snapPoints={['60%']}
            enableDynamicSizing={false}
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior='interactive'
            keyboardBlurBehavior="restore"
            topInset={insets.top}
            style={styles.sheet}
        >
            <BottomSheetScrollView contentContainerStyle={styles.content}>
                <Text style={styles.heading}>Cancel Your Order</Text>
                <ReasonSelectionStep
                    reasonList={cancelreason}
                    onSelectReason={setReason}
                    onChangeDescription={setDesc}
                />
                <View style={[styles.row, { gap: 10, marginTop: 15 }]}>
                    <CustomButton
                        label='Cancel'
                        labelStyle={{ color: colors.black }}
                        containerStyle={[styles.button, styles.wButton]}
                        onPress={closeSheet}
                    />
                    <CustomButton
                        label='Submit'
                        loading={loading}
                        containerStyle={styles.button}
                        onPress={onSubmitCancel}
                    />
                </View>
            </BottomSheetScrollView>
        </BottomSheetModal>
    )
}

export default memo(CancelOrderBottomSheet)


const styles = StyleSheet.create({
    sheet: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(90),
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
        paddingTop: 15
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(16),
        color: colors.black
    },
    heading2: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.grey2,
        marginTop: 15
    },
    button: {
        flex: 1,
        height: ms(38),
    },
    wButton: {
        backgroundColor: colors.bgcolor,
        borderColor: colors.grey1,
        borderWidth: 1
    }
})