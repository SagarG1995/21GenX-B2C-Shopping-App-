import { View, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { ms } from '../constants/scale'
import ProductCardSkeleton from '../../skeleton/ProductCardSkeleton'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'

const UtilitySkeleton = () => {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <SkeletonPlaceholder
                    style={{
                        width: '45%',
                        height: 100,
                        borderRadius: 12,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '45%',
                        height: 100,
                        borderRadius: 12,
                    }}
                />

            </View>
            <View style={[styles.row, { marginTop: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: '45%',
                        height: 100,
                        borderRadius: 12,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '45%',
                        height: 100,
                        borderRadius: 12,
                    }}
                />

            </View>
            <View style={[styles.row, { marginTop: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: '45%',
                        height: 100,
                        borderRadius: 12,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '45%',
                        height: 100,
                        borderRadius: 12,
                    }}
                />

            </View>
            <View style={[styles.row, { marginTop: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: '45%',
                        height: 100,
                        borderRadius: 12,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '45%',
                        height: 100,
                        borderRadius: 12,
                    }}
                />

            </View>
            <View style={[styles.row, { marginTop: 15, gap: 10, paddingLeft: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: 150,
                        height: 150,
                        borderRadius: 12,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: 150,
                        height: 150,
                        borderRadius: 12,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: 150,
                        height: 150,
                        borderRadius: 12,
                    }}
                />
            </View>
            <View style={[styles.row, { marginTop: 15 }]}>
                <ProductCardSkeleton />
                <ProductCardSkeleton />
            </View>
            <View style={[styles.row, { marginTop: 15 }]}>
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

export default memo(UtilitySkeleton)


const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: ms(15),

    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
    }
})