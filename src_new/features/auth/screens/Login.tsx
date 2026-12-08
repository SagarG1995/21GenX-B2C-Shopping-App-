import { ImageBackground, StyleSheet } from 'react-native'
import React from 'react'
import { images } from '../../../shared/constants/images'
import AppStatusBar from '../../../shared/component/AppStatusBar'
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'
import LoginHeader from '../component/LoginHeader'
import LoginBody from '../component/LoginBody'

const Login = () => {
    return (
        <ImageBackground
            source={images.loginbg}
            style={styles.background}
            resizeMode="cover">
            <AppStatusBar backgroundColor={'transparent'} barStyle="light-content" />
            <KeyboardAwareScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollView}>
                <LoginHeader />
                <LoginBody />
            </KeyboardAwareScrollView>
        </ImageBackground>
    )
}

export default Login

const styles = StyleSheet.create({
    background: {
        flex: 1
    },
    scrollView: {
        flexGrow: 1,
        // backgroundColor: colors.red1
    }
})
