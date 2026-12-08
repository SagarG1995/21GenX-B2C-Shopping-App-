import { GoogleSignin } from "@react-native-google-signin/google-signin";
import appleAuth from "@invertase/react-native-apple-authentication";
import { getAuth, revokeAccessToken } from "@react-native-firebase/auth";
import { showToast } from "../../../shared/utils/toastConfig";
import { store } from "../../../redux/store";
import { clearAuth } from "../authSlice";
import { clearProduct } from "../../product/productSlice";
import { clearWishlist } from "../../wishlist/wishlistSlice";
import { clearBrand } from "../../brand/brandSlice";
import { clearCart } from "../../cart/cartSlice";
import { clearPayment } from "../../payment/paymentSlice";
import { clearAddress } from "../../address/addressSlice";
import { clearHistory } from "../../history/historySlice";
import { clearProfile } from "../../profile/profileSlice";
import { clearShop } from "../../shop/shopSlice";
import { clearCategory } from "../../category/categorySlice";
import { clearSearch } from "../../search_old/searchSlice";
import { clearUtility } from "../../utility/utilitySlice";
import { clearAwards } from "../../awards/awardSlice";
import { clearCountry } from "../../country/countrySlice";
import { clearAllFilters } from "../../filter/filterSlice";
import { recordClevertapEvent } from "../../../shared/clevertap/events";
import { clearOrder } from "../../order/orderSlice";
import { clearChats } from "../../chat/chatSlice";
import { clearNotification } from "../../notification/notificationSlice";
import { clearAllPromotionFilters } from "../../promotion/promotionSlice";
import { clearFilterSearch } from "../../filterSearch/filterSearchSlice";
import { clearEmi } from "../../emi/emiSlice";


const revokeSignInWithAppleToken = async () => {
    // Get an authorizationCode from Apple
    const { authorizationCode } = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGOUT,
    });

    // console.log('revoke authorizationCode  ', authorizationCode);

    // Ensure Apple returned an authorizationCode
    if (!authorizationCode) {
        showToast(
            'error',
            'Apple Revocation failed - no authorizationCode returned',
        );
        return;
    }

    // Revoke the token
    await revokeAccessToken(getAuth(), authorizationCode);
    // console.log('revoke response  ', res, authorizationCode);
};

const logoutSdk = async () => {
    await GoogleSignin.revokeAccess();
    await GoogleSignin.signOut();
    revokeSignInWithAppleToken();
}

export const logout = () => {
    recordClevertapEvent('logout')
    store.dispatch(clearAuth())
    store.dispatch(clearProduct())
    store.dispatch(clearWishlist())
    store.dispatch(clearBrand())
    store.dispatch(clearCart())
    store.dispatch(clearPayment())
    store.dispatch(clearAddress())
    store.dispatch(clearProfile())
    store.dispatch(clearHistory())
    store.dispatch(clearShop())
    store.dispatch(clearCategory())
    store.dispatch(clearSearch())
    store.dispatch(clearUtility())
    store.dispatch(clearAwards())
    store.dispatch(clearCountry())
    store.dispatch(clearAllFilters())
    store.dispatch(clearOrder())
    store.dispatch(clearChats())
    store.dispatch(clearNotification())
    store.dispatch(clearAllPromotionFilters())
    store.dispatch(clearFilterSearch())
    store.dispatch(clearEmi())
    logoutSdk()
    // showToast('success', "Logged Out.")
    // store.dispatch(setShowAuthModal(true))
}