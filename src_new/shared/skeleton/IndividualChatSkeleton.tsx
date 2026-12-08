import { View, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'

const IndividualChatSkeleton = () => {
    return (
        <View style={styles.container}>
            <SkeletonPlaceholder
                style={{
                    width: '30%',
                    height: 10,
                    marginTop: 30,
                    borderRadius: 10,
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '70%',
                    height: 10,
                    marginTop: 30,
                    borderRadius: 10,
                    alignSelf: 'flex-end',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '40%',
                    height: 10,
                    marginTop: 10,
                    borderRadius: 10,
                    alignSelf: 'flex-end',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '50%',
                    height: 10,
                    marginTop: 30,
                    borderRadius: 10,
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '70%',
                    height: 10,
                    marginTop: 30,
                    borderRadius: 10,
                    alignSelf: 'flex-end',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '50%',
                    height: 10,
                    marginTop: 10,
                    borderRadius: 10,
                    alignSelf: 'flex-end',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '20%',
                    height: 10,
                    marginTop: 30,
                    borderRadius: 10,
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '70%',
                    height: 10,
                    marginTop: 30,
                    borderRadius: 10,
                    alignSelf: 'flex-end',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '20%',
                    height: 10,
                    marginTop: 10,
                    borderRadius: 10,
                    alignSelf: 'flex-end',
                }}
            />
        </View>
    )
}

export default memo(IndividualChatSkeleton)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 15
    }
})