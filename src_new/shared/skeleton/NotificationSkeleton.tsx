import { View, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'

const NotificationSkeleton = () => {
    return (
        <View style={styles.container}>
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 56,
                    borderRadius: 5,
                    alignSelf: 'center',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 56,
                    borderRadius: 5,
                    alignSelf: 'center',
                    marginTop: 15
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 56,
                    borderRadius: 5,
                    alignSelf: 'center',
                    marginTop: 15
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 56,
                    borderRadius: 5,
                    alignSelf: 'center',
                    marginTop: 15
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 56,
                    borderRadius: 5,
                    alignSelf: 'center',
                    marginTop: 15
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 56,
                    borderRadius: 5,
                    alignSelf: 'center',
                    marginTop: 15
                }}
            />
        </View>
    )
}

export default memo(NotificationSkeleton)

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingHorizontal: 15,
        paddingBottom: 50,
        paddingTop: 20
    }
})
