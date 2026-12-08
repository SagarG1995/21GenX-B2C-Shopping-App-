import { Text, BackHandler, StyleSheet, View, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import BottomSheetTextBox from '../../../shared/component/BottomSheetTextBox'
import CustomButton from '../../../shared/component/CustomButton'
import { useAppDispatch } from '../../../redux/store'
import { setSavedUPIs } from '../paymentSlice'
import { showToast } from '../../../../src/utils/toast'
import { verifyUpi } from '../paymentApi'
// import { icons } from '../../../shared/constants/icons'

interface AddUpiBottomSheetInterface {
    onClose?: () => void
}

const AddUpiBottomSheet: FC<AddUpiBottomSheetInterface> = ({
    onClose
}) => {
    const dispatch = useAppDispatch()
    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);

    const [upi, setUpi] = useState(__DEV__ ? '9163029201@ybl' : '')
    const [loading, setLoading] = useState(false)
    const [customerName, setCustomerName] = useState('')
    const [verified, setVerified] = useState<boolean | null>(null)
    // const [isChecked, setIsCheked] = useState(false)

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

    const onProceed = async () => {

        if (!upi) {
            showToast('error', "Please enter upi id");
            return;
        }

        setLoading(true)
        const res = await verifyUpi(upi)
        setLoading(false)

        if (res?.data) {
            if (res?.data?.success) {
                // if (isChecked) {
                const obj = {
                    upi: upi,
                    data: {
                        upi,
                        name: res?.data?.data?.customer_name,
                        method: 'vpa'
                    }
                }
                dispatch(setSavedUPIs(obj))
                // }
                setVerified(true)
                setCustomerName(res?.data?.data?.customer_name)
                closeSheet()
            } else {
                setCustomerName('')
                setVerified(false)
            }

        } else {
            showToast('error', res?.message)
        }
    }

    return (
        <BottomSheetModal
            ref={sheetRef}
            // snapPoints={['40%']}
            enableDynamicSizing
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
                <BottomSheetScrollView
                    contentContainerStyle={[styles.scroll]}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={styles.subHeading}>Seamless Experience With</Text>
                    <Text style={styles.heading}>UPI</Text>

                    <BottomSheetTextBox
                        label='UPI ID'
                        placeholder='Enter your UPI Id'
                        value={upi}
                        containerStyle={styles.mt_30}
                        onChangeText={setUpi}
                    />
                    {
                        verified !== null &&
                        <View style={[styles.row, { marginTop: 4, justifyContent: 'space-between' }]}>
                            <Text style={[styles.verifiedLabel, { color: colors.green1 }]}>
                                {
                                    customerName ?? ''
                                }
                            </Text>
                            <Text style={[styles.verifiedLabel, verified && { color: colors.green1 }]}>
                                {
                                    verified ? "Verified ✅" : "Not Verified 🚫"
                                }
                            </Text>
                        </View>
                    }
                    {/* <TouchableOpacity style={styles.checkboxContainer} onPress={() => setIsCheked(prev => !prev)}>
                        <Image source={isChecked ? icons.checkboxactive : icons.checkboxinactive} style={styles.icon} resizeMode='contain' />
                        <Text style={styles.saveLabel}>Save this UPI ID for faster checkouts next time</Text>
                    </TouchableOpacity> */}

                    <CustomButton
                        label='Verify & Pay'
                        loading={loading}
                        containerStyle={[styles.mt_15, { height: 38 }]}
                        onPress={onProceed}
                    />

                </BottomSheetScrollView>
            </View>
        </BottomSheetModal>
    )
}

export default memo(AddUpiBottomSheet)

const styles = StyleSheet.create({
    indicator: {
        backgroundColor: colors.grey2,
        width: ms(60),
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    flex1: {
        flex: 1
    },
    container: {
        flex: 1,
        paddingHorizontal: ms(15)
    },
    scroll: {
        flexGrow: 1,
        paddingBottom: 20,
        paddingTop: ms(20)
    },
    mt_15: {
        marginTop: ms(15)
    },
    mt_30: {
        marginTop: ms(30)
    },
    heading: {
        fontFamily: fonts.medium,
        fontSize: nf(20),
        color: colors.black,
        marginTop: 5
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: nf(14),
        color: colors.black
    },
    verifiedLabel: {
        fontFamily: fonts.bold,
        fontSize: nf(12),
        color: colors.red1,
    },
    checkboxContainer: {
        paddingVertical: 10,
        // backgroundColor: 'red',
        marginTop: 10,
        flexDirection: 'row',
        alignItems: 'center'
    },
    icon: {
        width: 20,
        height: 20
    },
    saveLabel: {
        flexShrink: 1,
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.black
    }
})