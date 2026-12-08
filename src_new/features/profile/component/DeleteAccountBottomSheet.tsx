import { View, Text, BackHandler, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ms } from '../../../shared/constants/scale';
import { fonts } from '../../../shared/constants/fonts';
import { colors } from '../../../shared/constants/colors';
import { deleteAccount, getLoginDetails, sendDeleteOtp } from '../profileApi';
import { icons } from '../../../shared/constants/icons';
import CustomButton from '../../../shared/component/CustomButton';
import { showToast } from '../../../shared/utils/toastConfig';
import BottomSheetTextBox from '../../../shared/component/BottomSheetTextBox';
import { logout } from '../../auth/helper/logout';
import { useNavigation } from '@react-navigation/native';

interface DeleteAccountBottomSheet {
    onClose?: () => void
}

const DeleteAccountBottomSheet: FC<DeleteAccountBottomSheet> = ({
    onClose
}) => {

    const navigation = useNavigation<any>()
    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);

    const [options, setOptions] = useState<any[]>([])
    const [selectedOption, setSelectedOption] = useState<any | null>(null)
    const [otp, setOtp] = useState('')
    const [otpSend, setOtpSend] = useState(false)
    const [error, setError] = useState('')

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

    const sendOtp = async () => {
        const res = await sendDeleteOtp({ type: selectedOption?.type })
        if (res?.success) {
            showToast('success', res?.message)
            setOtpSend(true)
        } else {
            showToast('error', res?.message)
        }
    }

    const deleteMyAccount = async () => {
        if (!otp) {
            setError("OTP is not allowed to be empty")
            return
        }
        const res = await deleteAccount({ type: selectedOption?.type, otp: otp })
        if (res?.success) {
            showToast('success', res?.message)
            logout()
            navigation.reset({
                index: 0,
                routes: [{ name: 'home' }],
            });
        } else {
            showToast('error', res?.message)
        }
    }

    const getLoginData = async () => {
        const res = await getLoginDetails()
        if (res?.success) {
            setOptions(res?.data?.contactList || [])
        }
    }

    useEffect(() => {
        getLoginData()
    }, [])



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
            <BottomSheetView style={styles.container}>
                <Text style={styles.heading}>Verify with OTP</Text>
                <Text style={[styles.text, styles.mt_10]}>To continue, you have to confirm it is you by filling the verification code</Text>
                <Text style={[styles.subHeading, styles.mt_10]}>Send code to:</Text>
                {
                    otpSend &&
                    <Text style={[styles.optionLabel, styles.optionValue]}>{selectedOption?.contact}</Text>
                }
                {
                    !otpSend ?
                        options?.map((item) =>
                            <TouchableOpacity key={item?.contact} style={styles.option} onPress={() => setSelectedOption(item)}>
                                <Image source={selectedOption?.contact === item?.contact ? icons.radioactive : icons.radioinactive} resizeMode='contain' style={styles.icon} />
                                <View style={{ paddingLeft: 10 }}>
                                    <Text style={styles.optionLabel}>{item?.type}</Text>
                                    <Text style={[styles.optionLabel, styles.optionValue]}>{item?.contact}</Text>
                                </View>
                            </TouchableOpacity>
                        )
                        :
                        <BottomSheetTextBox
                            label='OTP'
                            autoFocus
                            placeholder='Enter OTP'
                            onChangeText={setOtp}
                            containerStyle={styles.mt_10}
                            maxLength={6}
                            keyboardType='number-pad'
                            error={error}
                        />
                }
                <CustomButton
                    label={otpSend ? 'Send OTP' : 'Delete Account'}
                    containerStyle={[styles.mt_10]}
                    onPress={otpSend ? deleteMyAccount : sendOtp}
                />
            </BottomSheetView>
        </BottomSheetModal>
    )
}

export default memo(DeleteAccountBottomSheet)


const styles = StyleSheet.create({
    indicator: {
        backgroundColor: colors.grey2,
        width: ms(60),
    },
    container: {
        paddingHorizontal: ms(15),
        paddingVertical: 10,
        paddingBottom: 40
    },
    mt_10: {
        marginTop: 10
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 15,
        color: colors.black,
    },
    subHeading: {
        fontFamily: fonts.semiBold,
        fontSize: 13,
        color: colors.black,
    },
    text: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black,
        textTransform: 'capitalize'
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        // backgroundColor: 'pink'
    },
    icon: {
        width: 16,
        height: 16
    },
    optionLabel: {
        fontFamily: fonts.medium,
        fontSize: 12,
        color: colors.black,
        textTransform: 'capitalize'
    },
    optionValue: {
        fontFamily: fonts.regular,
        textTransform: 'none',
        marginTop: 3
    }
})