import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { icons } from '../constants/icons'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useAppDispatch, useAppSelector } from '../../redux/store'
import { isIOS } from '../constants/dimensions'
import { colors } from '../constants/colors'
import { fonts } from '../constants/fonts'
import { images } from '../constants/images'
import { useIsLoggedIn } from '../../features/auth/hooks/useIsLoggedIn'
import { setShowAuthModal } from '../../features/auth/authSlice'

const AppFooterMenu = () => {

    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const { wishlistIds } = useAppSelector(state => state.wishlist)
    const { cartProductIds } = useAppSelector(state => state.cart)
    const { me } = useAppSelector(s => s?.profile)
    const navigation = useNavigation<any>()
    const route = useRoute();
    const screen = route.name

    // console.log(cartProductIds, wishlistIds);

    return (
        <View style={[styles.container]}>
            <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('shop')}>
                <Image source={screen === 'shop' ? icons.shopfill : icons.shop} resizeMode="contain" style={styles.icon} />
                {
                    screen === 'shop' &&
                    <Text style={styles.label}>Shop</Text>
                }
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn]} onPress={() => navigation.navigate('checkout')}>
                <View>
                    <Image source={screen === 'checkout' ? icons.bagblack : icons.bag} resizeMode="contain" style={styles.icon} />
                    {
                        screen === 'checkout' &&
                        <Text style={styles.label}>Cart</Text>
                    }
                    {
                        (cartProductIds?.length > 0) &&
                        <View style={styles.labelContainer}>
                            <Text style={styles.hgText}>{cartProductIds?.length}</Text>
                        </View>
                    }
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn]} onPress={() => navigation.navigate('home')} activeOpacity={1}>
                <View style={styles.homeLogoContainer}>
                    <Image source={images.darklogo} resizeMode="contain" style={styles.logo} />
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn]} onPress={() => isLoggedIn ? navigation.navigate('wishlist') : dispatch(setShowAuthModal(true))}>
                <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Image source={screen === 'wishlist' ? icons.heartfill : icons.heart2} resizeMode="contain" style={styles.icon} tintColor={colors.black} />
                    {
                        screen === 'wishlist' &&
                        <Text style={styles.label}>Wishlist</Text>
                    }
                    {
                        (wishlistIds?.length > 0 && screen !== 'wishlist') &&
                        <View style={styles.labelContainer}>
                            <Text style={styles.hgText}>{wishlistIds?.length > 9 ? '9+' : wishlistIds?.length}</Text>
                        </View>
                    }
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('profile')} >
                {/* {
                        <Image source={icons.user} style={[styles.icon]} resizeMode='contain' />
                } */}
                <Image source={screen === 'profile' ? icons.userfill : icons.user} resizeMode="contain" style={styles.icon} />
                {
                    screen === 'profile' &&
                    <Text style={styles.label}>Profile</Text>
                }
            </TouchableOpacity>
        </View >
    )
}

export default memo(AppFooterMenu)


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        height: 50,
        paddingBottom: isIOS ? 10 : 0,
        backgroundColor: colors.white,
    },
    btn: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        width: isIOS ? 22 : 20,
        height: isIOS ? 22 : 20
    },
    profileIconContainer: {
        borderWidth: 1,
        borderColor: colors.grey1,
        width: 25,
        height: 25,
        borderRadius: 20,
        overflow: 'hidden',
        padding: 1
    },
    profileIcon: {
        width: '100%',
        height: '100%',
        borderRadius: 20,
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: 12,
        color: colors.black,
        marginTop: 5
    },
    homeLogoContainer: {
        marginTop: isIOS ? -2 : -16,
    },
    labelContainer: {
        width: 16,
        height: 16,
        borderRadius: 30 / 2,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        top: -5,
        right: -8,
        backgroundColor: colors.black,
    },
    hgText: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.white,
        textAlign: 'center'
    },
    logo: {
        width: isIOS ? 90 : 80,
        height: isIOS ? 90 : 80
    }
})