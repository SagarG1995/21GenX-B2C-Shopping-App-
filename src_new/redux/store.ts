import { combineReducers, configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice'
import homeReducer from '../features/home/homeSlice'
import productReducer from '../features/product/productSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'
import brandReducer from '../features/brand/brandSlice'
import cartReducer from '../features/cart/cartSlice'
import paymentReducer from '../features/payment/paymentSlice'
import addressReducer from '../features/address/addressSlice'
import profileReducer from '../features/profile/profileSlice'
import historyReducer from '../features/history/historySlice'
import shopReducer from '../features/shop/shopSlice'
import categoryReducer from '../features/category/categorySlice'
import utilityReducer from '../features/utility/utilitySlice'
import searchReducer from '../features/search/searchSlice'
import awardReducer from '../features/awards/awardSlice'
import countryReducer from '../features/country/countrySlice'
import filterReducer from '../features/filter/filterSlice'
import orderReducer from '../features/order/orderSlice'
import chatReducer from '../features/chat/chatSlice'
import promotionReducer from '../features/promotion/promotionSlice'
import notificationReducer from '../features/notification/notificationSlice'
import filtersearchReducer from '../features/filterSearch/filterSearchSlice'
import emiReducer from '../features/emi/emiSlice'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer, persistStore } from 'redux-persist';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

// 1. Combine reducers
export const rootReducer = combineReducers({
    auth: authReducer,
    home: homeReducer,
    wishlist: wishlistReducer,
    product: productReducer,
    brand: brandReducer,
    cart: cartReducer,
    payment: paymentReducer,
    address: addressReducer,
    profile: profileReducer,
    history: historyReducer,
    shop: shopReducer,
    category: categoryReducer,
    search: searchReducer,
    utility: utilityReducer,
    award: awardReducer,
    country: countryReducer,
    filter: filterReducer,
    order: orderReducer,
    chat: chatReducer,
    notification: notificationReducer,
    promotion: promotionReducer,
    filtersearch: filtersearchReducer,
    emi: emiReducer
    // location: locationReducer,
    // filter: filterReducer,
    // profile: profileReducer,
    // plans: planReducer,
    // search: searchReducer,
    // message: messageReducer
});

// 2. Set up persist config
const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['auth', 'home', 'wishlist', 'brand', 'cart', 'payment', 'address', 'profile', 'history', 'shop', 'category', 'search', 'utility', 'award', 'country', 'filter', 'order', 'chat', 'notification', 'promotion', 'filtersearch', 'emi'], // persist only these slices
    blacklist: ['navigation']
};

// 3. Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4. Create store with persisted reducer
export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false, // ⚠️ disable serializableCheck for redux-persist
        }),
})

// 5. Create persistor
export const persistor = persistStore(store);

export type RootStoreType = ReturnType<typeof store.getState>;
export type DispatchType = typeof store.dispatch;

export const useAppDispatch = (): DispatchType => {
    return useDispatch<DispatchType>()
};

export const useAppSelector = <TSelected>(
    selector: (state: RootStoreType) => TSelected
): TSelected => {

    const typedSelector: TypedUseSelectorHook<RootStoreType> = useSelector;

    return typedSelector(selector as any)
};
