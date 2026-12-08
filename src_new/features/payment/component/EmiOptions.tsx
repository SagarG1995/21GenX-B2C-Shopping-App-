import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { memo, useState } from 'react'
import { icons } from '../../../shared/constants/icons'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { useNavigation } from '@react-navigation/native'
import { useAppSelector } from '../../../redux/store'

const EmiOptions = () => {
    const { cartMetaData } = useAppSelector(state => state?.cart)
    const navigation = useNavigation<any>()
    const [isOpen, setIsOpen] = useState(false)

    if (cartMetaData?.grand_total <= 3000) {
        return null
    }
    return (
        <TouchableOpacity style={styles.card} onPress={() => setIsOpen(!isOpen)} onPressIn={() => navigation.navigate('emiproviderselection')}>
            <View style={styles.row}>
                <Image source={icons.creditcard} resizeMode='contain' style={styles.image} />
                <Text style={styles.label}>EMIs</Text>
            </View>
            <Image source={icons.arrowleft} resizeMode='contain' style={[styles.icon]} />
        </TouchableOpacity>
    )
}

export default memo(EmiOptions)

const styles = StyleSheet.create({
    container: {

    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    image: {
        width: ms(25),
        height: ms(25)
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        backgroundColor: colors.white,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginTop: 10
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: nf(13),
        color: colors.black,
        marginLeft: 8
    },
    icon: {
        width: ms(20),
        height: ms(20),
        transform: [{
            rotate: '180deg'
        }]
    },
})