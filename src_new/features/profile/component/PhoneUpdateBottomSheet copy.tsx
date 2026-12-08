import { View, Text, BackHandler, StyleSheet, Image } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
// import { useAppSelector } from '../../../redux/store'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { images } from '../../../shared/constants/images'
import { fonts } from '../../../shared/constants/fonts'
import CustomButton from '../../../shared/component/CustomButton'
import { showToast } from '../../../shared/utils/toastConfig'
import { getMe, sendOtpForPhone, verifyOtpForPhone } from '../profileApi'
import BottomSheetTextBox from '../../../shared/component/BottomSheetTextBox'
import InternationalPhoneInput from '../../../shared/component/InternationalPhoneInput'
import { isIOS } from '../../../shared/constants/dimensions'

interface PhoneUpdateBottomSheet {
    onClose?: () => void
}

const PhoneUpdateBottomSheet: FC<PhoneUpdateBottomSheet> = ({
    onClose
}) => {

    // const { me } = useAppSelector(s => s?.profile)
    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);

    const [otpSend, setOtpSend] = useState(false)
    const [otp, setOtp] = useState('')
    const [code, setCode] = useState('')
    const [phone, setPhone] = useState('')
    const [loading, setLoading] = useState(false)
    // const [isFocused, setIsFocused] = useState(false)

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


    const sendOTP = async () => {
        if (!phone) {
            showToast('error', 'Please provide Phone Number.')
            return
        }
        const param = {
            'newPhone': code + phone
        }
        setLoading(true)
        const res = await sendOtpForPhone(param)
        setLoading(false)
        if (res?.success) {
            setOtpSend(true)
            showToast('success', res?.message)
        } else {
            showToast('error', res?.message)
        }
    }

    const otpVerify = async () => {
        const param = {
            otp_new: otp
        }
        setLoading(true)
        const res = await verifyOtpForPhone(param)
        setLoading(false)
        if (res?.success) {
            showToast('success', res?.message)
            getMe(true)
            closeSheet()
        } else {
            showToast('error', res?.message)
        }
    }

    const onTypePhoneNumber = useCallback((e: any) => {
        setCode(e?.code)
        setPhone(e?.number)
    }, [])

    const onFocus = () => {
        // setIsFocused(true)
        sheetRef.current?.snapToIndex(1);
    };

    const onBlur = () => {
        // setIsFocused(false)
        sheetRef.current?.snapToIndex(0);
    };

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
            snapPoints={[isIOS ? '45%' : '35%', '85%']}
            enableDynamicSizing={false}
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior="extend"
            keyboardBlurBehavior="restore"
            android_keyboardInputMode="adjustResize"
            topInset={insets.top}
            style={styles.sheet}
        >
            <BottomSheetScrollView contentContainerStyle={styles.scroll}>
                <Image source={images.otp} style={styles.image} resizeMode='contain' />
                <Text style={styles.heading}>
                    {
                        otpSend ?
                            'Enter verification code'
                            :
                            'Enter New Phone Number'
                    }
                </Text>
                <Text style={styles.subHeading} numberOfLines={2}>
                    {
                        otpSend ?
                            `We’ve sent a code to ${phone}`
                            :
                            `Update Mobile Number`
                    }
                </Text>
                {
                    !otpSend ?
                        <InternationalPhoneInput
                            containerStyle={styles.mt_25}
                            onChangePhoneNumber={onTypePhoneNumber}
                            disabled={otpSend ? true : false}
                            onFocus={onFocus}
                            onBlur={onBlur}
                            // autoFocus
                            onPressEdit={() => {
                                setOtpSend(false)
                            }}
                        />
                        :
                        <BottomSheetTextBox
                            label="Enter OTP"
                            value={otp}
                            keyboardType='number-pad'
                            maxLength={6}
                            placeholder={'6 Digit OTP'}
                            containerStyle={styles.mt_25}
                            onChangeText={setOtp}
                        />
                }

                <View style={[styles.row, { gap: 15, marginTop: 30, }]}>
                    <CustomButton
                        label='Cancel'
                        labelStyle={[styles.buttonLabel, styles.bButtonLabel]}
                        containerStyle={[styles.button, styles.wButton]}
                    />
                    <CustomButton
                        label={otpSend ? 'Verfiy OTP' : 'Send OTP'}
                        loading={loading}
                        labelStyle={styles.buttonLabel}
                        containerStyle={[styles.button]}
                        onPress={otpSend ? otpVerify : sendOTP}
                    />
                </View>
            </BottomSheetScrollView>
        </BottomSheetModal>
    )
}

export default memo(PhoneUpdateBottomSheet)


const styles = StyleSheet.create({
    scroll: {
        flexGrow: 1,
        paddingBottom: 20,
        paddingHorizontal: ms(15),
        // backgroundColor: 'red'
    },
    mt_15: {
        marginTop: 15
    },
    mt_25: {
        marginTop: 25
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
        width: ms(60),
    },
    image: {
        width: 70,
        height: 70,
        alignSelf: 'center'
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(16),
        color: colors.black,
        textAlign: 'center',
        marginTop: 20
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: nf(13),
        color: colors.black,
        textAlign: 'center',
        marginTop: 10
    },
    button: {
        flex: 1,
        height: ms(37)
    },
    buttonLabel: {
        fontSize: nf(13)
    },
    wButton: {
        backgroundColor: colors.bgcolor,
        borderWidth: 1,
        borderColor: colors.grey1
    },
    bButtonLabel: {
        color: colors.black
    },
})