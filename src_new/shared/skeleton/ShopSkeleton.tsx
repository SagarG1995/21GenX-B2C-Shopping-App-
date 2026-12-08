import { View, StyleSheet } from 'react-native'
import React from 'react'
import { ms } from '../constants/scale'
import ShopMenuSkeleton from '../../skeleton/ShopMenuSkeleton'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'

const ShopSkeleton = () => {
    return (
        <View style={styles.container}>
            <ShopMenuSkeleton />
            <View style={[{ alignItems: 'center', marginTop: 30 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: '50%',
                        height: 9,
                        borderRadius: 12,
                        marginTop: 15
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '20%',
                        height: 9,
                        borderRadius: 12,
                        marginTop: 15
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '90%',
                        height: 170,
                        borderRadius: 12,
                        marginTop: 15
                    }}
                />
            </View>

        </View>
    )
}

export default ShopSkeleton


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