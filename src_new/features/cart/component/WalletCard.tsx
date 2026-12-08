import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { memo } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { setIsWalletAdded } from '../cartSlice'
import { useNavigation } from '@react-navigation/native'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { setShowAuthModal } from '../../auth/authSlice'
import { formatPrice } from '../../../shared/utils/formatPrice'

const WalletCard = () => {

    const navigation = useNavigation<any>()
    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const { cartMetaData, isWalletAdded } = useAppSelector(state => state.cart)
    const walletBalance = cartMetaData?.wallet?.balance
    const useAmount = cartMetaData?.wallet?.useAmount
    // console.log(cartMetaData);

    const onPress = () => {
        dispatch(setIsWalletAdded(!isWalletAdded))
    }

    if (!isLoggedIn) return null
    return (
        <View style={styles.container}>
            <View style={styles.rowBtw}>
                <Text style={styles.label}>GenX Wallet Balance</Text>
                <Text style={styles.buttonLabel} onPress={() => !isLoggedIn ? dispatch(setShowAuthModal(true)) : navigation.navigate('rechargewallet')}>Add Money</Text>
            </View>

            <View style={[styles.card, !useAmount && { opacity: 0.5 }]}>
                <Image source={icons.wallet2} resizeMode='contain' style={styles.icon} />
                <View style={styles.flex1}>
                    <Text style={styles.text} numberOfLines={2}>Use ₹{formatPrice(useAmount)} From Genx Wallet</Text>
                    {
                        !isWalletAdded ?
                            <Text style={[styles.text2]}>
                                Wallet balance:
                                ₹{formatPrice(walletBalance)}
                            </Text>
                            :
                            <Text style={[styles.text2]}>
                                Remaining balance:
                                ₹0
                            </Text>
                    }
                </View>
                <TouchableOpacity onPress={onPress} disabled={!useAmount}>
                    <Image source={isWalletAdded ? icons.checkboxactive : icons.checkboxinactive} resizeMode='contain' style={styles.checkbox} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default memo(WalletCard)

const styles = StyleSheet.create({
    container: {
        marginTop: ms(30)
    },
    rowBtw: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    flex1: {
        flex: 1,
        paddingLeft: 10
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: nf(14),
        color: colors.black
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black,
        // textDecorationLine: 'underline'
    },
    card: {
        padding: ms(15),
        backgroundColor: colors.white,
        marginTop: 8,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center'
    },
    icon: {
        width: ms(30),
        height: ms(30)
    },
    text: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.black
    },
    text2: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.black,
        marginTop: 3
    },
    checkbox: {
        width: ms(25),
        height: ms(25)
    }
})