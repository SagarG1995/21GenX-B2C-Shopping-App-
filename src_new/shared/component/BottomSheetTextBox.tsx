
import { View, Text, StyleSheet, TextInputProps, TouchableOpacity, Image, ImageSourcePropType, StyleProp, ViewStyle, TextStyle } from 'react-native'
import React, { FC, } from 'react'
import { fonts } from '../constants/fonts'
import { colors } from '../constants/colors'
import { ms, nf } from '../constants/scale'
import { BottomSheetTextInput } from '@gorhom/bottom-sheet'

interface BottomSheetTextBoxInterface extends TextInputProps {
    label?: string,
    error?: string
    icon?: ImageSourcePropType,
    inputStyle?: StyleProp<ViewStyle>,
    labelStyle?: StyleProp<TextStyle>,
    showLetterCounter?: boolean,
    letterLimit?: number,
    containerStyle?: StyleProp<ViewStyle>,
    inputContainer?: any,
    placeholderTextColor?: string
    onPressIcon?: () => void
}

const BottomSheetTextBox: FC<BottomSheetTextBoxInterface> = ({
    label,
    icon,
    error,
    inputStyle,
    labelStyle,
    letterLimit = 100,
    showLetterCounter = false,
    containerStyle,
    inputContainer,
    onPressIcon,
    placeholderTextColor = colors.grey1,
    ...rest
}) => {


    const onChangeText = (e: any) => {
        if (showLetterCounter) {
            if (e.length > letterLimit) {
                return
            }
        }
        rest?.onChangeText?.(e)
    }

    return (
        <View style={[styles.container, containerStyle]}>
            {
                label &&
                <Text style={[styles.label, labelStyle]}>{label}</Text>
            }
            <View style={[styles.inputContainer, inputContainer, (error?.trim() && rest?.editable !== false) && { borderColor: colors.red2 }, (rest?.editable === false) && { backgroundColor: colors.grey2 }, !label && { marginTop: 0 }]}>
                <BottomSheetTextInput
                    {...rest}
                    onChangeText={onChangeText}
                    style={[styles.input, inputStyle,]}
                    placeholderTextColor={placeholderTextColor}
                />

                {
                    icon &&
                    <TouchableOpacity style={styles.iconButton} onPress={onPressIcon}>
                        <Image source={icon} style={styles.icon} resizeMode='contain' />
                    </TouchableOpacity>
                }
            </View>
            {
                (error?.trim() && rest?.editable !== false) &&
                <Text style={styles.error}>{error}</Text>
            }
        </View>
    )
}

export default BottomSheetTextBox

const styles = StyleSheet.create({
    container: {

    },
    scrollOptionsContainer: {

    },
    label: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.black
    },
    inputContainer: {
        height: ms(40),
        flexDirection: 'row',
        borderColor: colors.grey9,
        borderWidth: 1,
        marginTop: ms(8),
        borderRadius: ms(10),
        overflow: 'hidden',
    },
    input: {
        flex: 1,
        paddingTop: 0,
        paddingBottom: 0,
        margin: 0,
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        paddingLeft: 14,
    },
    iconButton: {
        justifyContent: 'center',
        paddingHorizontal: 10
    },
    icon: {
        width: ms(20),
        height: ms(20),
    },
    error: {
        flexShrink: 1,
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.red2,
        textTransform: 'capitalize',
        marginTop: ms(3),
        marginLeft: ms(5),
    }
})