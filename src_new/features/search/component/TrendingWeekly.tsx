import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useEffect } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { getWeeklyTrendings } from '../searchApi'
import CacheImage from '../../../shared/component/CacheImage'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { useAppSelector } from '../../../redux/store'
import { useNavigation } from '@react-navigation/native'

interface TrendingWeekly {

}

const TrendingWeekly: FC<TrendingWeekly> = () => {

    const navigation = useNavigation<any>()
    const { weeklyTrending } = useAppSelector(s => s?.search)

    const getTrendings = useCallback(async () => {
        await getWeeklyTrendings()
    }, [])

    const onPress = useCallback((d: any) => {
        navigation.navigate('productdetails', { product_id: d?._id })
    }, [navigation])


    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.productContainer} onPress={() => onPress(item)}>
                <CacheImage
                    uri={item?.product_images?.main_img}
                    style={styles.productimage}
                    resizeMode='cover'
                />
                <View style={[styles.row, { marginTop: 5 }]}>
                    <Text style={styles.brand}>{item?.brand?.name}  </Text>
                    <CacheImage uri={item?.country?.image} resizeMode='contain' style={styles.country} />
                </View>
                <Text style={styles.productName} numberOfLines={1}>{item?.item_name}</Text>
                <Text style={styles.productPrice}>₹{item?.inventory?.list_price}</Text>
            </TouchableOpacity>
        )
    }, [onPress])

    useEffect(() => {
        getTrendings()
    }, [getTrendings])

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Weekly Trending Products</Text>
            <FlatList
                data={weeklyTrending}
                keyExtractor={item => item?._id}
                renderItem={renderItem}
                showsHorizontalScrollIndicator={false}
                horizontal
                style={{
                    marginTop: 10
                }}
                contentContainerStyle={{
                    gap: 15
                }}
            />
        </View>
    )
}

export default memo(TrendingWeekly)

const styles = StyleSheet.create({
    container: {
        marginTop: 25
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(12),
        color: colors.black,
        textTransform: 'uppercase'
    },
    productContainer: {
        borderColor: colors.grey37,
        borderWidth: 1,
        borderRadius: 8,
        overflow: 'hidden',
        width: SCREEN_WIDTH / 2.5,
        padding: 8
    },
    productimage: {
        width: '100%',
        height: SCREEN_WIDTH / 2.5,
        borderRadius: 8
    },
    brand: {
        fontFamily: fonts.semiBold,
        fontSize: nf(13),
        color: colors.blue1,
    },
    productName: {
        fontFamily: fonts.regular,
        fontSize: nf(13),
        color: colors.black,
        marginTop: 5
    },
    productPrice: {
        fontFamily: fonts.bold,
        fontSize: nf(13),
        color: colors.black,
        marginTop: 5
    },
    country: {
        width: 15,
        height: 15
    }
})