import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, useEffect, useState } from 'react'
import { fonts } from '../../../src/utils/variables'
import { ms, nf } from '../constants/scale'
import { colors } from '../constants/colors'
import { icons } from '../constants/icons'
import { countries } from '../utils/countrycodes'
import BottomSheetTextBox from './BottomSheetTextBox'
import { useAppDispatch, useAppSelector } from '../../redux/store'
import { setShowCountryCodeModal } from '../../features/auth/authSlice'

interface InternationalPhoneInputInterface {
    contact?: string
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
    contact,
    label,
    labelStyle,
    containerStyle,
    disabled = false,
    onChangePhoneNumber,
    onPressEdit,
}) => {

    const dispatch = useAppDispatch()
    const { selectedCountryMeta } = useAppSelector(s => s?.auth)
    const [value, setValue] = useState('')
    const [country, setCountry] = useState<any>(countries[0])

    useEffect(() => {
        if (contact) setValue(contact)
    }, [contact])

    useEffect(() => {
        if (selectedCountryMeta) {
            setCountry(selectedCountryMeta)
        }
    }, [selectedCountryMeta])


    const onBlurInput = () => {
        const number = (value).replace(/\s/g, '')
        onChangePhoneNumber?.({ code: country?.callingCode, number: number })
    }

    return (
        <View style={[styles.container, containerStyle]}>
            {
                label &&
                <Text style={[styles.label, labelStyle]}>{label}</Text>
            }

            <View style={styles.inputContainer}>
                <TouchableOpacity style={styles.countryContainer} onPress={() => dispatch(setShowCountryCodeModal(true))}>
                    <Text style={styles.icon}>{country?.flag}</Text>
                    <Image source={icons.arrowupfill} style={styles.downIcon} resizeMode='contain' />
                    <Text style={styles.code}>{country?.callingCode}</Text>
                </TouchableOpacity>
                <BottomSheetTextBox
                    value={value}
                    placeholder='Enter Mobile Number'
                    onChangeText={setValue}
                    containerStyle={{ flex: 1 }}
                    inputContainer={{ borderWidth: 0 }}
                    onBlur={onBlurInput}
                    keyboardType='number-pad'
                    maxLength={10}
                />
            </View>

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
    },
    inputContainer: {
        height: ms(40),
        flexDirection: 'row',
        borderColor: colors.grey9,
        borderWidth: 1,
        borderRadius: ms(10),
        overflow: 'hidden',
    },
    countryContainer: {
        // backgroundColor: 'pink',
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        borderRightColor: colors.grey9,
        borderRightWidth: 1
    },
    downIcon: {
        width: 20,
        height: 20,
        transform: [
            {
                rotate: '-180deg'
            }
        ]
    },
    icon: {
        fontSize: nf(12),
        fontFamily: fonts.regular,
    },
    code: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black
    }
})
