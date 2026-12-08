import { View, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import ProductCardSkeleton from '../../skeleton/ProductCardSkeleton'
import { ms } from '../constants/scale'

const WishlistSkeleton = () => {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <ProductCardSkeleton />
                <ProductCardSkeleton />
            </View>
            <View style={[styles.row, { marginTop: 15 }]}>
                <ProductCardSkeleton />
                <ProductCardSkeleton />
            </View>
        </View>
    )
}

export default memo(WishlistSkeleton)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: ms(15)
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
    }
})