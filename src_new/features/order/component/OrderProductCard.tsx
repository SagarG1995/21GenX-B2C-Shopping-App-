import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo } from 'react'
import CacheImage from '../../../shared/component/CacheImage'
import { icons } from '../../../shared/constants/icons'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { formatPrice } from '../../../shared/utils/formatPrice'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { setReturnOrderIds } from '../orderSlice'
import StarRating from '../../../shared/component/StarRating'

interface OrderProductCardInterface {
    isDelivered?: boolean
    containerStyle?: any,
    data?: any,
    showCheckbox?: boolean,
    onPressReview?: (product?: any) => void
}

const OrderProductCard: FC<OrderProductCardInterface> = ({
    isDelivered = false,
    data,
    containerStyle,
    showCheckbox = false,
    onPressReview
}) => {
    const dispatch = useAppDispatch()
    const { returnOrderIds } = useAppSelector(s => s?.order)

    const onPressCheckbox = () => {
        dispatch(setReturnOrderIds(data?.id))
    }
    // console.log(data);
    // const HAS_REVIEW = data?.has_review


    return (
        <View style={[styles.container, containerStyle]}>
            <View style={styles.row}>
                {
                    showCheckbox &&
                    <TouchableOpacity style={{ paddingRight: 8, justifyContent: 'center' }} onPress={onPressCheckbox}>
                        <Image source={returnOrderIds?.includes(data?.id) ? icons.checkboxactive : icons.checkboxinactive} style={{ width: 25, height: 25 }} resizeMode='cover' />
                    </TouchableOpacity>
                }
                <CacheImage
                    uri={data?.main_img ?? "https://img.freepik.com/free-photo/abstract-autumn-beauty-multi-colored-leaf-vein-pattern-generated-by-ai_188544-9871.jpg"}
                    style={styles.productImg}
                    resizeMode='cover'
                />
                <View style={{ flex: 1, marginLeft: 8, justifyContent: 'space-around' }}>
                    {
                        data?.brand_name &&
                        <Text style={[styles.value]}>{data?.brand_name ?? "Brand name"}</Text>
                    }
                    {
                        data?.item_name &&
                        <Text style={[styles.label]} numberOfLines={1}>{data?.item_name ?? "Item name"}</Text>
                    }
                    <View style={[styles.rowBetween]}>
                        <Text style={[styles.label]}>
                            Qty:
                            <Text style={styles.value}>  {data?.order_qty}</Text>
                        </Text>
                        <Text style={[styles.label]}>
                            MRP Price:
                            <Text style={styles.value}>  ₹{formatPrice(data?.list_price)}</Text>
                        </Text>
                    </View>
                </View>
            </View>
            {
                isDelivered &&
                <TouchableOpacity style={styles.ratingContainer} onPress={() => onPressReview?.(data)}>
                    <Text style={[styles.label2]}>Rate & Review</Text>
                    <StarRating
                        rating={data?.review?.rating}
                        disabled={true}
                        starSize={15}
                        containerStyle={{
                            marginTop: 0
                        }}
                    />
                </TouchableOpacity>
            }
        </View>
    )
}

export default memo(OrderProductCard)


const styles = StyleSheet.create({
    container: {
        // flexDirection: 'row',
    },
    row: {
        flexDirection: 'row'
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    productImg: {
        width: 65,
        height: 67,
        borderRadius: 8
    },
    label: {
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: 12,
    },
    value: {
        fontFamily: fonts.regular,
        color: colors.black,
        fontSize: 12,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        backgroundColor: colors.grey38,
        marginTop: 5,
        paddingHorizontal: 10,
        borderRadius: 8
    },
    label2: {
        fontFamily: fonts.medium,
        color: colors.black,
        fontSize: 11,
    },
})