import { View, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { colors } from '../constants/colors'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'

const ReelsSkeleton = () => {
    return (
        <View style={styles.container}>
            <View style={styles.up}>
                <View style={{ height: '80%', }}>
                    <SkeletonPlaceholder
                        style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: 8
                        }}
                    />
                    <View style={styles.dotrow}>
                        <SkeletonPlaceholder
                            style={{
                                width: 10,
                                height: 10,
                                borderRadius: 10
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: 10,
                                height: 10,
                                borderRadius: 10
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: 10,
                                height: 10,
                                borderRadius: 10
                            }}
                        />
                    </View>
                </View>
            </View>
            <SkeletonPlaceholder
                style={{
                    width: 100,
                    height: 25,
                    borderRadius: 5,
                    alignSelf: 'flex-end',
                    bottom: 10
                }}
            />
            <View style={styles.bottom}>
                <View style={styles.whiteCard}>
                    <View style={[styles.row, { justifyContent: 'space-between' }]}>
                        <SkeletonPlaceholder
                            style={{
                                width: '70%',
                                height: 10,
                                borderRadius: 5,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '15%',
                                height: 10,
                                borderRadius: 5,
                            }}
                        />
                    </View>
                    <SkeletonPlaceholder
                        style={{
                            width: '50%',
                            height: 10,
                            borderRadius: 5,
                            marginTop: 10,
                        }}
                    />
                </View>
                <View style={[styles.whiteCard, { marginTop: 15 }]}>
                    <View style={[styles.row]}>
                        <SkeletonPlaceholder
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: 20,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: 100,
                                height: 10,
                                borderRadius: 5,
                                marginLeft: 10,
                            }}
                        />

                        <SkeletonPlaceholder
                            style={{
                                width: 30,
                                height: 10,
                                borderRadius: 5,
                                marginLeft: 'auto',
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: 100,
                                height: 30,
                                borderRadius: 10,
                                marginLeft: 10,
                            }}
                        />
                    </View>
                </View>
            </View>
        </View>
    )
}

export default memo(ReelsSkeleton)



const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 15,
        backgroundColor: colors.white,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dotrow: {
        flexDirection: 'row',
        alignItems: 'center',
        zIndex: 99,
        alignSelf: 'center',
        gap: 5,
        marginTop: 10
    },
    up: {
        // flex: 0.6,
        height: '70%',
        justifyContent: 'flex-end',
        paddingBottom: 50,
        // backgroundColor: 'pink'
    },
    bottom: {
        height: '30%',
    },
    whiteCard: {
        height: 80,
        borderColor: colors.grey6,
        borderWidth: 1,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        justifyContent: 'center',
        paddingHorizontal: 10
    }
})
