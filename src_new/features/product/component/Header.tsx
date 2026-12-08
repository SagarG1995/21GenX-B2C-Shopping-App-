
import { View, StyleSheet, TouchableOpacity, Image, Text } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import RootHeader from '../../../shared/component/RootHeader'
import { icons } from '../../../shared/constants/icons'
import { ms, nf } from '../../../shared/constants/scale'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { setShowAuthModal } from '../../auth/authSlice'
import { urlToBase64 } from '../../../shared/utils/base64'
import { shareBase64File } from '../../../shared/share/productShare'
interface Header {
    showShareIcon?: boolean
}
const Header: FC<Header> = ({
    showShareIcon = true
}) => {
    const dispatch = useAppDispatch()
    const isLoggedin = useIsLoggedIn()
    const navigation = useNavigation<any>()
    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const { wishlistIds } = useAppSelector(state => state.wishlist)
    const { cartProductIds } = useAppSelector(state => state.cart)
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])

    const onShare = useCallback(async () => {
        const product_slug = productDetailsMeta?.item_slug ?? productDetailsMeta?.product_details?.item_slug
        const product_item_name = productDetailsMeta?.item_name ?? productDetailsMeta?.product_details?.item_name

        const deeplinkurl = 'https://www.21genx.com/share/product/' + product_slug + '/buy/' + product_id
        const message = 'Check this out\n' + product_item_name + ' ' + deeplinkurl + ' on 21GenX'
        const image = productDetailsMeta?.main_img ?? productDetailsMeta?.product_image ?? productDetailsMeta?.product_images?.main_img

        const res = await urlToBase64(image)

        if (res?.success) {
            const mime_type = res?.mimeType
            const base64Str = res?.base64Str

            const fileName = `product_${Date.now()}.jpg`;

            // Write base64 to file
            shareBase64File({
                base64: base64Str,
                mimeType: mime_type,
                fileName: fileName,
                message
            })
        }
    }, [productDetailsMeta, product_id])

    return (
        <RootHeader containerStyle={styles.container}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Image source={icons.arrowleft} style={styles.backIcon} resizeMode='contain' />
            </TouchableOpacity>
            <View style={styles.flex1} />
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
            <TouchableOpacity style={styles.menuButton} onPress={() => isLoggedin ? navigation.navigate('wishlist') : dispatch(setShowAuthModal(true))}>
                <View style={{}}>
                    {
                        wishlistIds && wishlistIds?.length > 0 &&
                        <View style={styles.counter}>
                            <Text style={styles.counterLabel}>{wishlistIds?.length > 9 ? '9+' : wishlistIds?.length}</Text>
                        </View>
                    }
                    <Image source={icons.heart2} style={styles.menuIcon} resizeMode='contain' />
                </View>
            </TouchableOpacity>
            {
                showShareIcon &&
                <TouchableOpacity style={styles.menuButton} onPress={onShare}>
                    <Image source={icons.megashare} style={styles.menuIcon} resizeMode='contain' />
                </TouchableOpacity>
            }
        </RootHeader>
    )
}

export default memo(Header)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 5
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
    menuButton: {
        width: ms(40),
        height: ms(40),
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'red'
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