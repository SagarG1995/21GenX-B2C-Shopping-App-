import { View, ScrollView, StyleSheet } from 'react-native'
import React from 'react'
import { ms } from '../constants/scale'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'

const SearchSkeleton = () => {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View>
                <SkeletonPlaceholder
                    style={{
                        width: '98%',
                        height: 5,
                        borderRadius: 3,
                        marginTop: 15
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '50%',
                        height: 5,
                        borderRadius: 3,
                        marginTop: 15
                    }}
                />
            </View>
            <View>
                <SkeletonPlaceholder
                    style={{
                        width: '80%',
                        height: 5,
                        borderRadius: 3,
                        marginTop: 15
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '40%',
                        height: 5,
                        borderRadius: 3,
                        marginTop: 15
                    }}
                />
            </View>
            <View>
                <SkeletonPlaceholder
                    style={{
                        width: '90%',
                        height: 5,
                        borderRadius: 3,
                        marginTop: 15
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '30%',
                        height: 5,
                        borderRadius: 3,
                        marginTop: 15
                    }}
                />
            </View>
            <View>
                <SkeletonPlaceholder
                    style={{
                        width: '60%',
                        height: 5,
                        borderRadius: 3,
                        marginTop: 15
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '20%',
                        height: 5,
                        borderRadius: 3,
                        marginTop: 15
                    }}
                />
            </View>
        </ScrollView>
    )
}

export default SearchSkeleton


const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        marginTop: ms(15),
        paddingHorizontal: 15
    },
})