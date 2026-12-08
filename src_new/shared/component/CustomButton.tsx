import { Text, TouchableOpacity, Image, StyleSheet, ImageProps, ActivityIndicator, StyleProp, ImageStyle, TextStyle, ViewStyle } from 'react-native'
import React, { FC, memo } from 'react'
import { colors } from '../constants/colors'
import { ms, nf } from '../constants/scale'
import { fonts } from '../../../src/utils/variables'

interface CustomButtonInterface {
    label?: string,
    containerStyle?: StyleProp<ViewStyle>,
    labelStyle?: StyleProp<TextStyle>,
    disabledButtonBgColor?: string
    image?: ImageProps,
    imageStyle?: StyleProp<ImageStyle>,
    loaderColor?: string
    loading?: boolean,
    disabled?: boolean
    onPress?: () => void
}

const CustomButton: FC<CustomButtonInterface> = ({
    label,
    containerStyle,
    labelStyle,
    disabledButtonBgColor = colors.transparentBlack,
    image,
    imageStyle,
    loaderColor = colors.white,
    loading = false,
    onPress,
    disabled = false
}) => {


    return (
        <TouchableOpacity disabled={disabled} style={[styles.container, containerStyle, disabled && { backgroundColor: disabledButtonBgColor }]} onPress={onPress}>
            {
                (!loading && image) &&
                <Image
                    source={image}
                    resizeMode="contain"
                    style={[styles.image, imageStyle]}
                />
            }
            {
                loading ?
                    <ActivityIndicator animating color={loaderColor} size={'small'} />
                    :
                    <Text style={[styles.label, labelStyle, image && styles.ml_10, disabled && { color: colors.white }]}>{label}</Text>
            }
        </TouchableOpacity>
    )
}

export default memo(CustomButton)

const styles = StyleSheet.create({
    container: {
        // height: 46,
        height: ms(45),
        backgroundColor: colors.black,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    ml_10: {
        marginLeft: 10
    },
    image: {
        width: ms(20),
        height: ms(20)
    },
    label: {
        fontFamily: fonts.regular,
        fontSize: nf(14),
        color: colors.white,
        textAlign: 'center'
    }
})
