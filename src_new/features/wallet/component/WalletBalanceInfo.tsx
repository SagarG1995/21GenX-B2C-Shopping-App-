import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import CustomButton from '../../../shared/component/CustomButton'
import { getWalletBalance } from '../walletApi'

interface WalletBalanceInfoInterface {

}

const WalletBalanceInfo: FC<WalletBalanceInfoInterface> = ({

}) => {
    const navigation = useNavigation<any>()
    const [loader, setLoader] = useState(false)
    const [balance, setBalance] = useState(0)


    const getBalance = useCallback(async () => {
        setLoader(true)
        const res = await getWalletBalance()
        setLoader(false)
        if (res?.success) {
            setBalance(res?.data?.balance)
        }
    }, [])


    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            getBalance()
        })
        return unsubscribe
    }, [navigation, getBalance])


    return (
        <View style={styles.container}>
            <View style={[styles.rowBtw, styles.borderBottom]}>
                <View style={styles.row}>
                    <Image source={icons.wallet2} resizeMode='contain' style={{ width: 30, height: 30 }} />
                    <Text style={[styles.heading, { marginLeft: 10 }]}>Wallet Balance</Text>
                </View>
                {
                    loader ?
                        <ActivityIndicator color={colors.black} size={"small"} />
                        :
                        <Text style={styles.heading}>₹{balance}</Text>
                }
            </View>
            {/* <View style={[styles.rowBtw, styles.borderBottom]}>
                <Text style={[styles.heading2, { marginLeft: 10 }]}>GenX Credits</Text>
                <Text style={[styles.heading2, { fontFamily: fonts.bold }]}>₹0</Text>
            </View> */}
            <CustomButton
                label='Add Money'
                containerStyle={{
                    width: '100%',
                    marginVertical: 25,
                    height: 44
                }}
                onPress={() => navigation.navigate("rechargewallet")}
            />
        </View>
    )
}

export default memo(WalletBalanceInfo)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        paddingHorizontal: 15,
        // paddingBottom: 8
        marginTop: -60,
        borderRadius: 8
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    rowBtw: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 15
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 16,
        color: colors.black
    },
    heading2: {
        fontFamily: fonts.regular,
        fontSize: 14,
        color: colors.black
    },
    borderBottom: {
        borderBottomColor: colors.grey24,
        borderBottomWidth: 1
    }
})