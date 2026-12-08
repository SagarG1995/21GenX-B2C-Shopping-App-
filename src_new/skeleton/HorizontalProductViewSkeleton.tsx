import { ScrollView } from 'react-native'
import React from 'react'
import ProductCardSkeleton from './ProductCardSkeleton'

const HorizontalProductViewSkeleton = () => {
    return (
        <ScrollView horizontal style={{ marginTop: 20 }}>
            <ProductCardSkeleton containerStyle={{ marginRight: 16 }} />
            <ProductCardSkeleton containerStyle={{ marginRight: 16 }} />
            <ProductCardSkeleton />
        </ScrollView>
    )
}

export default HorizontalProductViewSkeleton