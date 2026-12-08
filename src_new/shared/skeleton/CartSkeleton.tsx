import { ScrollView, StyleSheet, View } from 'react-native'
import React, { memo } from 'react'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'

const CartSkeleton = () => {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 80,
                    marginTop: 35,
                    borderRadius: 10,
                    alignSelf: 'center',
                }}
            />

            <View style={styles.row}>
                <SkeletonPlaceholder
                    style={{
                        width: 60,
                        height: 60,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
                <View>
                    <SkeletonPlaceholder
                        style={{
                            width: 200,
                            height: 8,
                            borderRadius: 10,
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: 100,
                            height: 5,
                            marginTop: 15,
                            borderRadius: 10,
                        }}
                    />
                </View>
                <View>
                    <SkeletonPlaceholder
                        style={{
                            width: 60,
                            height: 5,
                            borderRadius: 10,
                            alignSelf: 'flex-end',
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: 40,
                            height: 5,
                            marginTop: 10,
                            borderRadius: 10,
                            alignSelf: 'flex-end',
                        }}
                    />
                </View>
            </View>
            <View style={[styles.row, { marginTop: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: 60,
                        height: 60,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
                <View>
                    <SkeletonPlaceholder
                        style={{
                            width: 200,
                            height: 8,
                            borderRadius: 10,
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: 100,
                            height: 5,
                            marginTop: 15,
                            borderRadius: 10,
                        }}
                    />
                </View>
                <View>
                    <SkeletonPlaceholder
                        style={{
                            width: 60,
                            height: 5,
                            borderRadius: 10,
                            alignSelf: 'flex-end',
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: 40,
                            height: 5,
                            marginTop: 10,
                            borderRadius: 10,
                            alignSelf: 'flex-end',
                        }}
                    />
                </View>
            </View>
            <View style={[styles.row, { marginTop: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: 60,
                        height: 60,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
                <View>
                    <SkeletonPlaceholder
                        style={{
                            width: 200,
                            height: 8,
                            borderRadius: 10,
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: 100,
                            height: 5,
                            marginTop: 15,
                            borderRadius: 10,
                        }}
                    />
                </View>
                <View>
                    <SkeletonPlaceholder
                        style={{
                            width: 60,
                            height: 5,
                            borderRadius: 10,
                            alignSelf: 'flex-end',
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: 40,
                            height: 5,
                            marginTop: 10,
                            borderRadius: 10,
                            alignSelf: 'flex-end',
                        }}
                    />
                </View>
            </View>
            <View style={[styles.row, { marginTop: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: 60,
                        height: 60,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                />
                <View>
                    <SkeletonPlaceholder
                        style={{
                            width: 200,
                            height: 8,
                            borderRadius: 10,
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: 100,
                            height: 5,
                            marginTop: 15,
                            borderRadius: 10,
                        }}
                    />
                </View>
                <View>
                    <SkeletonPlaceholder
                        style={{
                            width: 60,
                            height: 5,
                            borderRadius: 10,
                            alignSelf: 'flex-end',
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: 40,
                            height: 5,
                            marginTop: 10,
                            borderRadius: 10,
                            alignSelf: 'flex-end',
                        }}
                    />
                </View>
            </View>


            <View style={[styles.row, { justifyContent: 'space-between', marginTop: 35 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: 150,
                        height: 5,
                        borderRadius: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: 70,
                        height: 5,
                        borderRadius: 10,
                    }}
                />
            </View>
            <View style={[styles.row, { justifyContent: 'space-between', marginTop: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: 100,
                        height: 5,
                        borderRadius: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: 60,
                        height: 5,
                        borderRadius: 10,
                    }}
                />
            </View>
            <View style={[styles.row, { justifyContent: 'space-between', marginTop: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: 80,
                        height: 5,
                        borderRadius: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: 40,
                        height: 5,
                        borderRadius: 10,
                    }}
                />
            </View>
            <View style={[styles.row, { justifyContent: 'space-between', marginTop: 15 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: 100,
                        height: 5,
                        borderRadius: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: 80,
                        height: 5,
                        borderRadius: 10,
                    }}
                />
            </View>
        </ScrollView>
    )
}

export default memo(CartSkeleton)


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
