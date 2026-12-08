import { View, StyleSheet, FlatList } from 'react-native'
import React, { memo, useCallback } from 'react'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'
import { SCREEN_WIDTH } from '../constants/dimensions'

const HorizontalProductSkeleton = () => {


    const renderItem = useCallback(() => {
        return (
            <View style={styles.card}>
                <SkeletonPlaceholder
                    style={{
                        width: '100%',
                        height: SCREEN_WIDTH / 2.3,
                        borderRadius: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: "40%",
                        height: 5,
                        borderRadius: 12,
                        marginTop: 8,
                        alignSelf: 'center'
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: "80%",
                        height: 5,
                        borderRadius: 12,
                        marginTop: 8,
                        alignSelf: 'center'
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: "60%",
                        height: 5,
                        borderRadius: 12,
                        marginTop: 8,
                        alignSelf: 'center'
                    }}
                />
            </View>
        )
    }, [])

    const separator = useCallback(() => <View style={{ marginRight: 8 }} />, [])

    return (
        <View style={styles.container}>
            <FlatList
                data={[{}, {}, {}]}
                keyExtractor={(_, index) => index + '_sk'}
                renderItem={renderItem}
                horizontal
                ItemSeparatorComponent={separator}
                showsHorizontalScrollIndicator={false}
            />

        </View>
    )
}

export default memo(HorizontalProductSkeleton)
const styles = StyleSheet.create({
    container: {
        marginTop: 15,
    },
    card: {
        width: SCREEN_WIDTH / 2.5,
    }
})