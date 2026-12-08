import { View, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'

const ProductDetailsSkeleton = () => {
    return (
        <View style={styles.container}>
            <SkeletonPlaceholder
                style={{
                    width: "100%",
                    height: 400,
                }}
            />
            <View style={{ paddingHorizontal: 15 }}>
                <View style={{ flexDirection: 'row', marginTop: 15 }}>
                    <View style={{ flex: 1 }}>
                        <SkeletonPlaceholder
                            style={{
                                width: "30%",
                                height: 8,
                                borderRadius: 8,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: "80%",
                                height: 8,
                                marginTop: 10,
                                borderRadius: 8,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: "50%",
                                height: 8,
                                marginTop: 10,
                                borderRadius: 8,
                            }}
                        />
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                        <SkeletonPlaceholder
                            style={{
                                width: 100,
                                height: 8,
                                borderRadius: 8,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: 80,
                                height: 8,
                                borderRadius: 8,
                                marginTop: 10,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: 40,
                                height: 8,
                                borderRadius: 8,
                                marginTop: 10,
                            }}
                        />
                    </View>
                </View>
                <View style={{ marginTop: 35 }}>
                    <SkeletonPlaceholder
                        style={{
                            width: "20%",
                            height: 8,
                            borderRadius: 12,
                        }}
                    />
                    <View style={{ flexDirection: 'row', marginTop: 20 }}>
                        <SkeletonPlaceholder
                            style={{
                                width: 60,
                                height: 60,
                                borderRadius: 12,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: 60,
                                height: 60,
                                borderRadius: 12,
                                marginLeft: 10,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: 60,
                                height: 60,
                                borderRadius: 12,
                                marginLeft: 10,
                            }}
                        />
                    </View>
                </View>
                <SkeletonPlaceholder
                    style={{
                        width: "40%",
                        height: 8,
                        borderRadius: 12,
                        marginTop: 30,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: "80%",
                        height: 8,
                        borderRadius: 12,
                        marginTop: 10,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: "60%",
                        height: 8,
                        borderRadius: 12,
                        marginTop: 10,
                    }}
                />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', marginTop: 15 }}>
                    <SkeletonPlaceholder
                        style={{
                            width: "40%",
                            height: 8,
                            borderRadius: 12,
                            marginTop: 10,
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: "40%",
                            height: 8,
                            borderRadius: 12,
                            marginTop: 10,
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: "40%",
                            height: 8,
                            borderRadius: 12,
                            marginTop: 10,
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: "40%",
                            height: 8,
                            borderRadius: 12,
                            marginTop: 10,
                        }}
                    />
                </View>
                <SkeletonPlaceholder
                    style={{
                        width: "20%",
                        height: 8,
                        borderRadius: 12,
                        marginTop: 30,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: "80%",
                        height: 8,
                        borderRadius: 12,
                        marginTop: 15,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: "60%",
                        height: 8,
                        borderRadius: 12,
                        marginTop: 8,
                    }}
                />
            </View>
        </View>
    )
}

export default memo(ProductDetailsSkeleton)

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})