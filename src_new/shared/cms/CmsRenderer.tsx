
import React, { FC, memo } from 'react'
import CategoryTemplate1 from './template/CategoryTemplate1';
import SaleCampaignSlider from './template/SaleCampaignSlider';
import WFHTemplate1 from './template/WFHTemplate1';
import HeroSection from './template/HeroSection';
import DebutBrandSection from './template/DebutBrandSection';
import BrandTemplate1 from './template/BrandTemplate1';
import AwardTemplate1 from './template/AwardTemplate1';
import UtilityTemplate1 from './template/UtilityTemplate1';
import HomepageBanner from './template/HomepageBanner';
import CountryTemplate1 from './template/CountryTemplate1';
import TrendingWorldWide from './template/TrendingWorldWide';
import RecomandedSection from './template/RecomandedSection';
import BrandTemplate4 from './template/BrandTemplate4';
import ReelTemplate from './template/ReelTemplate';

interface CmsRendererInterface {
    data: any
}
const CmsRenderer: FC<CmsRendererInterface> = ({
    data
}) => {

    // console.log('==> ', data);


    switch (data?.component) {
        case 'CategoryTemplate1':
            return <CategoryTemplate1 sectionId={data?.id} />
        case 'SaleCampaignSlider':
            return <SaleCampaignSlider sectionId={data?.id} />
        case 'TrendingWorldWide':
            return <TrendingWorldWide sectionId={data?.id} />
        case 'WFHTemplate1':
            return <WFHTemplate1 sectionId={data?.id} />
        case 'RecomandedSection':
            return <RecomandedSection sectionId={data?.id} />
        case 'HeroSection':
            return <HeroSection sectionId={data?.id} />
        case 'DebutBrandSection':
            return <DebutBrandSection sectionId={data?.id} />
        case 'BrandTemplate1':
            return <BrandTemplate1 sectionId={data?.id} />
        case 'BrandTemplate4':
            return <BrandTemplate4 sectionId={data?.id} />
        case 'AwardTemplate1':
            return <AwardTemplate1 sectionId={data?.id} />
        case 'UtilityTemplate1':
            return <UtilityTemplate1 sectionId={data?.id} />
        case 'HomepageBanner':
            return <HomepageBanner sectionId={data?.id} />
        case 'CountryTemplate1':
            return <CountryTemplate1 sectionId={data?.id} />
        case 'Reel':
            return <ReelTemplate sectionId={data?.id} />
        default:
            return null;
    }
}

export default memo(CmsRenderer)