import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native'
import React, { memo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useAppDispatch } from '../../../redux/store'
import { setShowAuthModal } from '../../auth/authSlice'
import { icons } from '../../../shared/constants/icons'
import { isIOS } from '../../../shared/constants/dimensions'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { logout } from '../../auth/helper/logout'
import DeviceInfo from 'react-native-device-info'

const ProfileMenu = () => {

    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const navigation = useNavigation<any>()

    const openAuthModal = () => {
        dispatch(setShowAuthModal(true))
    }

    const megamenu = [
        {
            title: 'Help',
            menu: [
                {
                    heading: 'Advisor',
                    subtitle: 'Chat with us with your problems.',
                    icon: icons.chatblack,
                    onPress: () => isLoggedIn ? navigation.navigate('chatlist') : openAuthModal()
                }
            ]
        },
        {
            title: 'Orders & Wishlist',
            menu: [
                {
                    heading: 'Orders',
                    subtitle: 'View and track recent orders',
                    icon: icons.solarboxlinear,
                    // onPress: () => navigation.navigate('orderreviewform')
                    onPress: () => isLoggedIn ? navigation.navigate('orders') : openAuthModal()
                },
                {
                    heading: 'Coupons',
                    subtitle: 'View all coupons',
                    icon: icons.coupon,
                    onPress: () => isLoggedIn ? navigation.navigate('coupons') : openAuthModal()
                },
                // {
                //     heading: "Pre-Book Orders",
                //     subtitle: "View and track recent pre book orders",
                //     icon: icons.solarboxlinear,
                //     onPress: () => isLoggedIn ? navigation.navigate("prebookorders") : openAuthModal()
                // },
                {
                    heading: 'Wishlist',
                    subtitle: 'Represents saving favourites.',
                    icon: icons.heart2,
                    onPress: () => isLoggedIn ? navigation.navigate('wishlist') : openAuthModal()
                },
                {
                    heading: 'Address',
                    subtitle: 'View your saved addresses.',
                    icon: icons.location,
                    onPress: () => isLoggedIn ? navigation.navigate('address', { fromRoute: 'profile' }) : openAuthModal()
                },
                {
                    heading: 'History',
                    subtitle: 'Symbolizes viewing or browsing.',
                    icon: icons.clockthin,
                    onPress: () => isLoggedIn ? navigation.navigate('history') : openAuthModal()
                }
            ]
        },
        {
            title: 'Payment & Credits',
            menu: [
                // {
                //     heading: "GenX Credit",
                //     subtitle: "Check your credit balance.",
                //     icon: icons.creditcard,
                //     onPress: () => navigation.navigate("credit")
                // },
                {
                    heading: 'GenX Wallet',
                    subtitle: 'View wallet balance and history.',
                    icon: icons.wallet,
                    onPress: () => isLoggedIn ? navigation.navigate('wallet') : openAuthModal()
                },
                // {
                //     heading: 'Payment Options',
                //     subtitle: 'Manage saved payment methods.',
                //     icon: icons.cash,
                //     onPress: () => isLoggedIn ? navigation.navigate('paymentmethods') : openAuthModal()
                // }
            ]
        },
        {
            title: 'Returns & Support',
            menu: [
                {
                    heading: 'Contact Us',
                    subtitle: 'Reach customer support.',
                    icon: icons.support,
                    onPress: () => navigation.navigate('contact')
                }
            ]
        },
        {
            title: 'Policies & Legal',
            menu: [
                {
                    heading: 'Cancellation and Refund',
                    subtitle: 'Cancelled orders and track refunds.',
                    icon: icons.refund,
                    onPress: () => navigation.navigate('policy', { type: 'cancellation' })
                },
                {
                    heading: 'Privacy Policy',
                    subtitle: 'How we handle your data.',
                    icon: icons.lock,
                    onPress: () => navigation.navigate('policy', { type: 'privacy' })
                },
                {
                    heading: 'Terms of Use',
                    subtitle: 'Service terms and conditions.',
                    icon: icons.file,
                    onPress: () => navigation.navigate('policy', { type: 'terms' })
                },
                {
                    heading: 'Warranty Policy',
                    subtitle: 'Product warranty info.',
                    icon: icons.shield,
                    onPress: () => navigation.navigate('policy', { type: 'warranty' })

                },
                {
                    heading: 'Shipping Policy',
                    subtitle: 'Delivery details and rates.',
                    icon: icons.truck,
                    onPress: () => navigation.navigate('policy', { type: 'shipping' })
                }
            ]
        },
        {
            title: 'FAQ',
            menu: [
                {
                    heading: 'FAQ',
                    subtitle: 'Frequently Asked Questions',
                    icon: icons.truck,
                    onPress: () => navigation.navigate('faq')
                }
            ]
        }
    ]

    return (
        <View style={styles.container}>
            {
                megamenu.map((item, index) =>
                    <View style={styles.menuContainer} key={index + '#'}>
                        <Text style={styles.heading}>{item.title}</Text>
                        <View style={{ backgroundColor: colors.white, paddingHorizontal: 15, borderRadius: 8 }}>
                            {
                                item.menu.map((itm: any, idx: number) =>
                                    <TouchableOpacity style={[styles.menuCard, ((idx + 1) === item.menu.length) && { borderBottomWidth: 0 }]} key={idx + 1 + ''} onPress={itm.onPress}>
                                        <Image source={itm.icon} style={styles.icons} resizeMode='contain' />
                                        <View style={{ flex: 1, marginLeft: 10 }}>
                                            <Text style={styles.title}>{itm?.heading}</Text>
                                            <Text style={styles.subtitle}>{itm?.subtitle}</Text>
                                        </View>
                                        <Image source={icons.rightarrow} style={[styles.icons]} resizeMode='contain' />
                                    </TouchableOpacity>
                                )
                            }
                        </View>
                    </View>
                )
            }

            {
                (isIOS && isLoggedIn) &&
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('deleteaccount')}>
                    <Image source={icons.delete} style={styles.icons} resizeMode='contain' />
                    <Text style={[styles.title, { marginLeft: 10, color: colors.red2 }]}>Delete Your Account</Text>
                </TouchableOpacity>
            }

            {
                isLoggedIn &&
                <TouchableOpacity style={styles.button} onPress={logout}>
                    <Image source={icons.logout} style={styles.icons} />
                    <Text style={[styles.title, { marginLeft: 10, color: colors.red2 }]}>Logout</Text>
                </TouchableOpacity>
            }

            <View style={styles.versionContainer}>
                <Text style={styles.version}>
                    Version: {DeviceInfo.getVersion()}
                </Text>
                <Text style={styles.version}>
                    Version Name: {DeviceInfo.getBuildNumber()}
                </Text>
                <Text style={styles.version}>
                    Platform: {Platform.OS}
                </Text>
                <Text style={styles.version}>
                    On: {!__DEV__ ? 'Production' : 'Staging'}
                </Text>
            </View>
        </View>
    )
}

export default memo(ProfileMenu)

const styles = StyleSheet.create({
    container: {
        marginTop: 15,
        paddingBottom: 30
    },
    menuContainer: {
        paddingVertical: 10,
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 16,
        color: colors.grey26,
        marginBottom: 15
    },
    menuCard: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 20,
        borderBottomColor: colors.grey24,
        borderBottomWidth: 1
    },
    icons: {
        width: 20,
        height: 20
    },
    title: {
        fontFamily: fonts.semiBold,
        fontSize: 14,
        color: colors.black
    },
    subtitle: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.grey23
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 15,
        backgroundColor: colors.white,
        borderRadius: 8,
        marginTop: 15
    },
    versionContainer: {
        marginTop: 15,
        alignItems: 'flex-end'
    },
    version: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.black
    }
})