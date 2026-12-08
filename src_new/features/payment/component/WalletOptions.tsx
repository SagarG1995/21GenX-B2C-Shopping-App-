import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from 'react-native'
import React, { memo, useCallback, useState } from 'react'
import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { setPaymentMode } from '../paymentSlice'
import { useNavigation } from '@react-navigation/native'
import CacheImage from '../../../shared/component/CacheImage'

const WalletOptions = () => {
    const navigation = useNavigation()
    const dispatch = useAppDispatch()
    const { wallets } = useAppSelector(state => state.payment)
    const [isOpen, setIsOpen] = useState(false)


    const onPressCard = useCallback((data: any) => {
        dispatch(setPaymentMode({
            mode: 'wallet', data
        }))
        navigation.goBack()
    }, [dispatch, navigation])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={[styles.card, { marginTop: 0, backgroundColor: colors.bgcolor }]} onPress={() => onPressCard(item)}>
                {
                    item?.icon ?
                        <CacheImage uri={item?.icon} resizeMode='contain' style={styles.wIcon} />
                        :
                        <View style={styles.rupeeIconContainer}>
                            <Text style={[styles.rupee]}>₹</Text>
                        </View>
                }
                <View style={styles.flex1}>
                    <Text style={[styles.name]}>
                        {item?.name}
                    </Text>
                </View>
            </TouchableOpacity>
        )
    }, [onPressCard])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    const emptyList = useCallback(() => <Text style={styles.label}>No Wallet Found.</Text>, [])

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.card} onPress={() => setIsOpen(!isOpen)}>
                <View style={styles.row}>
                    <Image source={icons.wallet} resizeMode='contain' style={styles.image} />
                    <Text style={styles.label}>Wallet</Text>
                </View>
                <Image source={icons.arrowleft} resizeMode='contain' style={[styles.icon, isOpen && { transform: [{ rotate: '90deg' }] }]} />
            </TouchableOpacity>
            {
                isOpen &&
                <View style={[styles.listContainer]}>
                    <Text style={styles.subHeading}>Available Wallets: </Text>
                    <FlatList
                        data={wallets}
                        keyExtractor={(_, i) => i + ''}
                        renderItem={renderItem}
                        ItemSeparatorComponent={separator}
                        ListEmptyComponent={emptyList}
                        style={{
                            marginTop: 10
                        }}
                    />
                </View>
            }
        </View>
    )
}

export default memo(WalletOptions)

const styles = StyleSheet.create({
    container: {
        marginTop: ms(0)
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    flex1: {
        flex: 1,
        marginLeft: 10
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
            rotate: '270deg'
        }]
    },
    wIcon: {
        width: ms(20),
        height: ms(20),
        borderRadius: 10
    },
    image: {
        width: ms(22),
        height: ms(22)
    },
    listContainer: {
        paddingBottom: 10,
        paddingHorizontal: 15,
        backgroundColor: colors.white,
        borderRadius: 8,
    },
    subHeading: {
        fontFamily: fonts.medium,
        fontSize: nf(10),
        color: colors.grey23,
        marginTop: 10
    },
    separator: {
        marginTop: 8
    },
    rupeeIconContainer: {
        width: 25,
        height: 25,
        backgroundColor: colors.grey39,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    rupee: {
        fontFamily: fonts.bold,
        fontSize: nf(11),
        color: colors.black
    },
    name: {
        fontFamily: fonts.semiBold,
        fontSize: nf(11),
        color: colors.black,
        textTransform: 'uppercase'
    },
})