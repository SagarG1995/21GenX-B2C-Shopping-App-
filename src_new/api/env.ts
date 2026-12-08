import { isIOS } from '../shared/constants/dimensions';

const env = {
    baseUrl: 'https://api-prod.21genx.com/',// 'https://api.21genx.com:8000/',// 'https://api-prod.21genx.com/',
    soket: 'https://socket.21genx.com/',
    razorpaykey: 'rzp_live_Yxb8Ijl5l49esI', // 'rzp_test_mjh9TSqUl1Zgn9',// 'rzp_live_Yxb8Ijl5l49esI',
    webClientId: '961982161152-ebh3ds0t1r96jjonld15p5mo0trttp66.apps.googleusercontent.com',
    clevertapProjectID: 'RKW-8WZ-RK7Z',
    clevertapToken: '10b-032',
    clarityId: isIOS ? 'seoxb8capz' : 'sc6jv1jd9s',
    fireAnalyticsEvents: !__DEV__ ? false : true,
    writable: false,
}

Object.seal(env);

export default env;
