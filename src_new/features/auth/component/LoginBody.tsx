import { View, StyleSheet, StyleProp, ViewStyle, Keyboard } from 'react-native'
import React, { FC, useCallback, useEffect, useState } from 'react'
import { ms } from '../../../shared/constants/scale'
import LoginMenuBox from './LoginMenuBox'
import InternationalPhoneInput from '../../../shared/component/InternationalPhoneInput'
import { icons } from '../../../shared/constants/icons'
import CustomOtpInput from '../../../shared/component/CustomOtpInput'
import CustomButton from '../../../shared/component/CustomButton'
import { showToast } from '../../../../src/utils/toast'
import { sendOTP, verifyOTP } from '../authApi'
import { useAppDispatch } from '../../../redux/store'
import { setAuthData, setShowAuthModal, setIsLoggedin } from '../authSlice'
import SocialLogin from './SocialLogin'
import AgreementText from './AgreementText'
import { loadInitialLoggedInAppData } from '../helper/initialContentLoader'
import { recordClevertapEvent } from '../../../shared/clevertap/events'
import { logAnalyticsLogin, logAnalyticsSignup } from '../../../shared/analytics/events'
import BottomSheetTextBox from '../../../shared/component/BottomSheetTextBox'
import { colors } from '../../../shared/constants/colors'
import { isAndroid } from '../../../shared/constants/dimensions'
import { PhoneNumberHintErrorCodes, showPhoneNumberHint } from '@shayrn/react-native-android-phone-number-hint'

interface LoginBodyInterface {
    containerStyle?: StyleProp<ViewStyle>
}

const LoginBody: FC<LoginBodyInterface> = ({
    containerStyle,
}) => {

    const dispatch = useAppDispatch()
    const [activeMenu, setActiveMenu] = useState(1)
    const [otpSend, setOtpSend] = useState(false)
    const [code, setCode] = useState('+91')
    const [contact, setContact] = useState('')
    const [otp, setOtp] = useState('')
    const [loader, setLoader] = useState(false)
    const [otpFocused, setOtpFocused] = useState(false)

    useEffect(() => {
        if (isAndroid) {
            getPhoneNumber()
        }
    }, [])

    const getPhoneNumber = async () => {
        try {
            const phoneNumber = await showPhoneNumberHint({
                showGuidanceDialog: true,
            });
            // console.log(phoneNumber);

            setContact(phoneNumber?.slice(phoneNumber.length - 10))
            // return phoneNumber;
        } catch (error: any) {
            console.log('Failed to get phone number:', error);
            switch (error.code) {
                case PhoneNumberHintErrorCodes.USER_CANCELLED:
                    // User dismissed the picker - no action needed
                    break;
                case PhoneNumberHintErrorCodes.RESOLUTION_REQUIRED:
                case PhoneNumberHintErrorCodes.API_NOT_CONNECTED:
                    // Phone number hints disabled in device settings
                    break;
                case PhoneNumberHintErrorCodes.NETWORK_ERROR:
                    break;
                default:
                    console.log('Unexpected error:', error.message);
            }
        }
    }

    const handleVerifyOtp = () => {
        if (!otp) {
            showToast('error', "Please enter OTP")
            return
        }
        setLoader(true)
        const param = {
            contact: activeMenu === 1 ? code + contact : contact.toLowerCase(),
            otp: otp
        }

        verifyOTP(param).then(res => {
            // console.log(res)
            if (res?.success) {
                recordClevertapEvent(res?.data?.is_new_user === true ? 'Sign Up' : 'Login', { phone: contact, email: '', method: 'otp' })
                dispatch(setAuthData({
                    ...res?.data,
                    platform: 'app'
                }))
                dispatch(setIsLoggedin(true))
                dispatch(setShowAuthModal(false))
                // loadEssentialAppData()
                loadInitialLoggedInAppData()
                res?.data?.is_new_user === true ? logAnalyticsSignup('otp_login') : logAnalyticsLogin('otp_login')
                // logAnalyticsLogin('login')
            } else {
                showToast('error', res?.message)
            }
        }).finally(() => {
            setLoader(false)
        })
    }

    const handleSendOtp = () => {
        Keyboard.dismiss()
        if (contact === '') {
            showToast('error', `Please Provide Your ${activeMenu === 1 ? 'Phone Number' : 'Email'}`)
            return
        }
        setLoader(true)
        const param = {
            contact: activeMenu === 1 ? code + contact : contact.toLowerCase()
        }
        // console.log(param);
        sendOTP(param).then(res => {
            if (res?.success) {
                setOtpSend(true)
                showToast('success', 'OTP has been Successfully sent')
            } else {
                showToast('error', res?.message)
            }
        }).finally(() => {
            setLoader(false)
        })
    }


    const onTypePhoneNumber = useCallback((e: any) => {
        setCode(e?.code)
        setContact(e?.number)
    }, [])

    return (
        <View style={[styles.container, containerStyle, otpFocused && { paddingBottom: 60 }]}>
            <LoginMenuBox onChooseMenu={setActiveMenu} />
            {
                activeMenu === 1 ?
                    <InternationalPhoneInput
                        contact={contact}
                        containerStyle={styles.mt_24}
                        onChangePhoneNumber={onTypePhoneNumber}
                        disabled={otpSend ? true : false}
                        onPressEdit={() => {
                            setOtpSend(false)
                        }}
                    />
                    :
                    <BottomSheetTextBox
                        placeholder={'Enter Email Id'}
                        containerStyle={styles.mt_24}
                        keyboardType='email-address'
                        value={contact}
                        onChangeText={setContact}
                        icon={otpSend ? icons.penciledit : null}
                        onPressIcon={() => {
                            setOtpSend(false)
                        }}
                    />
            }

            {
                otpSend &&
                <CustomOtpInput
                    onFillOTP={setOtp}
                    onPressResend={handleSendOtp}
                    onFocus={() => setOtpFocused(true)}
                    onBlur={() => setOtpFocused(false)}
                />
            }

            <CustomButton
                loading={loader}
                label={otpSend ? 'Confirm' : 'Sign In'}
                containerStyle={styles.mt_30}
                onPress={otpSend ? handleVerifyOtp : handleSendOtp}
            />

            <SocialLogin />
            <AgreementText />
        </View>
    )
}

export default LoginBody

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: ms(16),
        paddingTop: 40,
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        backgroundColor: colors.white
    },
    mt_24: {
        marginTop: ms(24)
    },
    mt_30: {
        marginTop: ms(30)
    }
})