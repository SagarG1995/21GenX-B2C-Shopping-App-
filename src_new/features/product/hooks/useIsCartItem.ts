import { useMemo } from 'react'
import { useAppSelector } from '../../../redux/store'

export const useIsCartItem = (productId?: string) => {
    const productIds = useAppSelector(
        state => state.cart?.cartProductIds
    )

    return useMemo(() => {
        if (!productId) return false
        return productIds?.includes(productId)
    }, [productIds, productId])
}