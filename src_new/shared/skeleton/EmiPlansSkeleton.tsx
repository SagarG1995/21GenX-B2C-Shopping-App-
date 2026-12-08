import { View, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'
import { SCREEN_WIDTH } from '../constants/dimensions'

const EmiPlansSkeleton = () => {
    return (
        <View style={styles.container}>
            <SkeletonPlaceholder
                style={{
                    width: '40%',
                    height: 10,
                    borderRadius: 10,
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '80%',
                    height: 10,
                    borderRadius: 10,
                    marginTop: 10,
                }}
            />
            <View style={styles.row}>
                <SkeletonPlaceholder
                    style={{
                        width: SCREEN_WIDTH / 2.5,
                        height: 50,
                        borderRadius: 10,
                        marginTop: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: SCREEN_WIDTH / 2.5,
                        height: 50,
                        borderRadius: 10,
                        marginTop: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: SCREEN_WIDTH / 2.5,
                        height: 50,
                        borderRadius: 10,
                        marginTop: 10,
                    }}
                />
            </View>
            <SkeletonPlaceholder
                style={{
                    width: '30%',
                    height: 10,
                    borderRadius: 10,
                    marginTop: 30,
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '60%',
                    height: 10,
                    borderRadius: 10,
                    marginTop: 10,
                }}
            />
            <View style={[styles.rowBetween, { marginTop: 20, }]}>
                <SkeletonPlaceholder
                    style={{
                        width: '30%',
                        height: 8,
                        borderRadius: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '20%',
                        height: 8,
                        borderRadius: 10,
                    }}
                />
            </View>
            <View style={[styles.rowBetween, { marginTop: 10, }]}>
                <SkeletonPlaceholder
                    style={{
                        width: '20%',
                        height: 8,
                        borderRadius: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '10%',
                        height: 8,
                        borderRadius: 10,
                    }}
                />
            </View>
            <View style={[styles.rowBetween, { marginTop: 20, }]}>
                <SkeletonPlaceholder
                    style={{
                        width: '30%',
                        height: 8,
                        borderRadius: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '20%',
                        height: 8,
                        borderRadius: 10,
                    }}
                />
            </View>

        </View >
    )
}

export default memo(EmiPlansSkeleton)

const styles = StyleSheet.create({
    container: {
        marginTop: 20
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    rowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    }
})