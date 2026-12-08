import { View, StyleSheet, TouchableOpacity, Image, Text } from 'react-native'
import React, { FC, memo } from 'react'
import RootHeader from '../../../shared/component/RootHeader'
import { icons } from '../../../shared/constants/icons'
import { ms, nf } from '../../../shared/constants/scale'
import { images } from '../../../shared/constants/images'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { useNavigation } from '@react-navigation/native'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { setShowAuthModal } from '../../auth/authSlice'

interface Header {
    transparent?: boolean
}

const Header: FC<Header> = ({
    transparent = false
}) => {

    const dispatch = useAppDispatch()
    const isLoggedin = useIsLoggedIn()
    const navigation = useNavigation<any>()
    const { cartProductIds } = useAppSelector(state => state.cart)
    const { unreadChatCount } = useAppSelector(s => s?.chat)

    return (
        <RootHeader containerStyle={transparent && { backgroundColor: 'transparent' }}>
            <View style={styles.container}>
                <View style={styles.menuRow} />
                <View style={styles.logoContainer}>
                    <Image source={images.logo} resizeMode="contain" style={styles.logo} />
                </View>
                <View style={[styles.menuRow, { paddingRight: 5 }]}>
                    <TouchableOpacity style={styles.iconContainer} onPress={() => navigation.navigate('checkout')}>
                        <View style={{}}>
                            {
                                cartProductIds?.length > 0 &&
                                <View style={styles.counter}>
                                    <Text style={styles.counterLabel}>{cartProductIds?.length > 9 ? '9+' : cartProductIds?.length}</Text>
                                </View>
                            }
                            <Image source={icons.bag} style={styles.icon} resizeMode='contain' />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconContainer} onPress={() => isLoggedin ? navigation.navigate('notification') : dispatch(setShowAuthModal(true))}>
                        <Image source={icons.bell} style={styles.icon} resizeMode="contain" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconContainer} onPress={() => isLoggedin ? navigation.navigate('chatlist') : dispatch(setShowAuthModal(true))}>
                        <View>
                            {
                                unreadChatCount > 0 &&
                                <View style={styles.counter}>
                                    <Text style={styles.counterLabel}>{unreadChatCount > 9 ? '9+' : unreadChatCount}</Text>
                                </View>
                            }
                            <Image source={icons.chatblack} style={styles.icon} resizeMode='contain' />
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </RootHeader>
    )
}

export default memo(Header)

const styles = StyleSheet.create({
    container: {
        height: ms(55),
        flexDirection: 'row',
    },
    menuRow: {
        width: SCREEN_WIDTH * 0.4,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        // backgroundColor: 'red'
    },
    logoContainer: {
        width: SCREEN_WIDTH * 0.2,
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: ms(30),
        height: ms(30)
    },
    iconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 5,
        paddingHorizontal: ms(8),
        // backgroundColor: 'red'
    },
    icon: {
        width: ms(20),
        height: ms(20),
        // backgroundColor: 'red'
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
