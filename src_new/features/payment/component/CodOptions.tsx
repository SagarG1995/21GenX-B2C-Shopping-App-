import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { memo, useCallback } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import { useNavigation } from '@react-navigation/native'
import { useAppDispatch } from '../../../redux/store'
import { setPaymentMode } from '../paymentSlice'

const CodOptions = () => {
    const navigation = useNavigation()
    const dispatch = useAppDispatch()

    const onPressCard = useCallback(() => {
        dispatch(setPaymentMode({
            mode: 'cod', data: {
                name: 'Cash On Delivery'
            }
        }))
        navigation.goBack()
    }, [dispatch, navigation])

    return (
        <TouchableOpacity style={styles.card} onPress={onPressCard}>
            <Image source={icons.cash} resizeMode='contain' style={styles.image} />
            <View style={styles.flex1}>
                <Text style={styles.label}>Cash on Delivery</Text>
                <Text style={styles.subLabel}>For safe, contactless and hassle free delivery, pay using card/wallet/netbanking</Text>
            </View>
        </TouchableOpacity>
    )
}

export default memo(CodOptions)

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
        marginLeft: 10
    },
    listContainer: {
        paddingBottom: 10,
        paddingHorizontal: 15,
        backgroundColor: colors.white,
        borderRadius: 8,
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
    },
    image: {
        width: ms(25),
        height: ms(25)
    },
    subLabel: {
        flexShrink: 1,
        fontFamily: fonts.medium,
        fontSize: nf(10),
        color: colors.grey23,
        marginTop: 3,
    },
})