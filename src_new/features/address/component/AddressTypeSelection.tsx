import { View, Text, StyleSheet, TouchableOpacity, Image, StyleProp, ViewStyle } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { icons } from '../../../shared/constants/icons'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'

interface AddressTypeSelectionInterface {
    addressType?: any,
    containerStyle?: StyleProp<ViewStyle>,
    onPress?: (type: string) => void
}

const AddressTypeSelection: FC<AddressTypeSelectionInterface> = ({
    addressType,
    containerStyle,
    onPress
}) => {

    const options = [
        { value: 'Home', label: 'Home' },
        { value: 'Office', label: 'Office' },
        { value: 'Others', label: 'Others' },
    ]
    const [selectedOption, setSelectedOption] = useState<any>(addressType ?? "")


    const onPressButton = (value: string) => {
        setSelectedOption(value)
        onPress && onPress(value)
    }

    return (
        <View style={[styles.container, containerStyle]}>
            <Text style={styles.heading}>Type of Address *</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                {
                    options?.map((item, index) =>
                        <TouchableOpacity style={styles.button} key={index + "Check"} onPress={() => onPressButton(item?.value)}>
                            <Image source={selectedOption === item?.value ? icons.radioactive : icons.radioinactive} style={{ width: 20, height: 20 }} resizeMode='contain' />
                            <Text style={styles.label}>{item?.label}</Text>
                        </TouchableOpacity>
                    )
                }
            </View>
        </View>
    )
}

export default memo(AddressTypeSelection)

const styles = StyleSheet.create({
    container: {

    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 14,
        color: colors.black
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10
    },
    label: {
        fontFamily: fonts.regular,
        fontSize: 14,
        color: colors.black,
        marginLeft: 5
    }
})