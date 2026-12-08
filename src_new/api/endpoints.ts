export const endpoints = {
    // Auth
    sendotp: 'v1/auth/b2c/send/login/otp',
    verifyotp: 'v1/auth/b2c/veryfy/loging/otp',
    googleloginep: 'v1/auth/b2c/firebase/google',
    appleloginep: 'v1/auth/b2c/firebase/apple-signin',
    refreshTokenep: 'v1/auth/b2c/refresh-token',
    logindetails: 'v1/auth/b2c/get-login-details',
    deleteaccountotpsend: 'v1/auth/b2c/send-otp',
    deleteaccount: '/v1/auth/b2c/delete-account',

    // Profile
    profiledataep: 'v1/auth/b2c/me',
    updateProfileep: 'v1/auth/b2c/me/edit',
    sendOtpForPhoneep: 'v1/auth/b2c/change-phone/send-otp',
    sendOtpForEmailep: 'v1/auth/b2c/change-email/send-otp',
    verifyPhoneep: 'v1/auth/b2c/change-phone/verify-otp',
    verifyEmailep: 'v1/auth/b2c/change-email/verify-otp',

    // Address
    allAddressep: 'v1/u-address/get-all-add/b2c',
    deleteAddressep: '/v1/u-address/delete-address/b2c/',
    addAddressep: 'v1/u-address/add/b2c/address',
    editAddressep: 'v1/u-address/update-add/b2c/',
    defaultAddressep: 'v1/u-address/default-address/b2c/',
    getDefaultAddressep: 'v1/u-address/default-add/b2c/',
    getaddressbypincode: 'v1/u-address/pincode/',

    // Home
    bannerep: 'v1/app/get-shop-page-banner',
    getAllProducts: 'v1/products/get-all-products',
    getCategoryep: 'v1/filter/get/category',
    categoryTagep: 'v1/categories/get-tags-category',
    brandListep: 'v1/filter/get/brand',
    awardListep: 'v1/filter/get/award',
    utilityListep: 'v1/filter/get/utility',
    countryListep: 'v1/filter/get/country',
    topCountryListep: 'v1/country/top-countries',
    homePageCmsEp: 'v1/cms/get-active-content?content_type=b2c-home-app',
    getFilterContentEp: 'v1/cms/get-filter-content',
    campaignSectionData:
        'v1/cms/get-selected-section?content_type=b2c-home-app&section_name=promotion',
    getallbrand: 'v1/filter/get-all/brand',

    // Prebook
    prebookproductlistep: 'v1/pre-order/get-user-product-list',
    prebookproductdetailsep: 'v1/pre-order/get-user-single-product',
    prebookproductcmssep: 'v1/pre-order/get-product-cms',
    prebookproductvariationsep: 'v1/pre-order/get-product-variations',
    prebookproductvariationaltsep: 'v1/pre-order/get-alt-variations',
    addtowishlistprebookproduct: 'v1/pre-order/add-product-wishlist',
    removewishlistprebookproduct: 'v1/pre-order/remove-product-Wishlist',
    addtocartprebookproduct: 'v1/pre-order/add-to-cart',
    getprebookcartdata: 'v1/pre-order/get-checkout-product',
    qtyupdateprebookcartdata: 'v1/pre-order/update-quantity',
    orderdataprebookcartdata: 'v1/pre-order/get-payment-amount',
    verifyprebookpayment: 'v1/pre-order/payment-verify',
    prebookorderlist: 'v1/pre-order/get-user-order-list',
    prebookorderdetails: 'v1/pre-order/get-preorder-details',

    // Wishlist
    getWishList: 'v1/wishlist/get-wishlist/b2c',
    removeWishlistep: 'v1/wishlist/delete-wishlist/b2c/',
    addToWishlist: '/v1/wishlist/create-wishlist',
    getWishListIds: '/v1/wishlist/get/ids',

    // Cart
    addToCartep: 'v1/cart/add',
    getCartListep: 'v1/app/get/cart?page=1&limit=500',
    deleteCartep: 'v1/app/cart/removeByIds',
    quantityUpdateep: 'v1/cart/edit/',
    onlinepaymentep: 'v1/orders/payment-order-b2c',
    verifypayment: 'v1/orders/payment-verify-b2c',
    codorderep: 'v1/orders/place-order',
    addsaveforlater: 'v1/app/save-for-later',
    getsaveforlater: 'v1/app/get-save-for-later',
    addbacktocart: 'v1/app/move-to-cart',
    deletefromsavelater: 'v1/app/remove-from-save-for-later',
    getCartIds: 'v1/app/cart-count',
    verifyvpa: 'v1/validate/verify-vpa',
    updategiftoption: 'v1/cart/update-gift-options',
    netbankingoptions: '/v1/validate/get-netbanking-banks',
    verifyorder: "v1/orders/check-verify-order/",

    //emi
    emiplans: 'v1/validate/get-emi-plan?',

    // Shop
    shop: 'v1/app/shop-page',
    awards: 'v1/filter/get/award',
    rightCategory: 'v1/categories/get-parent',
    categoryep: 'v1/categories/get-parent/',

    // Brand
    individual_brand_home: 'v1/brand-page-cms/content-list',
    individualbrandcmswithslug: 'v1/brand-page-cms/content-list-slug',
    addtorecentbrandviewep: 'v1/recent-activity/add-recent-view-brand',
    allbrandsep: 'v1/app/brand-page',

    // Country / Utility / Award
    allcountryep: 'v1/app/courty-page',
    utilityep: 'v1/app/utility-page',
    allawardep: 'v1/app/award-page',

    // Orders
    orderlist: 'v1/orders/get-order-list',
    orderdetails: 'v1/orders/get-order-details/',
    cancelorder: 'v1/orders/order-cancel',
    reorder: 'v1/app/reorder',
    returnorder: 'v1/orders/return-order',
    ordertracking: 'v1/orders/get-order-tracking',
    postfeedbackurl: 'v1/orders/post-feedback',
    getfeedbackurl: 'v1/orders/get-feedback',
    orderfeedback: "/v1/reviews/product-reviews",
    review: '/v1/delivery-experience/',

    // Product Details
    productdetailsep: 'v1/products/get-product/',
    comboproductep: 'v1/combo/active',
    productSubImagesProductIdep: 'v1/product-images/get/product/',
    variationProductep: 'v1/variations/get-product',
    productcms: 'v1/product-cms/get-product-dtl-content',
    productSpecificationep: 'v1/products/get-product-spacefication',
    variationsep:
        'v1/variations/get-product-variations?filter[variation_group_id][$eq]=',
    variationsep2: 'v1/variations/get-options',
    addtorecentproductviewep: 'v1/recent-activity/add-recent-view',
    deliverydateep: 'v1/orders/check-delivery-date',
    notifymeep: 'v1/notify/me',
    recentProducts: 'v1/products/user-recent-views',

    // Product List
    childcategoryData: 'v1/products/child-product/',
    allproductslug: 'v1/app/products/',
    // getfiltercategoriesep: 'v1/categories/get/menu',
    getfiltercategoriesep: 'v1/filter/get-all/category?page=1&limit=1000',
    reels: 'v1/products/get-related-category-products/',
    getproductlist: 'v1/products/get-Product-list-b2c',

    // History
    getproducthistoryep: 'v1/recent-activity/get-recent-activity',
    getbrandhistoryep: 'v1/recent-activity/get-recent-activity-brand',
    deleteproducthistory: 'v1/recent-activity/delete-recent-view',
    deletebrandhistory: 'v1/recent-activity/delete-recent-view-brand',

    // Policies
    refundcancellation: 'v1/cms/refund-cancellation',
    warranty: 'v1/cms/refund-warranty',
    privacypolicy: 'v1/cms/privacy-policies',
    termsOfUse: 'v1/cms/terms-condition',
    shippingPolicy: 'v1/cms/refund-shipping',

    // Coupons
    couponlist: 'v1/coupon/getCouponAsPerCart/b2c',
    applycoupon: 'v1/coupon/apply-coupon-code',
    allcouponlist: 'v1/coupon/get-user-coupon',

    // FAQ
    getfaq: 'v1/cms/get-populate',

    // Search
    searchep: 'v1/products/get-search-suggestion?search=',
    addsearchhistory: 'v1/app/add-search-history',
    searchhistory: 'v1/app/get-search-history?filterType=',
    deletesearchrecords: 'v1/app/delete-search-records',
    weeklytrending: 'v1/search-products/get-weekly-trending-products',
    topcategory: 'v1/products/get-top-catgory',
    suggession: 'v1/search-products/suggest?q=',
    searchproductlist: 'v1/search-products/search',

    // Wallet
    createwalletorderid: 'v1/wallet/create-order',
    verifywalletrecharge: 'v1/wallet/verify-payment',
    walletbalance: 'v1/wallet/get-wallet-amount',
    wallettransaction: 'v1/wallet/get-wallet-transaction',

    // Contact
    contactUs: 'v1/contactUs/add',

    // App
    appversion: 'v1/app/version/',
    splashscreen: 'v1/app/splash-screen/get',

    // Notifications
    allnotification: 'v1/clevertap/get-user-notifications',
    markreadnotification: 'v1/clevertap/notifications/read',

    // Chat
    chatBrandList: 'api/brands/list',
    chatHistory: 'api/chats/history',

    // promotion
    promotionfilter: 'v1/promotion-page/get-filter/'
};