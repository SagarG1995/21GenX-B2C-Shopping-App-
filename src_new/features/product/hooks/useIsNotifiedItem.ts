import { useMemo } from 'react'
import { useAppSelector } from '../../../redux/store'

export const useIsNotifiedItem = (productId?: string) => {
    const productIds = useAppSelector(
        state => state.product?.notifyProductsIds
    )

    return useMemo(() => {
        if (!productId) return false
        return productIds?.includes(productId)
    }, [productIds, productId])
}