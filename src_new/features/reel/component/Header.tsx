
import { View, StyleSheet, TouchableOpacity, Image, Text, ActivityIndicator, } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import RootHeader from '../../../shared/component/RootHeader'
import { icons } from '../../../shared/constants/icons'
import { ms, nf } from '../../../shared/constants/scale'
import { useNavigation } from '@react-navigation/native'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { onShareProduct } from '../../../shared/share/productShare'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { setShowAuthModal } from '../../auth/authSlice'

interface HeaderInterface {
    productData?: Record<string, any> | null
    transparentHeader?: boolean
}

const Header: FC<HeaderInterface> = ({
    productData,
    transparentHeader = false
}) => {

    const dispatch = useAppDispatch()
    const isLoggedin = useIsLoggedIn()
    const navigation = useNavigation<any>()
    const { unreadChatCount } = useAppSelector(s => s?.chat)
    const [loading, setLoading] = useState(false)
    const { cartProductIds } = useAppSelector(state => state.cart)

    const onShare = useCallback(async () => {
        setLoading(true)
        await onShareProduct(productData)
        setLoading(false)
    }, [productData])


    return (
        <RootHeader containerStyle={[styles.container]}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Image source={icons.arrowleft} style={[styles.backIcon]} resizeMode='contain' tintColor={colors.white} />
            </TouchableOpacity>
            <View style={styles.menuButton} />
            <View style={styles.menuButton} />
            <View style={styles.flex1} />
            {/* <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('search')}>
                <Image source={icons.search} style={[styles.menuIcon,]} resizeMode='contain' tintColor={colors.white} />
            </TouchableOpacity> */}
            <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('checkout')}>
                <View style={{}}>
                    {
                        cartProductIds?.length > 0 &&
                        <View style={styles.counter}>
                            <Text style={styles.counterLabel}>{cartProductIds?.length > 9 ? '9+' : cartProductIds?.length}</Text>
                        </View>
                    }
                    <Image source={icons.bag} style={styles.menuIcon} resizeMode='contain' />
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuButton} onPress={() => isLoggedin ? navigation.navigate('chatlist') : dispatch(setShowAuthModal(true))}>
                <View>
                    {
                        unreadChatCount > 0 &&
                        <View style={styles.counter}>
                            <Text style={[styles.counterLabel, transparentHeader && { color: colors.white }]}>{unreadChatCount > 9 ? '9+' : unreadChatCount}</Text>
                        </View>
                    }
                    <Image source={icons.chatblack} style={[styles.menuIcon]} resizeMode='contain' tintColor={colors.white} />
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuButton} onPress={onShare} >
                {
                    loading ?
                        <ActivityIndicator color={colors.white} animating size={'small'} />
                        :
                        <Image source={icons.share} style={[styles.menuIcon]} resizeMode='contain' tintColor={colors.white} />
                }
            </TouchableOpacity>
        </RootHeader>
    )
}

export default memo(Header)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 10,
        backgroundColor: colors.transparentBlack,
        position: 'absolute',
        width: '100%'
    },
    flex1: {
        flex: 1
    },
    backButton: {
        width: ms(40),
        height: ms(40),
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        width: ms(25),
        height: ms(25),
        tintColor: colors.white
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(13),
        color: colors.black,
        textAlign: 'center'
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.black,
        textAlign: 'center'
    },
    menuButton: {
        width: ms(40),
        height: ms(40),
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuIcon: {
        width: ms(20),
        height: ms(20),
        tintColor: colors.white
    },
    counter: {
        position: 'absolute',
        backgroundColor: colors.grey1,
        width: 16,
        height: 16,
        right: -8,
        top: -8,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    counterLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.black
    }
})