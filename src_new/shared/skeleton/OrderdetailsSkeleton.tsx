import { View, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { SkeletonPlaceholder } from '../utils/skeletonCreator'

const OrderdetailsSkeleton = () => {
    return (
        <View>
            <View style={[styles.rowBetween]}>
                <SkeletonPlaceholder
                    style={{
                        width: '15%',
                        height: 5,
                        borderRadius: 5,
                        alignSelf: 'center',
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '20%',
                        height: 5,
                        borderRadius: 5,
                        alignSelf: 'center',
                    }}
                />
            </View>
            <View style={[styles.rowBetween, styles.mt_10]}>
                <SkeletonPlaceholder
                    style={{
                        width: '35%',
                        height: 5,
                        borderRadius: 5,
                        alignSelf: 'center',
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '10%',
                        height: 5,
                        borderRadius: 5,
                        alignSelf: 'center',
                    }}
                />
            </View>
            <View style={[styles.row, { marginTop: 30 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: 60,
                        height: 60,
                        borderRadius: 5,
                    }}
                />
                <View style={{ flex: 1, paddingLeft: 10 }}>
                    <SkeletonPlaceholder
                        style={{
                            width: '20%',
                            height: 5,
                            borderRadius: 5,
                        }}
                    />
                    <SkeletonPlaceholder
                        style={{
                            width: '40%',
                            height: 5,
                            borderRadius: 5,
                            marginTop: 10,
                        }}
                    />
                    <View style={[styles.rowBetween, styles.mt_10]}>
                        <SkeletonPlaceholder
                            style={{
                                width: '15%',
                                height: 5,
                                borderRadius: 5,
                            }}
                        />
                        <SkeletonPlaceholder
                            style={{
                                width: '20%',
                                height: 5,
                                borderRadius: 5,
                            }}
                        />
                    </View>
                </View>

            </View>
            <SkeletonPlaceholder
                style={{
                    width: '30%',
                    height: 5,
                    borderRadius: 5,
                    marginTop: 20,
                }}
            />
            <View style={[styles.rowBetween, styles.mt_10]}>
                <SkeletonPlaceholder
                    style={{
                        width: '15%',
                        height: 5,
                        borderRadius: 5,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '20%',
                        height: 5,
                        borderRadius: 5,
                    }}
                />
            </View>
            <View style={[styles.rowBetween, styles.mt_10]}>
                <SkeletonPlaceholder
                    style={{
                        width: '20%',
                        height: 5,
                        borderRadius: 5,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '18%',
                        height: 5,
                        borderRadius: 5,
                    }}
                />
            </View>
            <View style={[styles.rowBetween, styles.mt_10]}>
                <SkeletonPlaceholder
                    style={{
                        width: '10%',
                        height: 5,
                        borderRadius: 5,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '25%',
                        height: 5,
                        borderRadius: 5,
                    }}
                />
            </View>
            <SkeletonPlaceholder
                style={{
                    width: '25%',
                    height: 5,
                    borderRadius: 5,
                    marginTop: 30,
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 5,
                    borderRadius: 5,
                    marginTop: 10,
                }}
            />
            <View style={[styles.rowBetween, { marginTop: 20 }]}>
                <SkeletonPlaceholder
                    style={{
                        width: '20%',
                        height: 5,
                        borderRadius: 5,
                    }}
                />
                <SkeletonPlaceholder
                    style={{
                        width: '15%',
                        height: 5,
                        borderRadius: 5,
                    }}
                />
            </View>
        </View>
    )
}

export default memo(OrderdetailsSkeleton)

const styles = StyleSheet.create({
    container: {

    },
    mt_5: {
        marginTop: 5
    },
    mt_10: {
        marginTop: 10
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    rowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    }
})