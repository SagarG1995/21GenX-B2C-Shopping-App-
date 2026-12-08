import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import React, { FC, useCallback, useMemo, useState } from 'react';
import CacheImage from '../../../shared/component/CacheImage';
import { fonts } from '../../../shared/constants/fonts';
import { colors } from '../../../shared/constants/colors';
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions';
import CustomButton from '../../../shared/component/CustomButton';
import { icons } from '../../../shared/constants/icons';
import { ms } from '../../../shared/constants/scale';
import { formatPrice } from '../../../shared/utils/formatPrice';
import { reOrder } from '../../order/orderApi';
import { showToast } from '../../../shared/utils/toastConfig';
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn';
import { useAppDispatch } from '../../../redux/store';
import { setShowAuthModal } from '../../auth/authSlice';
import { navigate, push } from '../../../app/navigation/NavigationRef';

interface ComboProductCard {
    data?: any
    onClose?: () => void
}

const ComboProductCard: FC<ComboProductCard> = ({ data, onClose }) => {

    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const [loading, setLoading] = useState(false)

    const products = useMemo(() => {
        const mainProduct = data?.mainProduct;
        return mainProduct
            ? [mainProduct, ...(data?.relatedProducts ?? [])]
            : [...(data?.relatedProducts ?? [])];
    }, [data]);

    const redirectToCart = useCallback(() => {
        if (!isLoggedIn) {
            dispatch(setShowAuthModal(true))
            return
        }
        let list: Array<any> = []
        products.map((item: any, _index: number) => {
            list.push({
                product_id: item?.productId,
                order_qty: 1
            })
        })
        setLoading(true)
        reOrder(JSON.stringify(list)).then(res => {
            if (res?.success) {
                onClose?.()
                navigate('checkout')
            } else {
                showToast('error', res?.message)
            }
        }).catch(_err => {
            showToast('error', 'Something went wrong. Try again.')
        }).finally(() => setLoading(false))
    }, [isLoggedIn, products, dispatch, onClose])


    const viewProduct = (product_id: string) => {
        push('productdetails', { product_id })
        onClose?.()
    }

    if (!products.length) { return null; }

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>{data?.combo_name}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
                {products.map((item, index) => (
                    <View key={index.toString()} style={[styles.row]}>
                        <TouchableOpacity style={[styles.imageContainer, { width: SCREEN_WIDTH / 4, }]} activeOpacity={0.8} onPress={() => viewProduct(item?.productId)}>
                            <CacheImage uri={item.main_img} style={styles.image} resizeMode="cover" />
                            <Text style={{
                                fontFamily: fonts.regular,
                                fontSize: 10, textAlign: 'center'
                            }} numberOfLines={2}>{item?.item_name}</Text>
                            <View style={[{ marginTop: 3 }]}>
                                <Text style={{
                                    fontFamily: fonts.bold,
                                    fontSize: 10, textAlign: 'center', color: colors.black
                                }} numberOfLines={2}>₹{formatPrice(item?.inventory?.max_retail_price)}  </Text>
                                {/* <Text style={{
                                    fontFamily: fonts.semiBold,
                                    fontSize: 10, textAlign: 'center',
                                    textDecorationLine: 'line-through',
                                    color: colors.grey3
                                }} numberOfLines={2}>₹{item?.offer_price}</Text> */}
                            </View>
                        </TouchableOpacity>
                        {index !== products.length - 1 && (
                            <Image source={icons.pluscircle} style={styles.plusIcon} resizeMode="contain" />
                        )}
                    </View>
                ))}
            </ScrollView>

            <View style={styles.priceRow}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.text1}>Total Price: ₹{formatPrice(data?.pricing?.final_price)
                    }  <Text style={{ fontFamily: fonts.bold, textDecorationLine: 'line-through' }}>₹{formatPrice(data?.pricing?.total_max_price)}</Text></Text>
                    <View style={styles.saveExtraContainer}>
                        <Text style={styles.text2}>✓ Save Extra ₹{formatPrice(data?.pricing?.total_max_price - data?.pricing?.final_price)}</Text>
                    </View>
                </View>
                {
                    loading ?
                        <ActivityIndicator color={colors.black} size={'small'} />
                        :
                        <CustomButton
                            loading={loading}
                            label="Add To Cart"
                            containerStyle={styles.button}
                            onPress={redirectToCart}
                        />
                }
            </View>
        </View>
    );
};

export default React.memo(ComboProductCard);

const styles = StyleSheet.create({
    container: {
    },
    heading: {
        fontFamily: fonts.medium,
        fontSize: 13,
        color: colors.black,
        textTransform: 'capitalize'
    },
    scroll: {
        marginTop: 10,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    imageContainer: {
        paddingHorizontal: 4,
        // backgroundColor: 'red',
        alignItems: 'center'
    },
    image: {
        width: 70,
        height: 70,
        borderRadius: 10,
    },
    plusIcon: {
        width: 30,
        height: 30,
        top: -15
        // marginHorizontal: 5,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
    },
    text1: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black,
    },
    text2: {
        fontFamily: fonts.italic,
        fontSize: 12,
        color: colors.white,
    },
    button: {
        width: '30%',
        height: ms(35),
        backgroundColor: colors.black3
    },
    saveExtraContainer: {
        paddingHorizontal: 10,
        paddingVertical: 3,
        alignSelf: 'flex-start',
        backgroundColor: colors.yellow7,
        borderRadius: 100,
        marginTop: 5
    }
});