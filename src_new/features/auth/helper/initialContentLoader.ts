// import AsyncStorage from "@react-native-async-storage/async-storage"
import { getAddressList } from "../../address/addressApi"
import { getAllBrands, getAllBrandsForPage } from "../../brand/brandApi"
import { getCartItems, getCartListCount } from "../../cart/cartApi"
import { getAllCategoriesFilterMenus, getParentCategoryMenu } from "../../category/categoryApi"
import { getAvailableUPIapps, getNetBankingOptions } from "../../payment/razoyPay"
import { getAppVersion, getMe } from "../../profile/profileApi"
import { getAllWishlistCount } from "../../wishlist/wishlistApi"
import { getUtility } from "../../utility/utilityApi"
import { getAllAwards } from "../../awards/awardApi"
import { getAllCountry } from "../../country/countryApi"
import { getHomePageCMS, getSlider } from "../../home/homeApi"
// import { changeIcon, getIcon } from "react-native-change-icon"
import { navigationRef } from "../../../app/navigation/NavigationRef"


export const loadEssentialAppData = async () => {
    console.log('loadEssentialAppData');
    // try {
    //     const icon = await getIcon();
    //     console.log(icon);
    //     changeIcon('Default')
    // } catch (error) {
    //     console.log(error);
    // }
    await Promise.allSettled([
        getParentCategoryMenu(),
        getAllBrands(),
        getUtility(),
        getAllAwards(),
        getAllCountry(),
        getAllBrandsForPage(),
        getAllCategoriesFilterMenus(),
        getAppVersion(),
        getHomePageCMS(),
        getSlider('?title=Top Section')
    ]);
}

export const loadInitialLoggedInAppData = async () => {
    console.log('loadInitialLoggedInAppData');

    // await AsyncStorage.clear();

    const promises = [
        getAllWishlistCount(),
        getAvailableUPIapps(),
        getNetBankingOptions(),
        getAddressList(),
        getMe(),
        getCartListCount()
    ];

    if (navigationRef.isReady()) {
        const routeName = navigationRef.getCurrentRoute()?.name;
        if (routeName === 'checkout') {
            const route: any = navigationRef.getCurrentRoute();
            const isBuyNow = route?.params?.isBuyNow || false;
            promises.push(getCartItems(isBuyNow));
        }
    }
    await Promise.allSettled(promises);
}