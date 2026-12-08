
import { View, StyleSheet, TouchableOpacity, Image, Text, } from 'react-native'
import React, { FC, memo } from 'react'
import RootHeader from '../../../shared/component/RootHeader'
import { icons } from '../../../shared/constants/icons'
import { ms, nf } from '../../../shared/constants/scale'
import { useNavigation } from '@react-navigation/native'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { setShowAuthModal } from '../../auth/authSlice'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'

interface HeaderInterface {
    heading?: string
    transparentHeader?: boolean
}

const Header: FC<HeaderInterface> = ({
    heading = "Wallet",
    transparentHeader = false
}) => {

    const dispatch = useAppDispatch()
    const isLoggedin = useIsLoggedIn()
    const { wishlistIds } = useAppSelector(state => state.wishlist)
    const navigation = useNavigation<any>()
    const { unreadChatCount } = useAppSelector(s => s?.chat)


    return (
        <RootHeader containerStyle={[styles.container, transparentHeader && { backgroundColor: 'transparent' }]}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Image source={icons.arrowleft} style={[styles.backIcon, transparentHeader && { tintColor: colors.white }]} resizeMode='contain' tintColor={transparentHeader ? colors.white : colors.black} />
            </TouchableOpacity>
            <View style={styles.menuButton} />
            <View style={styles.menuButton} />
            <View style={styles.flex1} >
                <Text style={[styles.heading, transparentHeader && { color: colors.white }]}>
                    {heading}
                </Text>
            </View>

            <TouchableOpacity style={[styles.menuButton]} onPress={() => navigation.navigate('wishlist')}>
                <View style={{}}>
                    {
                        wishlistIds && wishlistIds?.length > 0 &&
                        <View style={styles.counter}>
                            <Text style={styles.counterLabel}>{wishlistIds?.length > 9 ? '9+' : wishlistIds?.length}</Text>
                        </View>
                    }
                    <Image source={icons.heart2} style={[styles.menuIcon, transparentHeader && { tintColor: colors.white }]} tintColor={transparentHeader ? colors.white : colors.black} resizeMode='contain' />
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuButton} onPress={() => isLoggedin ? navigation.navigate('notification') : dispatch(setShowAuthModal(true))}>
                <Image source={icons.bell} style={[styles.menuIcon, transparentHeader && { tintColor: colors.white }]} resizeMode='contain' tintColor={transparentHeader ? colors.white : colors.black} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuButton} onPress={() => isLoggedin ? navigation.navigate('chatlist') : dispatch(setShowAuthModal(true))}>
                <View>
                    {
                        unreadChatCount > 0 &&
                        <View style={styles.counter}>
                            <Text style={[styles.counterLabel, transparentHeader && { color: colors.white }]}>{unreadChatCount}</Text>
                        </View>
                    }
                    <Image source={icons.chatblack} style={[styles.menuIcon, transparentHeader && { tintColor: colors.white }]} resizeMode='contain' tintColor={transparentHeader ? colors.white : colors.black} />
                </View>
            </TouchableOpacity>
        </RootHeader>
    )
}

export default memo(Header)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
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
        height: ms(25)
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
        height: ms(20)
    },
    counter: {
        position: 'absolute',
        backgroundColor: colors.black,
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
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.white
    }
})