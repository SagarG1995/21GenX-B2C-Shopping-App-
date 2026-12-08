
import React, { FC } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from '../../features/home/screens/Home'
import ProductDetails from '../../features/product/screens/ProductDetails'
import Wishlist from '../../features/wishlist/screens/Wishlist'
import BrandDetails from '../../features/brand/screens/BrandDetails'
import Cart from '../../features/cart/screens/Cart'
import CheckoutCoupons from '../../features/cart/screens/CheckoutCoupons'
import PaymentMethods from '../../features/payment/screens/PaymentMethods'
import Address from '../../features/address/screens/Address'
import EditAddress from '../../features/address/screens/EditAddress'
import RechargeWallet from '../../features/wallet/screens/RechargeWallet'
import Profile from '../../features/profile/screens/Profile'
import Wallet from '../../features/wallet/screens/Wallet'
import Contact from '../../features/profile/screens/Contact'
import Policy from '../../features/profile/screens/Policy'
import Coupons from '../../features/profile/screens/Coupons'
import Orders from '../../features/order/screens/Orders'
import Faq from '../../features/profile/screens/Faq'
import History from '../../features/history/screens/History'
import EditProfile from '../../features/profile/screens/EditProfile'
import Shop from '../../features/shop/screens/Shop'
import Search from '../../features/search/screens/Search'
import Category from '../../features/category/screens/Category'
import ProductCatalogList from '../../features/catalog/screens/ProductCatalogList'
import Utility from '../../features/utility/screens/Utility'
import Awards from '../../features/awards/screens/Awards'
import Country from '../../features/country/screens/Country'
import Brands from '../../features/brand/screens/Brands'
import ProductListing from '../../features/product/screens/ProductListing'
import OrderDetails from '../../features/order/screens/OrderDetails'
import ChatList from '../../features/chat/screens/ChatList'
import IndividualChat from '../../features/chat/screens/IndividualChat'
import Reels from '../../features/reel/screens/Reels'
import Notification from '../../features/notification/screens/Notification'
import Promotion from '../../features/promotion/screens/Promotion'
import Onboarding from '../../features/onboarding/screens/Onboarding'
import DeleteAccount from '../../features/profile/screens/DeleteAccount'
import SearchProductList from '../../features/search/screens/SearchProductList'
import EmiProviderSelection from '../../features/emi/screens/EmiProviderSelection'
import OrderReviewForm from '../../features/order/screens/OrderReviewForm'


const Stack = createNativeStackNavigator()

interface DashboardNavigator {
    showOnboarding?: boolean
}

const DashboardNavigator: FC<DashboardNavigator> = ({
    showOnboarding = false
}) => {

    return (
        <Stack.Navigator
            screenOptions={{ headerShown: false }}
            // initialRouteName='onboarding'
            initialRouteName={showOnboarding ? 'onboarding' : 'home'}
        >
            <Stack.Screen component={Home} name="home" />
            <Stack.Screen component={ProductDetails} name="productdetails" />
            <Stack.Screen component={Wishlist} name='wishlist' />
            <Stack.Screen component={BrandDetails} name='individualbrand' />
            <Stack.Screen component={Cart} name='checkout' />
            <Stack.Screen component={CheckoutCoupons} name='checkoutcoupons' />
            <Stack.Screen component={PaymentMethods} name='paymentmethods' />
            <Stack.Screen component={Address} name='address' />
            <Stack.Screen component={EditAddress} name='editaddress' />
            <Stack.Screen component={RechargeWallet} name='rechargewallet' />
            <Stack.Screen component={Profile} name='profile' />
            <Stack.Screen component={EditProfile} name='editprofile' />
            <Stack.Screen component={Wallet} name='wallet' />
            <Stack.Screen component={Contact} name='contact' />
            <Stack.Screen component={Policy} name='policy' />
            <Stack.Screen component={Coupons} name='coupons' />
            <Stack.Screen component={Orders} name='orders' />
            <Stack.Screen component={Faq} name='faq' />
            <Stack.Screen component={History} name='history' />
            <Stack.Screen component={Shop} name='shop' />
            <Stack.Screen component={Search} name='search' />
            <Stack.Screen component={Category} name='category' />
            <Stack.Screen component={ProductCatalogList} name='productlist' />
            <Stack.Screen component={Utility} name='utility' />
            <Stack.Screen component={Awards} name='allawards' />
            <Stack.Screen component={Country} name='allcountry' />
            <Stack.Screen component={Brands} name='allbrands' />
            <Stack.Screen component={ProductListing} name='allproduct' />
            <Stack.Screen component={OrderDetails} name='orderdetails' />
            <Stack.Screen component={ChatList} name='chatlist' />
            <Stack.Screen component={IndividualChat} name='individualchat' />
            <Stack.Screen component={Reels} name='reels' />
            <Stack.Screen component={Notification} name='notification' />
            <Stack.Screen component={Promotion} name='promotion' />
            <Stack.Screen component={Onboarding} name='onboarding' />
            <Stack.Screen component={DeleteAccount} name='deleteaccount' />
            <Stack.Screen component={SearchProductList} name='searchproductlist' />
            <Stack.Screen component={EmiProviderSelection} name='emiproviderselection' />
            <Stack.Screen component={OrderReviewForm} name='orderreviewform' />
        </Stack.Navigator>
    )
}

export default DashboardNavigator
