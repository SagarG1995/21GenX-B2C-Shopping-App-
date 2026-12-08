import { View, Text, BackHandler, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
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

interface ReturnOrderBottomSheet {
    onClose?: () => void
}

const ReturnOrderBottomSheet: FC<ReturnOrderBottomSheet> = ({
    onClose
}) => {
    const { orderDetails, returnOrderIds } = useAppSelector(s => s?.order)
    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);

    const [reason, setReason] = useState('')
    const [desc, setDesc] = useState('')
    const [loading, setLoading] = useState(false)
    const [step, setStep] = useState(1)
    const [pickupDate, setPickupDate] = useState<any>("")
    const [refundOption, setRefundOption] = useState<any>(null)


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

    const validation = () => {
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

                // Account Number
                if (!/^[0-9]+$/.test(accountNumber.trim())) {
                    showToast('error', 'Enter a valid account number');
                    return false;
                }

                // IFSC
                if (!/^[A-Za-z0-9]+$/.test(ifscCode.trim().toUpperCase())) {
                    showToast('error', 'Enter a valid IFSC code');
                    return false;
                }
            }
        }
        return true
    }

    const onSubmitReturn = async () => {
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
            'order_details': returnOrderIds?.map(i => { return { id: i, reason: desc } })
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
    }

    return (
        <BottomSheetModal
            ref={sheetRef}
            snapPoints={step === 1 ? ['90%'] : step === 2 ? ['60%'] : ['90%']}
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
                <Text style={styles.heading}>Return Your Order</Text>
                {
                    step === 1 ?
                        <ItemSelectionStep
                            onSelectPickupDate={setPickupDate}
                        />
                        :
                        step === 2 ?
                            <ReasonSelectionStep
                                reasonList={returnreason}
                                onSelectReason={setReason}
                                onChangeDescription={setDesc}
                            />
                            :
                            <RefundSourceStep
                                onChooseOption={(option: string) => {
                                    setRefundOption(option)
                                }}
                            />

                }
                {/*  */}
                <View style={[styles.row, { gap: 10, marginTop: 15 }]}>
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
        flexGrow: 1,
        paddingHorizontal: ms(15),
        paddingTop: 15,
        // backgroundColor: 'red'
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
    }
})