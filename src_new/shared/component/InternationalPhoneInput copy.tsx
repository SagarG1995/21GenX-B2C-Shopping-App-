import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, useCallback, useState } from 'react'
import { fonts } from '../../../src/utils/variables'
import { nf } from '../constants/scale'
import { colors } from '../constants/colors'
import PhoneInput from 'react-native-international-phone-number'
import { icons } from '../constants/icons'

interface InternationalPhoneInputInterface {
    containerStyle?: any
    label?: string
    labelStyle?: any
    disabled?: boolean
    autoFocus?: boolean
    onChangePhoneNumber?: (number: any) => void
    onPressEdit?: () => void
    onFocus?: () => void
    onBlur?: () => void
}

const InternationalPhoneInput: FC<InternationalPhoneInputInterface> = ({
    label,
    labelStyle,
    containerStyle,
    disabled = false,
    autoFocus = false,
    onChangePhoneNumber,
    onPressEdit,
    onFocus,
    onBlur
}) => {

    const [value, setValue] = useState('')
    const [country, setCountry] = useState<any>(null)
    const [countryCode, setCountryCode] = useState('+91')

    const handleInputValue = useCallback((phoneNumber: string) => {
        setValue(phoneNumber)
        const number = (phoneNumber).replace(/\s/g, '')
        onChangePhoneNumber?.({ code: countryCode, number: number })
    }, [onChangePhoneNumber, countryCode])

    const handleSelectedCountry = (c: any) => {
        setCountry(c)
        setCountryCode(c.callingCode)
    }

    return (
        <View style={[styles.container, containerStyle]}>
            {
                label &&
                <Text style={[styles.label, labelStyle]}>{label}</Text>
            }
            <PhoneInput
                value={value}
                autoFocus={autoFocus}
                placeholder="Enter Mobile Number"
                defaultCountry="IN"
                disabled={disabled}
                placeholderTextColor={colors.grey23}
                onChangePhoneNumber={handleInputValue}
                onFocus={onFocus}
                onBlur={onBlur}
                selectedCountry={country}
                onChangeSelectedCountry={handleSelectedCountry}
                phoneInputStyles={{
                    container: {
                        borderWidth: 1,
                        borderColor: colors.grey22,
                        backgroundColor: colors.white,
                        marginTop: label ? 8 : 0,
                    },
                    divider: {
                        width: 0,
                    },
                    callingCode: {
                        fontFamily: fonts.regular,
                        fontSize: nf(14),
                        color: colors.black,
                        marginLeft: -20,
                        marginTop: 1
                    },
                    input: {
                        flex: 1,
                        fontFamily: fonts.regular,
                        fontSize: nf(14),
                        color: colors.black
                    },
                    flagContainer: {
                        backgroundColor: colors.white,
                        borderRightColor: colors.grey25,
                        borderRightWidth: 1
                    },
                    flag: {
                        fontSize: nf(12),
                    }
                }}
                modalStyles={{
                    searchInput: {
                        fontFamily: fonts.regular,
                        fontSize: 12,
                        color: colors.black,
                    },
                    callingCode: {
                        fontFamily: fonts.regular,
                        fontSize: 12,
                        color: colors.black,
                    },
                    countryName: {
                        fontFamily: fonts.regular,
                        fontSize: 12,
                        color: colors.black,
                    }
                }}
            />
            {
                disabled &&
                <TouchableOpacity style={styles.editButton} onPress={onPressEdit}>
                    <Image source={icons.penciledit} style={{ width: 20, height: 20 }} />
                </TouchableOpacity>
            }
        </View>
    )
}

export default InternationalPhoneInput

const styles = StyleSheet.create({
    container: {

    },
    label: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.black
    },
    editButton: {
        zIndex: 999,
        position: 'absolute',
        right: 0,
        top: 0,
        paddingHorizontal: 15,
        height: '100%',
        justifyContent: 'center',
    }
})
