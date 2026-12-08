import { useMemo } from 'react'
import { useAppSelector } from '../../../redux/store'

export const useIsWishlistItem = (productId?: string) => {
    const wishlistIds = useAppSelector(
        state => state.wishlist.wishlistIds
    )

    return useMemo(() => {
        if (!productId) return false
        return wishlistIds?.includes(productId)
    }, [wishlistIds, productId])
}