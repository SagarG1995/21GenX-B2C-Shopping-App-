import { useMemo } from 'react'
import { useAppSelector } from '../../../redux/store'

export const useIsLoggedIn = () => {
    const isLoggedIn = useAppSelector(
        state => state.auth.isLoggedIn
    )

    return useMemo(() => {
        return isLoggedIn
    }, [isLoggedIn])
}