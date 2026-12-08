
import React, { FC, memo } from 'react'
import CMSWebViewRenderer from './CMSWebViewRenderer'
import { useRoute } from '@react-navigation/native'
interface HomeTab {

}
const HomeTab: FC<HomeTab> = ({

}) => {
    const route = useRoute<any>()
    const { brandSlug } = route.params;
    // console.log('brandSlug H ', brandSlug);

    return (
        <CMSWebViewRenderer
            brandSlug={brandSlug}
        />
    )
}

export default memo(HomeTab)