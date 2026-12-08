import { Text, StyleSheet, View } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { ms, nf } from '../../../shared/constants/scale';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { SharedValue } from 'react-native-reanimated';
import CacheImage from '../../../shared/component/CacheImage';
import { fonts } from '../../../shared/constants/fonts';
import { colors } from '../../../shared/constants/colors';
import SaveLaterProductCardRightActions from './SaveLaterProductCardRightActions';

interface SwipableSaveLaterCardInterface {
    data?: any
    isBuyNow?: boolean
}

const SwipableSaveLaterCard: FC<SwipableSaveLaterCardInterface> = ({
    data,
    isBuyNow = false
}) => {

    const hasPercentage = (data?.discount_percentage !== undefined && +data?.discount_percentage !== 0) || (data?.percent_off !== undefined && +data?.percent_off !== 0)

    const renderRightActions = useCallback(
        (
            progress: SharedValue<number>,
            translation: SharedValue<number>
        ) => {
            return (
                <SaveLaterProductCardRightActions
                    progress={progress}
                    drag={translation}
                    data={data}
                    isBuyNow={isBuyNow}
                />
            )
        },
        [data, isBuyNow]
    )

    return (
        <Swipeable
            friction={2}
            enableTrackpadTwoFingerGesture
            rightThreshold={40}
            renderRightActions={renderRightActions}
            containerStyle={styles.container}
        >
            <View style={[styles.row, { paddingVertical: 8, backgroundColor: colors.white }]}>
                <CacheImage
                    uri={data?.main_img}
                    resizeMode='cover'
                    style={styles.productImage}
                />
                <View style={[styles.flex1, { justifyContent: 'center' }]}>
                    <Text style={styles.name} numberOfLines={2}>{data?.product_name}</Text>
                </View>
                <View style={[{ justifyContent: 'center' }]}>
                    <Text style={styles.price}>₹{data?.list_price}</Text>
                    {
                        hasPercentage &&
                        <Text style={styles.cutoff}>₹{data?.max_retail_price}</Text>
                    }
                    {
                        hasPercentage &&
                        <Text style={styles.percentage}>{data?.discount_percentage ?? data?.percent_off}%Off</Text>
                    }
                </View>
            </View>
        </Swipeable>
    )
}

export default memo(SwipableSaveLaterCard)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        paddingHorizontal: ms(8),
        borderRadius: 8,
    },
    row: {
        flexDirection: 'row'
    },
    productImage: {
        width: ms(60),
        height: ms(60),
        borderRadius: 8
    },
    flex1: {
        flex: 1,
        paddingLeft: 8
    },
    name: {
        fontFamily: fonts.regular,
        fontSize: nf(11),
        color: colors.black
    },
    price: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.black,
        textAlign: 'right'
    },
    cutoff: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.grey23,
        textDecorationLine: 'line-through',
        textAlign: 'right'
    },
    percentage: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.green2,
        textAlign: 'right'
    }
})