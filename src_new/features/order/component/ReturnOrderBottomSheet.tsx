import { View, Text, BackHandler, StyleSheet, useWindowDimensions, LayoutChangeEvent } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetFooter, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { colors } from '../../../shared/constants/colors';
import { ms, nf } from '../../../shared/constants/scale';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fonts } from '../../../shared/constants/fonts';
import ReasonSelectionStep from './ReasonSelectionStep';
import CustomButton from '../../../shared/component/CustomButton';
import { useAppSelector } from '../../../redux/store';
import { showToast } from '../../../shared/utils/toastConfig';
import ItemSelectionStep from './ItemSelectionStep';
import RefundSourceStep from './RefundSourceStep';
import { getOrderDetails, returnOrder } from '../orderApi';
import { returnreason } from '../variables';
import { BottomSheetDefaultFooterProps } from '@gorhom/bottom-sheet/lib/typescript/components/bottomSheetFooter/types';

interface ReturnOrderBottomSheet {
    onClose?: () => void
}

const ReturnOrderBottomSheet: FC<ReturnOrderBottomSheet> = ({
    onClose
}) => {
    const { orderDetails, returnOrderIds } = useAppSelector(s => s?.order)
    const insets = useSafeAreaInsets()
    const { height: SCREEN_HEIGHT } = useWindowDimensions()
    const sheetRef = useRef<BottomSheetModal>(null);

    const [reason, setReason] = useState('')
    const [desc, setDesc] = useState('')
    const [loading, setLoading] = useState(false)
    const [step, setStep] = useState(1)
    const [pickupDate, setPickupDate] = useState<any>("")
    const [refundOption, setRefundOption] = useState<any>(null)
    const [footerHeight, setFooterHeight] = useState(0)

    const maxDynamicContentSize = SCREEN_HEIGHT * 0.8 - insets.top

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

    useEffect(() => {
        sheetRef.current?.snapToIndex(0);
    }, [step]);

    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            onPress={closeSheet}
        />
    );

    const validation = useCallback(() => {
        if (step === 1) {
            if (!returnOrderIds?.length) {
                showToast('error', "Select Items to return.")
                return false
            }
            if (!pickupDate) {
                showToast('error', "Select a pickup date.")
                return false
            }
        } else if (step === 2) {
            if (!reason) {
                showToast('error', "Select Reason.")
                return false
            }
            if (!desc) {
                showToast('error', "Select Description.")
                return false
            }
        }
        else if (step === 3) {
            if (!refundOption) {
                showToast('error', 'Please choose one refund option')
                return false
            }
            if (refundOption.type === 'upi' && !refundOption.upi) {
                showToast('error', 'Please enter UPI ID')
                return false
            }
            if (refundOption.type === 'upi') {
                if (!/^[a-zA-Z0-9._-]+@[a-zA-Z]+$/.test(refundOption.upi.trim())) {
                    showToast('error', 'Enter a valid UPI ID');
                    return false;
                }
            }
            if (refundOption.type === 'bank') {
                const { beneficiaryName, accountNumber, reConfirmAccountNumber, ifscCode } = refundOption.bankDetails || {}

                if (!beneficiaryName || !accountNumber || !ifscCode) {
                    showToast('error', 'Please fill all bank details')
                    return false
                }

                if (reConfirmAccountNumber !== accountNumber) {
                    showToast('error', 'Account number does not matched with confirmation account number.')
                    return false
                }
                if (!/^[A-Za-z ]+$/.test(beneficiaryName.trim())) {
                    showToast('error', 'Enter a valid name');
                    return false;
                }

                if (!/^[0-9]+$/.test(accountNumber.trim())) {
                    showToast('error', 'Enter a valid account number');
                    return false;
                }

                if (!/^[A-Za-z0-9]+$/.test(ifscCode.trim().toUpperCase())) {
                    showToast('error', 'Enter a valid IFSC code');
                    return false;
                }
            }
        }
        return true
    }, [desc, pickupDate, reason, refundOption, returnOrderIds?.length, step])

    const onSubmitReturn = useCallback(async () => {
        if (!validation()) {
            return
        }
        if (step !== 3) {
            setStep(prev => prev + 1)
            return
        }
        const param: any = {
            'user_order_id': orderDetails?.user_order_id,
            'pick_up_date': pickupDate,
            'order_details': returnOrderIds?.map(i => { return { id: i, reason: reason, description: desc } })
        }
        if (refundOption?.type === 'bank') {
            param.refund_source = 'bank'
            param.bank_details = refundOption?.bank_details
        }
        if (refundOption?.type === 'upi') {
            param.refund_source = 'upi'
            param.vpa = refundOption?.upi
        }
        if (refundOption?.type === 'wallet') {
            param.refund_source = 'genx_wallet'
        }
        setLoading(true)
        const res = await returnOrder(param)
        setLoading(false)
        if (res?.success) {
            showToast('success', res?.message)
            getOrderDetails(orderDetails?.user_order_id)
            closeSheet()
        } else {
            showToast('error', res?.message)
        }
    }, [closeSheet, desc, orderDetails?.user_order_id, pickupDate, refundOption?.bank_details, refundOption?.type, refundOption?.upi, returnOrderIds, step, validation, reason])

    // Measure the footer's real rendered height, including safe-area padding
    const onFooterLayout = useCallback((e: LayoutChangeEvent) => {
        const h = e.nativeEvent.layout.height
        if (h && h !== footerHeight) {
            setFooterHeight(h)
        }
    }, [footerHeight]);

    const renderFooter = useCallback((props: React.JSX.IntrinsicAttributes & BottomSheetDefaultFooterProps) => (
        <BottomSheetFooter {...props}>
            <View style={styles.footer} onLayout={onFooterLayout}>
                <CustomButton
                    label='Cancel'
                    labelStyle={{ color: colors.black }}
                    containerStyle={[styles.button, styles.wButton]}
                    onPress={closeSheet}
                />
                <CustomButton
                    label={step === 3 ? 'Submit' : 'Next'}
                    loading={loading}
                    containerStyle={styles.button}
                    onPress={onSubmitReturn}
                />
            </View>
        </BottomSheetFooter>
    ), [onFooterLayout, closeSheet, step, loading, onSubmitReturn]);

    return (
        <BottomSheetModal
            ref={sheetRef}
            enableDynamicSizing
            maxDynamicContentSize={maxDynamicContentSize}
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
            footerComponent={renderFooter}
        >
            <BottomSheetScrollView
                contentContainerStyle={[
                    styles.content,
                    { paddingBottom: footerHeight + insets.bottom + ms(15) }
                ]}
            >
                <Text style={styles.heading}>Return Your Order</Text>
                {step === 1 ? (
                    <ItemSelectionStep
                        onSelectPickupDate={setPickupDate}
                    />
                ) : step === 2 ? (
                    <ReasonSelectionStep
                        reasonList={returnreason}
                        onSelectReason={setReason}
                        onChangeDescription={setDesc}
                    />
                ) : (
                    <RefundSourceStep
                        onChooseOption={setRefundOption}
                    />
                )}
            </BottomSheetScrollView>

        </BottomSheetModal>
    )
}

export default memo(ReturnOrderBottomSheet)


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
        paddingTop: 20,
        paddingHorizontal: 15,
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
    button: {
        flex: 1,
        height: ms(38),
    },
    wButton: {
        backgroundColor: colors.bgcolor,
        borderColor: colors.grey1,
        borderWidth: 1
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: colors.white
    }
})