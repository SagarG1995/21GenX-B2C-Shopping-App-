import { Linking } from 'react-native';
import { applyAllProductFilters, getQueryParams } from './helper';
import { getStateFromPath as defaultGetStateFromPath, PathConfigMap } from '@react-navigation/native';
import { navigationRef } from '../app/navigation/NavigationRef';


const normalizeDeepLink = (incomingUrl: string) => {
    let url = incomingUrl;

    if (!url) {
        return null;
    }
    /**
     * PRODUCT DETAILS
     */
    if (
        url.includes('https://www.21genx.com/share/product') ||
        (url.includes('https://www.21genx.com/product') && url.includes('/buy/'))
    ) {
        const productId = url.split('/').pop();
        url = `projectgenx21://productdetails/${productId}`;
    }
    /**
     * BRAND
     */
    if (url.includes('https://www.21genx.com/brand')) {
        const parts = url.split('/').filter(Boolean);

        const brandIndex = parts.indexOf('brand');

        const brandSlug = parts[brandIndex + 1];
        const showProduct = parts[brandIndex + 2];

        url = showProduct
            ? `projectgenx21://individualbrand/${brandSlug}/1`
            : `projectgenx21://individualbrand/${brandSlug}`;
    }

    /**
   * AWARDS
   */
    if (url === 'https://www.21genx.com/awards') {
        url = 'projectgenx21://allawards';
    }

    if (url.includes('https://www.21genx.com/awards/')) {
        url =
            'projectgenx21://productlist?award_slug=' + url.split('awards/').pop();
    }

    /**
   * COUNTRIES
   */
    if (url === 'https://www.21genx.com/countries') {
        url = 'projectgenx21://allcountry';
    }

    if (url.includes('https://www.21genx.com/countries/')) {
        url =
            'projectgenx21://productlist?country_slug=' +
            url.split('countries/').pop();
    }

    /**
   * CATEGORY
   */
    if (url === 'https://www.21genx.com/category') {
        url = 'projectgenx21://category';
    }

    /**
   * UTILITIES
   */
    if (url === 'https://www.21genx.com/utilities') {
        url = 'projectgenx21://utility';
    }

    if (url.includes('https://www.21genx.com/utilities/')) {
        const tag = url.split('utilities/').pop();

        const slug = String(tag)
            .replace(/-/g, ' ')
            .replace(/\b\w/g, char => char.toUpperCase());

        url = 'projectgenx21://productlist?utility_tag=' + slug;
    }


    /**
   * SEARCH
   */
    if (
        url.includes('https://www.21genx.com/product?search=')
        // ||
        // url.includes('https://www.21genx.com/search?search=')
    ) {
        const params = getQueryParams(url);
        const s_query = params.search;
        url = `projectgenx21://allproduct?search_query=${encodeURIComponent(s_query)}&refreshId=${Date.now()}`;
    }

    /**
   * SEARCH PRODUCT LIST
   */
    if (
        url.includes('https://www.21genx.com/search?q=')
    ) {
        const params = getQueryParams(url);
        url = 'projectgenx21://searchproductlist?refreshId=' + Date.now();

        // search
        if (params.q) {
            url += `&search=${params.q}`;
        }

        // category
        if (params.category) {
            url += `&category=${params.category}`;
        }

        // brand
        if (params.brand) {
            url += `&brand=${params.brand}`;
        }

        // price
        if (params.price) {
            const p = params.price?.split('-')
            url += `&min_price=${p[0]}&max_price=${p[1]}`;
        }

        // sort
        if (params.sort) {
            url += `&sort=${params.sort}`;
        }
        console.log('search productlist : ', url);

    }

    /**
   * BRAND FILTER
   */
    if (url.includes('https://www.21genx.com/product?name=brand')) {
        const params = getQueryParams(url);
        const brandId = params.id;
        if (brandId) {
            url = `projectgenx21://allproduct?brand_id=${brandId}&refreshId=${Date.now()}`;
        }
    }

    /**
   * PRODUCTS PAGE
   * https://www.21genx.com/products?category=1
   */
    const isProductsPage = /21genx\.com\/products/.test(url);
    if (isProductsPage) {
        const params = getQueryParams(url);
        url = 'projectgenx21://allproduct?refreshId=' + Date.now();
        // category → child_category_id
        if (params.category) {
            url += `&child_category_id=${params.category}`;
        }

        // country → country_id
        if (params.country) {
            url += `&country_id=${params.country}`;
        }

        // brand
        if (params.brand) {
            url += `&brand_id=${params.brand}`;
        }

        // award → awards
        if (params.award) {
            url += `&awards=${params.award}`;
        }

        // utility → utility_tags
        if (params.utility) {
            url += `&utility_tags=${params.utility}`;
        }

        // sort
        if (params.sort) {
            url += `&sortbyOption=${params.sort}`;
        }
    }

    /**
  * PROMOTION
  */
    if (url.includes('promotion')) {
        const promotion = url.split('promotion/').pop()!;
        url = `projectgenx21://promotion/${promotion}`;
        // console.log(url);
    }


    return url;
};

export const deepLinkConfig: any = {
    prefixes: [
        'projectgenx21://',
        'https://www.21genx.com',
        'https://21genx.com',
    ],

    async getInitialURL() {
        try {
            const initialUrl = await Linking.getInitialURL();
            if (!initialUrl) {
                return null;
            }
            const finalUrl = normalizeDeepLink(initialUrl);
            console.log('getInitialURL =>', finalUrl);
            return finalUrl;
        } catch (e) {
            console.log('getInitialURL error =>', e);
            return null;
        }
    },

    subscribe(listener: (arg0: any) => void) {
        const linkingSubscription = Linking.addEventListener('url', ({ url }) => {
            const finalUrl = normalizeDeepLink(url);
            console.log('subscribe finalUrl =>', finalUrl);
            setTimeout(() => {
                listener(finalUrl);
            }, 300);
        });

        return () => {
            linkingSubscription.remove();
        };
    },

    getStateFromPath(path: string, options: { path?: string; initialRouteName?: string; screens: PathConfigMap<{}>; } | undefined) {
        const state = defaultGetStateFromPath(path, options);
        if (!state) {
            return state;
        }

        // routes opened directly from deeplink
        const protectedRoutes = [
            'productdetails',
            'productlist',
            'allproduct',
            'individualbrand',
            'promotion',
            'category',
            'checkout',
            'wishlist',
            'utility',
            'allbrands',
            'allawards',
            'allcountry',
            'workfromhome',
            'campaignproductlist',
            'orderdetails',
            'searchproductlist'
        ];
        const firstRoute = state?.routes?.[0];
        if (firstRoute?.name === 'allproduct') {
            applyAllProductFilters(firstRoute.params ?? {});

            // Remove params since Redux now holds them
            return {
                ...state,
                routes: [
                    {
                        ...firstRoute,
                        params: {}, // new object, not mutating readonly property
                    },
                ],
            };
        }
        if (firstRoute && protectedRoutes.includes(firstRoute.name)) {
            // const currentRoutes =
            //     navigationRef.current?.getRootState?.()?.routes || [];

            // const alreadyHasHome = currentRoutes.some(r => r.name === 'home');
            // if (alreadyHasHome) {
            //     return {
            //         ...state,
            //         routes: [...currentRoutes, firstRoute],
            //         index: currentRoutes.length,
            //     };
            // }
            return {
                ...state,
                routes: [
                    {
                        name: 'home',
                    },
                    firstRoute,
                ],
                index: 1,
            };
        }
        return state;
    },

    config: {
        screens: {
            initialRouteName: 'home',
            productdetails: {
                path: 'productdetails/:product_id',
                parse: {
                    product_id: (product_id: any) => product_id,
                },
            },
            wishlist: 'wishlist',
            individualbrand: {
                path: 'individualbrand/:brand_slug/:show_product?',
                parse: {
                    brand_slug: (brand_slug: any) => brand_slug,
                    show_product: (show_product: any) => show_product,
                },
            },
            productlist: {
                path: 'productlist/:category_slug?/:award_slug?/:country_slug?/:utility_tag?/:pageTitle?',
                parse: {
                    category_slug: (category_slug: any) => category_slug,
                    award_slug: (award_slug: any) => award_slug,
                    country_slug: (country_slug: any) => country_slug,
                    utility_tag: (utility_tag: any) => utility_tag,
                    pageTitle: (pageTitle: any) => pageTitle,
                },
            },
            orderdetails: {
                path: 'orderdetails/:order_id',
                parse: {
                    order_id: (order_id: any) => order_id,
                },
            },
            allproduct: {
                path: 'allproduct',
            },
            searchproductlist: {
                path: 'searchproductlist'
            },
            promotion: {
                path: 'promotion/:slug',
                parse: {
                    slug: (slug: string) => slug,
                },
            },
            allawards: 'allawards',
            allcountry: 'allcountry',
            allbrands: 'allbrands',
            // notfound: {
            //     path: '*',
            // },
        },
    },
};

export const appDeeplinkUrl = 'projectgenx21://'