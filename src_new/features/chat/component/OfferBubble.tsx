import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native'
import React, { memo, useCallback } from 'react'
import CountdownTimer from './CountdownTimer'
import LinearGradient from 'react-native-linear-gradient'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'
import { useAppDispatch } from '../../../redux/store'
import { reOrder } from '../../order/orderApi'
import { showToast } from '../../../shared/utils/toastConfig'
import { applyCustomCoupon } from '../../cart/cartApi'
import { setSelectedCoupon } from '../../cart/cartSlice'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import CacheImage from '../../../shared/component/CacheImage'

const OfferBubble = ({
    offer,
    displayTime,
    isExpired = false,
}: any) => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()

    // console.log(offer);


    const redirectToCart = () => {
        let list: Array<any> = []
        offer?.products.map((item: any, _index: number) => {
            list.push({
                product_id: item?.product_id,
                order_qty: item?.qty
            })
        })

        reOrder(JSON.stringify(list)).then(res => {
            if (res?.success) {
                // showToast('success', res?.message)
                applyCoupon()
            } else {
                showToast('error', res?.message)
            }
        }).catch(_err => {
            showToast('error', 'Something went wrong. Try again.')
        })
    }

    const applyCoupon = () => {

        applyCustomCoupon(false, offer?.couponCode).then(res => {
            if (res?.success) {
                dispatch(setSelectedCoupon(res?.data?.coupon))
                showToast('success', res?.message)
                navigation.navigate('checkout')
            } else if (!res?.status) {
                showToast('error', res?.message)
            }
        }).catch(err => {
            console.log(err);
        })
    }


    const renderOfferProduct = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity onPress={() => navigation.navigate('productdetails', { product_id: item?.product_id })}>
                <CacheImage
                    uri={item?.main_img}
                    style={styles.productImage}
                    resizeMode='contain'
                />
            </TouchableOpacity>
        )
    }, [navigation]);



    return (
        <View style={[styles.container, styles.cardContainer, { paddingBottom: 10 }]}>
            {/* <View style={styles.offerBgContainer}> */}
            <View style={styles.row}>
                <View style={[styles.iconContainer, { backgroundColor: colors.black }]}>
                    <Image source={icons.couponfillwhite} style={styles.icon} resizeMode="contain" />
                </View>
                <View style={[styles.ml_5, { flex: 1 }]}>
                    <Text style={[styles.text2, styles.bold,]}>
                        {
                            offer?.discountType === 'percentage' ? offer?.discountValue + '% OFF' : ''
                        }
                    </Text>
                    <Text style={[styles.text, styles.mt_3]}>
                        {
                            offer?.type === 'offer' ? 'Exclusive' : 'Combo Pack'
                        }
                    </Text>
                </View>
                <CountdownTimer targetTime={offer?.validTill} />
            </View>
            <View style={[styles.mt_10,]}>
                <FlatList
                    data={offer?.products}
                    horizontal
                    keyExtractor={(item) => item?.product_id}
                    showsHorizontalScrollIndicator={false}
                    removeClippedSubviews
                    nestedScrollEnabled
                    initialNumToRender={5}
                    maxToRenderPerBatch={5}
                    windowSize={5}
                    renderItem={renderOfferProduct}
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
                />
            </View>

            {/* </View> */}
            <View style={[styles.offerDetailsCard, styles.mt_10]}>
                <View style={[styles.row, { justifyContent: 'space-between' }]}>
                    <Text style={styles.text}>Original</Text>
                    <Text style={[styles.text, { textDecorationLine: 'line-through' }]}>₹{offer?.originalPrice}</Text>
                </View>
                <View style={[styles.row, styles.mt_5, { justifyContent: 'space-between' }]}>
                    <Text style={[styles.text2, styles.bold]}>Offer Price</Text>
                    <Text style={[styles.text2, styles.bold]}>₹{offer?.finalPrice}</Text>
                </View>
                <View style={[styles.row, styles.mt_5, { justifyContent: 'space-between' }]}>
                    <Text style={[styles.text, styles.bold, { color: colors.green4 }]}>You save</Text>
                    <Text style={[styles.text, styles.bold, { color: colors.green4 }]}>₹{(offer?.originalPrice - offer?.finalPrice)}</Text>
                </View>
            </View>
            <TouchableOpacity style={[styles.gradientButton, styles.mt_10,]} disabled={isExpired} onPress={redirectToCart}>
                <LinearGradient colors={isExpired ? ['#bbbec4ff', '#bbbec4ff', '#bbbec4ff'] : ['#0752e7ff', '#276aec', '#38baf9']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ flex: 1, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' }} >
                    <Text style={[styles.text2, styles.bold, styles.ml_5, { textAlign: 'center', color: colors.white }]}>
                        Grab {offer?.type === 'offer' ? 'Offer' : 'Combo'}
                    </Text>
                </LinearGradient>
            </TouchableOpacity>
            {
                offer?.remark &&
                <Text style={[styles.time, styles.mt_10, { textAlign: 'center', fontFamily: fonts.italic }]} numberOfLines={2}>ⓘ {offer?.remark}</Text>
            }
            <View style={[styles.row, styles.mt_10, { justifyContent: 'space-between' }]}>
                <View style={styles.row}>
                    <Image source={icons.calender} resizeMode="contain" style={styles.icon2} />
                    <Text style={styles.text}> Ends: </Text>
                    <Text style={[styles.text, styles.bold]}>{moment(offer?.validTill).format('DD MMM')}</Text>
                </View>
                <Text style={[styles.time]}>{displayTime}</Text>
            </View>
        </View>
    )
}

export default memo(OfferBubble)

const styles = StyleSheet.create({
    container: {
        marginVertical: 6,
        overflow: 'hidden',
        backgroundColor: colors.white
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    ownerContainer: {
        alignSelf: 'flex-end',
    },
    receiverContainer: {
        alignSelf: 'flex-start',
    },
    productImage: {
        width: 70,
        height: 70,
        borderRadius: 5,
        marginRight: 10
    },
    cardContainer: {
        padding: 10,
        borderWidth: 1,
        borderColor: colors.grey8,
        alignSelf: 'flex-start',
        borderRadius: 10,
        width: SCREEN_WIDTH * 0.8
    },
    text: {
        flexShrink: 1,
        flexWrap: 'wrap',
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.black
    },
    text2: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black
    },
    bold: {
        fontFamily: fonts.bold
    },
    ml_5: { marginLeft: 5 },
    mt_3: { marginTop: 3 },
    mt_5: { marginTop: 5 },
    mt_10: { marginTop: 10 },
    offerBgContainer: {
        // backgroundColor: colors.grey40,
        // padding: 10,
        // height: 180
    },
    gradientButton: {
        borderRadius: 10,
        overflow: 'hidden',
        height: 35
    },
    offerDetailsCard: {
        paddingVertical: 10,
        paddingHorizontal: 10,
        backgroundColor: colors.grey41,
        borderColor: colors.grey12,
        borderWidth: 1,
        borderRadius: 10,
        // marginTop: -40
    },
    iconContainer: {
        backgroundColor: colors.blue1,
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center'
    },
    icon: {
        width: 15,
        height: 15,
        tintColor: colors.white
    },
    icon2: {
        width: 15,
        height: 15,
        tintColor: colors.grey2
    },
    time: {
        fontFamily: fonts.medium,
        fontSize: 10,
        color: colors.black2,
    },
})
