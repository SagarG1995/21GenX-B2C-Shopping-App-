import { View, StyleProp, ViewStyle } from 'react-native'
import React, { FC } from 'react'
import { SkeletonPlaceholder } from '../shared/utils/skeletonCreator'
import { SCREEN_WIDTH } from '../shared/constants/dimensions'

interface ProductCardSkeletonInterface {
    containerStyle?: StyleProp<ViewStyle>
}

const ProductCardSkeleton: FC<ProductCardSkeletonInterface> = ({
    containerStyle
}) => {
    return (
        <View style={[{ width: (SCREEN_WIDTH - 40) / 2 }, containerStyle]}>
            <SkeletonPlaceholder
                style={{
                    width: '100%',
                    height: (SCREEN_WIDTH - 40) / 2,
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
    )
}

export default ProductCardSkeleton