import { View, Text, StyleSheet, TextInput, TouchableOpacity, StyleProp, ViewStyle, KeyboardTypeOptions, TextStyle } from 'react-native'
import React, { FC, memo, useCallback, } from 'react'
import { colors } from '../constants/colors'
import { fonts } from '../constants/fonts'

interface CustomInputInterface {
    multiline?: boolean,
    numberOfLines?: number,
    label?: string,
    value?: string,
    placeholder?: string,
    containerStyle?: StyleProp<ViewStyle>,
    inputContainer?: StyleProp<ViewStyle>,
    inputStyle?: StyleProp<TextStyle>,
    keyboardType?: KeyboardTypeOptions,
    showInlineUpdate?: boolean,
    showUpperLineUpdate?: boolean,
    showCounter?: boolean,
    editable?: boolean,
    onPressInlineUpdate?: () => void,
    onPressUpperlineUpdate?: () => void,
    onChangeText?: (v: string) => void,
    errMessage?: string,
    maxLength?: undefined | number,
    rightIcon?: any,

    showRightButton?: boolean,
    rightButtonLabel?: string,
    onPressRightButton?: () => void,
    onSubmitEditing?: (data: any) => void,
    onBlur?: () => void
}

const CustomInput: FC<CustomInputInterface> = ({
    multiline = false,
    numberOfLines = 1,
    label,
    value = "",
    placeholder,
    containerStyle,
    inputContainer,
    inputStyle,
    keyboardType = "default",
    editable = true,
    showCounter = false,
    showInlineUpdate = false,
    showUpperLineUpdate = false,
    onPressInlineUpdate,
    onPressUpperlineUpdate,
    onChangeText,
    errMessage,
    maxLength = undefined,
    rightIcon,
    showRightButton = false,
    rightButtonLabel = "",
    onPressRightButton,
    onSubmitEditing,
    onBlur
}) => {

    // const [textValue, setTextValue] = useState<string>(value ?? "")

    const _onChangeText = useCallback((e: any) => {
        onChangeText?.(e)
    }, [onChangeText])


    const _onBlur = () => {
        onBlur &&
            onBlur()
    }

    return (
        <View style={[styles.container, containerStyle]}>
            <View style={styles.row}>
                {
                    label &&
                    <Text style={styles.label}>{label}</Text>
                }
                {
                    showUpperLineUpdate &&
                    <TouchableOpacity style={{ marginRight: 15 }} onPress={onPressUpperlineUpdate}>
                        <Text style={styles.textBtn}>Update</Text>
                    </TouchableOpacity>
                }
            </View>
            {
                errMessage &&
                <Text style={styles.err}>{errMessage}</Text>
            }
            <View style={[styles.inputContainer, label && { marginTop: 8 }, inputContainer]}>
                <TextInput
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                    value={value}
                    placeholder={placeholder}
                    placeholderTextColor={colors.grey2}
                    textAlignVertical='auto'
                    style={[styles.input, inputStyle]}
                    keyboardType={keyboardType}
                    onChangeText={_onChangeText}
                    editable={editable}
                    onBlur={_onBlur}
                    maxLength={maxLength}
                    onSubmitEditing={(e) =>
                        onSubmitEditing && onSubmitEditing(e.nativeEvent.text)
                    }
                />
                {
                    rightIcon &&
                    <TouchableOpacity style={{ paddingHorizontal: 15, paddingVertical: 10 }} onPress={onPressRightButton}>
                        {rightIcon}
                    </TouchableOpacity>
                }
                {
                    showInlineUpdate &&
                    <TouchableOpacity style={{ paddingHorizontal: 15, paddingVertical: 10 }} onPress={onPressInlineUpdate}>
                        <Text style={styles.textBtn}>Update</Text>
                    </TouchableOpacity>
                }
                {
                    showRightButton &&
                    <TouchableOpacity style={{ paddingHorizontal: 15, paddingVertical: 10 }} onPress={onPressRightButton}>
                        <Text style={styles.textBtn}>{rightButtonLabel}</Text>
                    </TouchableOpacity>
                }
                {
                    showCounter &&
                    <Text style={styles.counter}>{value?.length || 0}/20</Text>
                }
            </View>
        </View>
    )
}

export default memo(CustomInput)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'red'
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: colors.grey22,
        borderWidth: 1,
        borderRadius: 8,
    },
    input: {
        flex: 1,
        height: 38,
        fontFamily: fonts.regular,
        fontSize: 13,
        color: colors.black,
        paddingLeft: 10,
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: 14,
        color: colors.black
    },
    textBtn: {
        fontFamily: fonts.semiBold,
        fontSize: 13,
        color: colors.black,
        textDecorationLine: 'underline'
    },
    err: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.red2
    },
    counter: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.black,
        marginRight: 10
    }
})