import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo } from 'react'
import { ms, nf } from '../../../shared/constants/scale'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { useAppSelector } from '../../../redux/store'
import { icons } from '../../../shared/constants/icons'
import { formatPrice } from '../../../shared/utils/formatPrice'
import { useNavigation } from '@react-navigation/native'

interface PriceSummaryInterface {
    isBuyNow?: boolean
}
const PriceSummary: FC<PriceSummaryInterface> = ({
    isBuyNow = false
}) => {

    const navigation = useNavigation<any>()
    const { cartMetaData, isWalletAdded } = useAppSelector(state => state?.cart)
    // console.log(cartMetaData);

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Bag Summary</Text>
            <View style={styles.card}>
                <View style={[styles.rowBtw]}>
                    <Text style={[styles.text]}>Total MRP</Text>
                    <Text style={styles.value}>₹{formatPrice(cartMetaData?.sub_total)}</Text>
                </View>
                <View style={[styles.rowBtw, styles.mt_6]}>
                    <Text style={[styles.text]}>Discount on MRP:</Text>
                    <Text style={styles.value}>- ₹{formatPrice(cartMetaData?.discount)}</Text>
                </View>
                <View style={[styles.rowBtw, styles.mt_6]}>
                    <Text style={[styles.text]}>Coupon Discount:</Text>
                    {
                        +cartMetaData?.coupon_discount === 0 ?
                            <TouchableOpacity onPress={() => navigation.navigate('checkoutcoupons', { isBuyNow })}>
                                <Text style={styles.buttonLabel}>Apply Coupon</Text>
                            </TouchableOpacity>
                            :
                            <Text style={[styles.value,]}>
                                - ₹{formatPrice(cartMetaData?.coupon_discount)}
                            </Text>
                    }

                </View>
                {
                    isWalletAdded &&
                    <View style={[styles.rowBtw, styles.mt_6, styles.walletRow]}>
                        <View style={[styles.row,]}>
                            <Image source={icons.wallet2} resizeMode='contain' style={styles.icon} />
                            <View style={styles.row}>
                                <Text style={[styles.text, styles.walletLabel, { flex: undefined }]}>
                                    Genx Money:
                                </Text>
                                <View style={styles.appliedContainer}>
                                    <Text style={styles.appliedLabel}>Applied!</Text>
                                </View>
                            </View>
                        </View>
                        <Text style={[styles.value, styles.walletLabel]}>- ₹{formatPrice(cartMetaData?.wallet?.useAmount)}</Text>
                    </View>
                }
                {/* {
                    +cartMetaData?.wallet_balance_use > 0 &&
                    <View style={[styles.rowBtw, styles.mt_6, styles.walletRow]}>
                        <View style={[styles.row,]}>
                            <Image source={icons.wallet2} resizeMode='contain' style={styles.icon} />
                            <View style={styles.row}>
                                <Text style={[styles.text, styles.walletLabel, { flex: undefined }]}>
                                    Genx Money:
                                </Text>
                                <View style={styles.appliedContainer}>
                                    <Text style={styles.appliedLabel}>Applied!</Text>
                                </View>
                            </View>
                        </View>
                        <Text style={[styles.value, styles.walletLabel]}>- ₹{formatPrice(cartMetaData?.wallet_balance_use)}</Text>
                    </View>
                } */}
                <View style={[styles.rowBtw, styles.mt_6]}>
                    <Text style={[styles.text]}>Extra Discount:</Text>
                    <Text style={styles.value}>- ₹{formatPrice(cartMetaData?.extra_discount)}</Text>
                </View>
                <View style={[styles.rowBtw, styles.mt_6]}>
                    <Text style={[styles.text]}>Shipping Fee :</Text>
                    <Text style={[styles.value]}>FREE</Text>
                </View>
                <View style={[styles.rowBtw, { marginTop: 20 }]}>
                    <Text style={[styles.text, { fontFamily: fonts.semiBold }]}>Sub Total</Text>
                    <Text style={[styles.value, { color: colors.green1, fontFamily: fonts.semiBold }]}>₹{formatPrice(cartMetaData?.grand_total)}</Text>
                </View>
                <Text style={[styles.savingsLabel]}>
                    <Text style={{ fontFamily: fonts.bold }}>Congratulations 🎉</Text> You will be saving ₹{formatPrice(cartMetaData?.total_discount)}
                </Text>
            </View>
        </View>
    )
}

export default memo(PriceSummary)

const styles = StyleSheet.create({
    container: {
        marginTop: ms(30)
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rowBtw: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.blue1,
        // textDecorationLine: 'underline'
    },
    mt_6: {
        marginTop: 6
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
    icon: {
        width: ms(20),
        height: ms(20)
    },
    card: {
        padding: ms(15),
        backgroundColor: colors.white,
        marginTop: 8,
        borderRadius: 8,
    },
    text: {
        flex: 1,
        fontFamily: fonts.regular,
        color: colors.black,
        fontSize: nf(12),
        // backgroundColor:'red'
    },
    value: {
        fontFamily: fonts.medium,
        color: colors.black,
        fontSize: nf(12),
    },
    savingsLabel: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.green2,
        textAlign: 'center',
        marginTop: 20
    },
    walletRow: {
        backgroundColor: colors.yellow4,
        paddingHorizontal: 8,
        borderRadius: 8,
        paddingVertical: 5
    },
    walletLabel: {
        color: colors.green3,
        fontFamily: fonts.semiBold
    },
    appliedContainer: {
        backgroundColor: colors.green3,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
        marginLeft: 6
    },
    appliedLabel: {
        color: colors.white,
        fontFamily: fonts.semiBold,
        fontSize: nf(10)
    }
})