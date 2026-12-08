import { View, ScrollView, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { SkeletonPlaceholder } from '../../shared/utils/skeletonCreator'

const HomeSkeleton = () => {
    return (
        <ScrollView contentContainerStyle={styles.container}>

            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 275,
                    borderRadius: 12,
                }}
            />

            <SkeletonPlaceholder
                style={{
                    width: '30%',
                    height: 10,
                    marginTop: 40,
                    borderRadius: 12,
                    alignSelf: 'center',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '50%',
                    height: 10,
                    marginTop: 10,
                    borderRadius: 12,
                    alignSelf: 'center',
                }}
            />

            <View>
                <ScrollView horizontal style={{ marginTop: 20 }}>
                    <View style={{ width: 172 }}>
                        <SkeletonPlaceholder
                            style={{
                                width: '100%',
                                height: 190,
                                borderRadius: 12,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '50%',
                                height: 5,
                                marginTop: 10,
                                alignSelf: 'center',
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '80%',
                                height: 5,
                                marginTop: 10,
                                alignSelf: 'center',
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '30%',
                                height: 5,
                                marginTop: 10,
                                alignSelf: 'center',
                            }}
                        />
                    </View>
                    <View style={{ width: 172, marginLeft: 10 }}>
                        <SkeletonPlaceholder
                            style={{
                                width: '100%',
                                height: 190,
                                borderRadius: 12,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '50%',
                                height: 5,
                                marginTop: 10,
                                alignSelf: 'center',
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '80%',
                                height: 5,
                                marginTop: 10,
                                alignSelf: 'center',
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '30%',
                                height: 5,
                                marginTop: 10,
                                alignSelf: 'center',
                            }}
                        />
                    </View>
                    <View style={{ width: 172, marginLeft: 10 }}>
                        <SkeletonPlaceholder
                            style={{
                                width: '100%',
                                height: 190,
                                borderRadius: 12,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '50%',
                                height: 5,
                                marginTop: 10,
                                alignSelf: 'center',
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '80%',
                                height: 5,
                                marginTop: 10,
                                alignSelf: 'center',
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '30%',
                                height: 5,
                                marginTop: 10,
                                alignSelf: 'center',
                            }}
                        />
                    </View>
                </ScrollView>
            </View>

            <SkeletonPlaceholder
                style={{
                    width: '30%',
                    height: 10,
                    marginTop: 40,
                    borderRadius: 12,
                    alignSelf: 'center',
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '50%',
                    height: 10,
                    marginTop: 10,
                    borderRadius: 12,
                    alignSelf: 'center',
                }}
            />

            <View style={{ flexDirection: 'row', marginTop: 40 }}>
                <View style={{ flex: 1 }}>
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
                            marginTop: 8,
                            borderRadius: 5,
                            alignSelf: 'center',
                        }}
                    />
                </View>
                <View style={{ flex: 2, marginLeft: 8 }}>
                    <SkeletonPlaceholder
                        style={{
                            width: '100%',
                            height: 120,
                            borderRadius: 5,
                            alignSelf: 'center',
                        }}
                    />
                </View>
            </View>

        </ScrollView>
    )
}

export default memo(HomeSkeleton)

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingHorizontal: 15,
        paddingBottom: 50
    }
})
