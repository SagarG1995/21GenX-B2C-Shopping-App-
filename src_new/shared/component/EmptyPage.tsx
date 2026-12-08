import { View, Text, StyleSheet, Image } from 'react-native';
import React, { FC } from 'react';
import CustomButton from './CustomButton';
import { useNavigation } from '@react-navigation/native';
import { images } from '../constants/images';
import { fonts } from '../constants/fonts';
import { colors } from '../constants/colors';
import { DEVICE_WIDTH } from '../../../src/utils/variables';
import { nf } from '../constants/scale';

interface EmptyPageInterface {
  page?: string;
  style?: any;
  data?: any;
  onRetry?: () => void
}

const EmptyPage: FC<EmptyPageInterface> = ({ page, style, data, onRetry }) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      {page === 'checkout' && (
        <>
          <Image source={images.emptycart} style={styles.image} resizeMode='contain' />

          <Text style={styles.heading} adjustsFontSizeToFit numberOfLines={1}>
            Oops! Your Bag is Empty
          </Text>
          <Text style={styles.text} adjustsFontSizeToFit numberOfLines={2}>
            Looks like you haven't added anything yet. Start shopping and fill
            your bag with your favourites!
          </Text>
        </>
      )}
      {page === 'coupon' && (
        <>
          <Image source={images.nocoupon} style={styles.image} resizeMode='contain' />

          <Text style={styles.heading}>No Coupons Available</Text>
          <Text style={styles.text}>
            Stay tuned for future discounts and deals.
          </Text>
        </>
      )}
      {page === 'address' && (
        <View style={{ top: -80, alignItems: 'center' }}>
          <Image source={images.noaddress} style={[styles.image, { height: 180 }]} resizeMode='contain' />
          <Text style={styles.heading}>No Address Found</Text>
          <Text style={styles.text}>
            Add a delivery address to proceed with your order.
          </Text>
          {/* <CustomButton
            label="Add New Address"
            containerStyle={{
              height: 44,
              width: '50%',
              marginTop: 25,
              alignSelf: 'center',
            }}
            onPress={() => navigation.navigate('editaddress')}
          /> */}
        </View>
      )}
      {page === 'wallet-transaction' && (
        <>
          <Image
            source={images.notransaction}
            style={[styles.image, style]}
            resizeMode='contain'
          />
          <Text style={[styles.heading]}>No Transaction</Text>
        </>
      )}
      {page === 'wallet-success' && (
        <>
          <Image
            source={images.rechargesuccesswallet}
            style={[styles.image, style]}
            resizeMode='contain'
          />
          <Text style={[styles.heading, { marginTop: 25 }]}>
            Wallet Recharge of ₹{data?.amount} Successful!
          </Text>
          <Text style={[styles.text, { marginTop: 10 }]}>
            Your balance has been updated, and you're all set to make your next
            transaction.
          </Text>
        </>
      )}
      {page === 'wallet-failed' && (
        <>
          <Image
            source={images.rechargfailedwallet}
            style={[styles.image]}
            resizeMode='contain'
          />
          <Text style={[styles.heading, { marginTop: 25 }]}>
            Wallet Recharge Unsuccessful
          </Text>
          <Text style={[styles.text, { marginTop: 10 }]}>
            Unfortunately, your wallet recharge couldn't be processed. Please
            attempt again later.
          </Text>
          <Text style={[styles.text, { marginTop: 10, fontFamily: fonts.bold }]}>
            {data?.reason}
          </Text>
          <CustomButton
            label='Retry'
            containerStyle={styles.retryButton}
            onPress={onRetry}
          />
        </>
      )}
      {page === 'credit' && (
        <>
          <Image source={images.emptycredit} style={styles.image} resizeMode='contain' />
          <Text style={styles.heading}>Your Wallet is Empty</Text>
          {/* <Text style={styles.text}>
            Lorem ipsum dolor sit amet consectetur. Aliquam massa.
          </Text> */}
        </>
      )}
      {page === 'noconnection' && (
        <>
          <Image
            source={images.connectionlost}
            style={styles.image}
            resizeMode='contain'
          />
          <Text style={styles.heading}>Connection Lost</Text>
          {/* <Text style={styles.text}>
            Lorem ipsum dolor sit amet consectetur. Aliquam massa.
          </Text> */}
          <CustomButton
            label="Retry"
            containerStyle={{
              height: 44,
              width: '50%',
              marginTop: 25,
              alignSelf: 'center',
            }}
          />
        </>
      )}
      {page === 'orderplaced' && (
        <>
          <Image source={images.orderplaced} style={styles.image} resizeMode='contain' />
          <Text style={styles.heading}>Your Order has been confirmed</Text>
          <CustomButton
            label="Continue Shopping"
            containerStyle={{
              height: 44,
              width: '60%',
              marginTop: 25,
              alignSelf: 'center',
            }}
            onPress={() => navigation.navigate('home')}
          />
        </>
      )}
      {page === 'orderhistory' && (
        <>
          <Image source={images.emptyorder} style={styles.image} resizeMode='contain' />

          <Text style={styles.heading}>Your Order List is Empty</Text>
          <Text style={styles.text}>
            Start shopping to see your orders here.
          </Text>
          <CustomButton
            label="Continue Shopping"
            containerStyle={{
              height: 44,
              width: '60%',
              marginTop: 25,
              alignSelf: 'center',
            }}
            onPress={() => navigation.navigate('allproduct')}
          />
        </>
      )}
      {page === 'wishlist' && (
        <>
          <Image
            source={images.emptywishlist}
            style={[styles.image, { width: '70%' }]}
            resizeMode='contain'
          />

          <Text style={styles.heading}>Oops! Wishlist is Empty</Text>
          <Text style={styles.text}>
            Start exploring and add your favorite products to your wishlist!
          </Text>
        </>
      )}
      {page === 'allproduct' && (
        <>
          <Image
            source={images.noproducts}
            style={[styles.image, { width: '80%' }]}
            resizeMode='contain'
          />
          <Text style={styles.heading}>Lost in the Digital Abyss!!!</Text>
          <Text style={[styles.text]}>This page seems to have disappeared into the void. Let’s help you find your way back!</Text>
          <CustomButton
            label="Back To Home"
            containerStyle={{
              height: 44,
              width: '60%',
              marginTop: 35,
              alignSelf: 'center',
            }}
            onPress={() => navigation.reset({ index: 0, routes: [{ name: 'home' }] })}
          />
        </>
      )}
      {page === 'comingsoon' && (
        <>
          <Image
            source={images.comingsoon}
            style={[styles.image, { width: '70%', height: 200, }]}
            resizeMode='contain'
          />
          <Text style={styles.heading}>Coming Soon!</Text>
          <Text style={styles.text}>
            Stay tuned for exciting updates and features that are on the way.
          </Text>
        </>
      )}

      {page === 'notfound' && (
        <>
          <Image
            source={images.notfound}
            style={[styles.image, { width: '80%', marginLeft: 20 }]}
            resizeMode='contain'
          />
          <Text style={styles.heading}>404</Text>
          <Text style={styles.text}>
            The page you’re trying to reach doesn’t exist. Try navigating back
            to safety.
          </Text>
        </>
      )}

      {page === 'notification' && (
        <>
          <Image
            source={images.nonotification}
            style={[styles.image, { width: '80%', marginLeft: 20 }]}
            resizeMode='contain'
          />
          <Text style={styles.heading}>Notifications Empty</Text>
          <Text style={styles.text}>
            No alerts or updates at this time. Stay tuned!
          </Text>
        </>
      )}

      {
        page === "search" &&
        (
          <>
            <Image
              source={images.emptysearch}
              style={[styles.image, { width: '70%' }]}
              resizeMode='contain'
            />
            <Text style={styles.heading}>Search here</Text>
            <Text style={styles.text}>
              No recent search here
            </Text>
          </>
        )
      }
    </View>
  );
};

export default EmptyPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
    backgroundColor: colors.bgcolor,
  },
  image: {
    width: DEVICE_WIDTH / 2,
    height: 286
  },
  heading: {
    fontFamily: fonts.bold,
    fontSize: nf(18),
    color: colors.grey23,
    marginTop: 10,
    textAlign: 'center',
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: nf(14),
    color: colors.grey17,
    textAlign: 'center',
    marginTop: 10,
    marginHorizontal: 15
  },
  retryButton: {
    width: '50%',
    height: 35,
    marginTop: 20
  }
});
