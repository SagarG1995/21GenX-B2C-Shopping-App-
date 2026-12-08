import { View, StyleProp, ViewStyle } from 'react-native'
import React, { FC } from 'react'
import { SkeletonPlaceholder } from '../shared/utils/skeletonCreator'


interface ShopMenuSkeleton {
    containerStyle?: StyleProp<ViewStyle>
}


const ShopMenuSkeleton: FC<ShopMenuSkeleton> = ({
    containerStyle
}) => {
    return (
        <View style={[{ marginHorizontal: 15 }, containerStyle]}>
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 90,
                    borderRadius: 12,
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 90,
                    borderRadius: 12,
                    marginTop: 15
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 90,
                    borderRadius: 12,
                    marginTop: 15
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 90,
                    borderRadius: 12,
                    marginTop: 15
                }}
            />
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: 90,
                    borderRadius: 12,
                    marginTop: 15
                }}
            />

        </View>
    )
}

export default ShopMenuSkeleton