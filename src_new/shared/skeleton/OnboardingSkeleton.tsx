import { View, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'
import { colors } from '../constants/colors'

const OnboardingSkeleton = () => {
    return (
        <View style={styles.container}>
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: '65%',
                    marginTop: 10,
                    alignSelf: 'center',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '80%',
                    height: 8,
                    marginTop: 30,
                    alignSelf: 'center',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '60%',
                    height: 8,
                    marginTop: 10,
                    alignSelf: 'center',
                }}
            />
            <View style={[styles.row, { marginTop: 40, paddingHorizontal: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: 50,
                        height: 50,
                        borderRadius: 30,
                    }}
                />
                <View style={[styles.row, { gap: 5 }]}>
                    <SkeletonPlaceholder
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: 20,
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: 20,
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: 20,
                        }}
                    />
                </View>
                <SkeletonPlaceholder
                    style={{
                        width: 50,
                        height: 50,
                        borderRadius: 30,
                    }}
                />
            </View>
        </View>
    )
}

export default memo(OnboardingSkeleton)
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    }
})