import { View, Text, StyleSheet, Image, TouchableOpacity, StyleProp, ViewStyle } from 'react-native'
import React, { FC } from 'react'
import { WINDOW_HEIGHT } from '../../../shared/constants/dimensions'
import { ms, nf } from '../../../shared/constants/scale'
import { images } from '../../../shared/constants/images'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../../src/utils/variables'

interface LoginHeaderInterface {
    containerStyle?: StyleProp<ViewStyle>
    onSkip?: () => void
}
const LoginHeader: FC<LoginHeaderInterface> = ({
    containerStyle,
    onSkip
}) => {
    return (
        <View style={[styles.container, containerStyle]}>
            <View style={styles.upperRow}>
                <Image source={images.logo} style={styles.logo} resizeMode="contain" />
                <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
                    <Text style={styles.skipTxt}>Skip</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.heading}>Go ahead and set up your account</Text>
            <Text style={styles.subHeading}>Sign in to enjoy the best shopping experience</Text>
        </View>
    )
}

export default LoginHeader

const styles = StyleSheet.create({
    container: {
        height: WINDOW_HEIGHT * 0.24,
        paddingHorizontal: ms(16),
        backgroundColor: colors.black
    },
    upperRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 5,
    },
    logo: {
        width: ms(40),
        height: ms(40)
    },
    skipButton: {
        position: 'absolute',
        right: 1,
        top: -10,
        paddingVertical: 5,
        paddingHorizontal: 10,
    },
    skipTxt: {
        color: colors.white,
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        textAlign: 'center',
        marginVertical: 5,
    },
    heading: {
        color: colors.white,
        fontSize: nf(20),
        fontFamily: fonts.bold,
        marginTop: 'auto'
    },
    subHeading: {
        fontSize: nf(12),
        fontFamily: fonts.medium,
        color: colors.offwhite,
        marginTop: 10,
        marginBottom: 20
    }
})
