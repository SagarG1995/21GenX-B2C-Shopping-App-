/* eslint-disable react/no-unstable-nested-components */
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import { transactionmenu } from '../menu'
import { colors } from '../../../shared/constants/colors'
import EmptyPage from '../../../shared/component/EmptyPage'
import { fonts } from '../../../shared/constants/fonts'
import WalletTransactionHistoryCard from './WalletTransactionHistoryCard'
import { getWalletTransaction } from '../walletApi'

interface WallletTransactionHistoryInterface {

}

const WallletTransactionHistory: FC<WallletTransactionHistoryInterface> = ({

}) => {

    const [activeMenu, setActiveMenu] = useState(transactionmenu[0].tag ?? 'all')
    const [transaction, setTransaction] = useState([])
    const [loader, setLoader] = useState(false)


    const getTransaction = useCallback(async () => {
        setLoader(true)
        const res = await getWalletTransaction(activeMenu)
        setLoader(false)
        if (res?.success) {
            setTransaction(res?.data?.wallet?.transactions || [])
        }

    }, [activeMenu])



    useFocusEffect(
        useCallback(() => {
            getTransaction()
        }, [getTransaction])
    )

    const renderItem = useCallback(({ item, index }: any) => {
        return <WalletTransactionHistoryCard data={item} index={index} />
    }, [])

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Transaction History</Text>
            <View style={{ paddingVertical: 15 }}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {
                        transactionmenu.map((item, index) =>
                            <TouchableOpacity style={[styles.menuButton, activeMenu === item.tag && styles.activeMenuButton]} key={index + 'transcmenu'} onPress={() => setActiveMenu(item.tag)}>
                                <Text style={[styles.menuTitle, activeMenu === item.tag && styles.activeMenuTitle]}>{item.title}</Text>
                            </TouchableOpacity>
                        )
                    }
                </ScrollView>
            </View>

            {
                loader ?
                    <View style={{ flex: 1, justifyContent: 'center' }}>
                        <ActivityIndicator color={colors.black} size={'small'} />
                    </View>
                    :
                    <FlatList
                        data={transaction}
                        renderItem={renderItem}
                        keyExtractor={(item, index) => index + 'tran'}
                        ListEmptyComponent={() => <EmptyPage page="wallet-transaction" style={{ width: 170, height: 170 }} />}
                        contentContainerStyle={{
                            flexGrow: 1,
                            paddingBottom: 30,
                        }}
                    />
            }
        </View>
    )
}

export default memo(WallletTransactionHistory)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 20
    },
    heading: {
        fontFamily: fonts.regular,
        fontSize: 14,
        color: colors.black
    },
    menuButton: {
        height: 33,
        paddingHorizontal: 15,
        backgroundColor: colors.white,
        borderColor: colors.grey22,
        borderWidth: 1,
        justifyContent: 'center',
        borderRadius: 8,
        marginRight: 10
    },
    activeMenuButton: {
        backgroundColor: colors.black,
    },
    menuTitle: {
        fontFamily: fonts.medium,
        fontSize: 12,
        color: colors.black
    },
    activeMenuTitle: {
        color: colors.white
    }
})