import { View, Text, BackHandler, StyleSheet, Image } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetFooter, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAppSelector } from '../../../redux/store'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { images } from '../../../shared/constants/images'
import { fonts } from '../../../shared/constants/fonts'
import CustomButton from '../../../shared/component/CustomButton'
import { showToast } from '../../../shared/utils/toastConfig'
import { getMe, sendOtpForEmail, verifyOtpForEmail } from '../profileApi'
import BottomSheetTextBox from '../../../shared/component/BottomSheetTextBox'
import { BottomSheetDefaultFooterProps } from '@gorhom/bottom-sheet/lib/typescript/components/bottomSheetFooter/types'

interface EmailUpdateBottomSheet {
    onClose?: () => void
}

const EmailUpdateBottomSheet: FC<EmailUpdateBottomSheet> = ({
    onClose
}) => {

    const { me } = useAppSelector(s => s?.profile)
    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);

    const snapPoints = useMemo(() => ['45%'], []);

    const [otpSend, setOtpSend] = useState(false)
    const [otp, setOtp] = useState('')
    const [email, setEmail] = useState('')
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


    const sendOTP = async () => {
        if (!email) {
            showToast('error', 'Please provide email.')
            return
        }
        const param = {
            'newEmail': email.toLowerCase(),
        }
        setLoading(true)
        const res = await sendOtpForEmail(param)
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
        const res = await verifyOtpForEmail(param)
        setLoading(false)
        if (res?.success) {
            showToast('success', res?.message)
            getMe(true)
            closeSheet()
        } else {
            showToast('error', res?.message)
        }
    }

    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            onPress={closeSheet}
        />
    );


    const renderFooter = (props: React.JSX.IntrinsicAttributes & BottomSheetDefaultFooterProps) => (
        <BottomSheetFooter {...props}>
            <View style={[styles.footer]}>
                <CustomButton
                    label='Cancel'
                    labelStyle={[styles.buttonLabel, styles.bButtonLabel]}
                    containerStyle={[styles.button, styles.wButton]}
                    onPress={closeSheet}
                />
                <CustomButton
                    label={otpSend ? 'Verfiy OTP' : 'Send OTP'}
                    loading={loading}
                    labelStyle={styles.buttonLabel}
                    containerStyle={[styles.button]}
                    onPress={otpSend ? otpVerify : sendOTP}
                />
            </View>
        </BottomSheetFooter>
    );
    return (
        <BottomSheetModal
            ref={sheetRef}
            snapPoints={snapPoints}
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
            footerComponent={renderFooter}
        >
            <BottomSheetScrollView contentContainerStyle={styles.scroll}>
                <Image source={images.otp} style={styles.image} resizeMode='contain' />
                <Text style={styles.heading}>
                    {
                        otpSend ?
                            'Enter verification code'
                            :
                            'Enter New Email ID'
                    }
                </Text>
                <Text style={styles.subHeading} numberOfLines={2}>
                    {
                        otpSend ?
                            `We’ve sent a code to ${email}`
                            :
                            `Update email from ${me?.email} to`
                    }
                </Text>
                {
                    !otpSend ?
                        <BottomSheetTextBox
                            label="Email Id:"
                            value={email}
                            placeholder={'Your New Email Id'}
                            containerStyle={styles.mt_25}
                            onChangeText={setEmail}
                        // autoFocus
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
            </BottomSheetScrollView>
        </BottomSheetModal>
    )
}

export default memo(EmailUpdateBottomSheet)


const styles = StyleSheet.create({
    scroll: {
        // flexGrow: 1,
        paddingBottom: 20,
        paddingHorizontal: ms(15),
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
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        paddingVertical: 10,
        paddingHorizontal: 15,
        // backgroundColor: 'red'
    },
})