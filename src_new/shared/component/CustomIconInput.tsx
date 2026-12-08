import { View, Text, TextInputProps, ImageSourcePropType, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo } from 'react'
import { ms, nf } from '../constants/scale'
import { fonts } from '../../../src/utils/variables'
import { colors } from '../constants/colors'

interface CustomIconInputInterface extends TextInputProps {
    label?: string,
    icon?: ImageSourcePropType,
    inputStyle?: any,
    labelStyle?: any,
    showLetterCounter?: boolean,
    letterLimit?: number,
    containerStyle?: any,
    inputContainer?: any,
    onPressIcon?: () => void
}

const CustomIconInput: FC<CustomIconInputInterface> = ({
    label,
    icon,
    inputStyle,
    labelStyle,
    letterLimit = 100,
    showLetterCounter = false,
    containerStyle,
    inputContainer,
    onPressIcon,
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
            <View style={[
                styles.inputContainer,
                inputContainer,
                (rest?.editable === false) && { backgroundColor: colors.grey1 },
                !label && { marginTop: 0 }
            ]}
            >
                <TextInput
                    {...rest}
                    onChangeText={onChangeText}
                    placeholderTextColor={colors.grey2}
                    style={[styles.input, inputStyle, !label && { marginTop: 0 }]}
                />
                {
                    icon &&
                    <TouchableOpacity style={styles.iconButton} onPress={onPressIcon}>
                        <Image source={icon} style={styles.icon} resizeMode='contain' />
                    </TouchableOpacity>
                }
            </View>
            {/*  */}
        </View>
    )
}

export default memo(CustomIconInput)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'red'
    },

    label: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.black
    },
    inputContainer: {
        height: ms(48),
        flexDirection: 'row',
        borderColor: colors.grey22,
        borderWidth: 1,
        marginTop: 8,
        borderRadius: ms(10),
        overflow: 'hidden',
    },
    input: {
        flex: 1,
        paddingTop: 0,
        paddingBottom: 0,
        margin: 0,
        fontFamily: fonts.medium,
        fontSize: nf(14),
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
    counter: {
        position: 'absolute',
        zIndex: 1,
        right: 14,
        bottom: 5,
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.grey6,
        alignSelf: 'flex-end',
    }
})