/* eslint-disable @typescript-eslint/no-unused-vars */
import { View, StyleSheet } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import CustomButton from '../../../shared/component/CustomButton'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { appleLogin, googleLogin } from '../authApi'
import { setAuthData, setIsLoggedin, setShowAuthModal } from '../authSlice'
import { isIOS } from '../../../shared/constants/dimensions'
import { useAppDispatch } from '../../../redux/store'
import { showToast } from '../../../shared/utils/toastConfig'
import { signinWithApple, signInWithGoogle } from '../firebase/firebaseAuthentication'
import { loadEssentialAppData, loadInitialLoggedInAppData } from '../helper/initialContentLoader'
import { recordClevertapEvent } from '../../../shared/clevertap/events'
import { logAnalyticsLogin, logAnalyticsSignup } from '../../../shared/analytics/events'

interface SocialLoginInterface {

}

const SocialLogin: FC<SocialLoginInterface> = ({

}) => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()

    const [isGoogleLogin, setIsGoogleLogin] = useState(false)
    const [isAppleLogin, setIsAppleLogin] = useState(false)



    const resetNavigation = () => {
        // loadEssentialAppData()
        loadInitialLoggedInAppData()
        dispatch(setShowAuthModal(false))
        // navigation.dispatch(
        //     CommonActions.reset({
        //         index: 0,
        //         routes: [
        //             { name: 'home' },
        //         ],
        //     })
        // );
    }

    const continueGoogle = async () => {
        setIsGoogleLogin(true)
        try {

            const signInResponse = await signInWithGoogle()

            if (signInResponse?.success) {
                const param = {
                    idToken: signInResponse?.idToken,
                    provider: 'google'
                }

                setIsGoogleLogin(true)
                googleLogin(param).then(async (res) => {
                    // console.log('googleLogin => ', res);
                    if (res?.success && res?.status === 200) {
                        dispatch(setAuthData({
                            ...res?.data,
                            platform: 'google.com'
                        }))
                        dispatch(setIsLoggedin(true))
                        recordClevertapEvent(res?.data?.is_new_user === true ? 'Sign Up' : 'Login', { phone: '', email: res?.data?.user?.email ?? '', method: 'google_login' })
                        res?.data?.is_new_user === true ? logAnalyticsSignup('google_login') : logAnalyticsLogin('google_login')
                        // logAnalyticsLogin('google')
                        resetNavigation()
                    } else {
                        showToast('error', res?.message)
                    }
                }).finally(() => setIsGoogleLogin(false))
            } else {
                if (signInResponse?.error?.type !== 'cancelled') {
                    showToast('error', 'signInResponse Error: ' + JSON.stringify(signInResponse?.error?.code ?? signInResponse?.error))
                }
            }
        } catch (error) {
            // console.log(error);
        } finally {
            setIsGoogleLogin(false)
        }
    }

    const continueAppleLogin = async () => {
        try {
            setIsAppleLogin(true)
            const appleResponse = await signinWithApple()

            if (appleResponse?.success) {
                const param = {
                    idToken: appleResponse?.idToken
                }
                setIsAppleLogin(true)
                await appleLogin(param).then(res => {
                    // console.log('appleLogin => ', res);
                    if (res?.success && res?.status === 200) {
                        dispatch(setAuthData({
                            // completeProfile: res?.data?.user?.completeProfile,
                            access_token: res?.data?.access_token,
                            refresh_token: res?.data?.refresh_token ?? '',
                            platform: 'apple.com'
                        }))
                        dispatch(setIsLoggedin(true))
                        recordClevertapEvent(res?.data?.is_new_user === true ? 'Sign Up' : 'Login', { phone: '', email: res?.data?.user?.email ?? '', method: 'apple_login' })
                        res?.data?.is_new_user === true ? logAnalyticsSignup('apple_login') : logAnalyticsLogin('apple_login')
                        // logAnalyticsLogin('apple')
                        resetNavigation()
                    } else {
                        showToast('success', res?.message)
                    }
                }).finally(() => setIsAppleLogin(false))
            } else {
                showToast('error', `Something went wrong.${appleResponse?.error?.code ?? appleResponse?.error}`)
            }

        } catch (err) {
            // console.log(error);
        } finally {
            setIsAppleLogin(false)
        }
    }

    return (
        <View style={styles.container}>
            <CustomButton
                label="Continue with Google"
                containerStyle={styles.button}
                labelStyle={styles.labelStyle}
                image={icons.google}
                loading={isGoogleLogin}
                onPress={continueGoogle}
                loaderColor={colors.black}
            />
            {
                isIOS &&
                <CustomButton
                    label="Continue with Apple"
                    containerStyle={styles.button2}
                    image={icons.apple}
                    loading={isAppleLogin}
                    labelStyle={{ color: colors.black }}
                    onPress={continueAppleLogin}
                    loaderColor={colors.black}
                />
            }
        </View>
    )
}

export default memo(SocialLogin)

const styles = StyleSheet.create({
    container: {

    },
    button: {
        marginTop: 20,
        backgroundColor: colors.white,
        borderColor: colors.grey3,
        borderWidth: 1
    },
    labelStyle: {
        color: colors.black,
    },
    button2: {
        backgroundColor: colors.white,
        marginTop: 20,
        borderColor: colors.grey3,
        borderWidth: 1
    },

})