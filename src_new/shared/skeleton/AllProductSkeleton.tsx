import { View, StyleSheet } from 'react-native'
import React, { FC } from 'react'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'
import ProductCardSkeleton from '../../skeleton/ProductCardSkeleton'
import { SCREEN_HEIGHT } from '../constants/dimensions'

interface AllProductSkeleton {
    page?: string
    showBanner?: boolean
}
const AllProductSkeleton: FC<AllProductSkeleton> = ({
    page = '',
    showBanner = true
}) => {


    return (
        <View style={styles.container}>
            {
                showBanner &&
                <SkeletonPlaceholder
                    style={{
                        width: '95%',
                        height: page === 'category' ? 250 : 150,
                        // marginTop: 15,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
            }
            <View style={styles.row}>
                <ProductCardSkeleton />
                <ProductCardSkeleton />
            </View>
            <View style={styles.row}>
                <ProductCardSkeleton />
                <ProductCardSkeleton />
            </View>
            <View style={styles.row}>
                <ProductCardSkeleton />
                <ProductCardSkeleton />
            </View>
        </View>
    )
}

export default AllProductSkeleton


const styles = StyleSheet.create({
    container: {
        height: SCREEN_HEIGHT * 0.9,
        marginTop: 15
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        marginTop: 15,

    }
})
