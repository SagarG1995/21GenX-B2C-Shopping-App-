import { View, ScrollView, StyleSheet } from 'react-native'
import React from 'react'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'

const CategorySkeleton = () => {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 150,
                    marginTop: 15,
                    borderRadius: 10,
                    alignSelf: 'center',
                }}
            />

            <SkeletonPlaceholder
                style={{
                    width: '60%',
                    height: 10,
                    marginTop: 15,
                    borderRadius: 10,
                    alignSelf: 'center',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '30%',
                    height: 10,
                    marginTop: 10,
                    borderRadius: 10,
                    alignSelf: 'center',
                }}
            />

            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 80,
                    marginTop: 30,
                    borderRadius: 10,
                    alignSelf: 'center',
                }}
            />
            <View style={styles.row}>
                <SkeletonPlaceholder
                    style={{
                        width: '33.33%',
                        height: 80,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '33.33%',
                        height: 80,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '33.33%',
                        height: 80,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
            </View>

            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 80,
                    marginTop: 30,
                    borderRadius: 10,
                    alignSelf: 'center',
                }}
            />
            <View style={styles.row}>
                <SkeletonPlaceholder
                    style={{
                        width: '33.33%',
                        height: 80,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '33.33%',
                        height: 80,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '33.33%',
                        height: 80,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
            </View>
        </ScrollView>
    )
}

export default CategorySkeleton


const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingHorizontal: 15,
        paddingBottom: 50
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 15
    }
})
