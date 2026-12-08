import { View, Text, BackHandler, StyleSheet, Image, Linking } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useMemo, useRef } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { fonts } from '../../../shared/constants/fonts'
import CustomButton from '../../../shared/component/CustomButton'
import { formatPrice } from '../../../shared/utils/formatPrice'
import { useNavigation } from '@react-navigation/native'

interface OrderCancellationBottomSheet {
    orderData?: Record<string, any> | null
    onClose?: () => void
}

const OrderCancellationBottomSheet: FC<OrderCancellationBottomSheet> = ({
    orderData = null,
    onClose
}) => {

    // console.log(orderData);


    const navigation = useNavigation<any>()
    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);
    const isOrderPlaced = orderData?.order_verified === true && orderData?.payment_received === true
    const isOrderWaiting = orderData?.payment_received === true && orderData?.order_verified === false && orderData?.timeout

    const closeSheet = useCallback(() => {
        sheetRef.current?.dismiss();
        onClose?.()
        return true;
    }, [onClose]);

    useEffect(() => {
        sheetRef.current?.present();
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            closeSheet
        );
        return () => {
            backHandler.remove();
        };
    }, [closeSheet]);

    const orderIcon = useMemo(() => {
        if (orderData?.order_created === false || orderData?.payment_received === false || orderData?.order_verified === false) return icons.circlecross
        if (isOrderWaiting) return icons.circlewaiting
        if (isOrderPlaced) return icons.circletick
    }, [orderData, isOrderPlaced, isOrderWaiting])

    const onViewOrder = () => {
        Linking.openURL('projectgenx21://orderdetails/' + orderData?.order_details?.user_order_id)
    }

    const onContinueShopping = () => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'home' }],
        });
    }

    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            onPress={closeSheet}
        />
    );

    return (
        <BottomSheetModal
            ref={sheetRef}
            enableDynamicSizing
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            topInset={insets.top}
            style={styles.sheet}
            enableOverDrag={false}
        >
            <BottomSheetView style={styles.content}>
                <Image
                    source={orderIcon}
                    style={styles.icon}
                    resizeMode='contain' />
                <Text style={styles.heading}>{orderData?.heading}</Text>
                <Text style={styles.subHeading}>{orderData?.subHeading}</Text>
                {
                    orderData?.message &&
                    <Text style={styles.message}>{orderData?.message}</Text>
                }

                <View style={styles.orderBlock}>
                    {
                        ((isOrderPlaced)) ?
                            <>
                                <View style={styles.rowBetween}>
                                    <Text style={styles.label}>ORDER ID</Text>
                                    <Text style={[styles.value, { fontSize: nf(12) }]}>{orderData?.order_details?.user_order_id}</Text>
                                </View>
                                <View style={[styles.rowBetween, styles.mt_10]}>
                                    <Text style={styles.label}>PAYMENT ID</Text>
                                    <Text style={[styles.value, { fontSize: nf(12) }]}>{orderData?.payment_id}</Text>
                                </View>
                                <View style={[styles.rowBetween, styles.mt_10]}>
                                    <Text style={styles.label}>AMOUNT PAID</Text>
                                    <Text style={styles.value}>₹{formatPrice(orderData?.orderPrice)}</Text>
                                </View>
                            </>
                            :
                            <>
                                {
                                    isOrderWaiting &&
                                    <>
                                        {
                                            orderData?.payment_id &&
                                            <View style={[styles.rowBetween, styles.mt_10]}>
                                                <Text style={styles.label}>PAYMENT ID</Text>
                                                <Text style={[styles.value, { fontSize: nf(12) }]}>{orderData?.payment_id}</Text>
                                            </View>
                                        }
                                        {
                                            orderData?.order_details?.user_order_id &&
                                            <View style={styles.rowBetween}>
                                                <Text style={styles.label}>ORDER ID</Text>
                                                <Text style={[styles.value, { fontSize: nf(12) }]}>{orderData?.order_details?.user_order_id}</Text>
                                            </View>
                                        }
                                    </>
                                }
                                <View style={[styles.rowBetween]}>
                                    <Text style={styles.label}>ORDER PRICE</Text>
                                    <Text style={styles.value}>₹{formatPrice(orderData?.orderPrice)}</Text>
                                </View>
                            </>
                    }

                </View>

                {
                    isOrderPlaced ?
                        <>
                            <CustomButton
                                label='View Order'
                                labelStyle={[styles.buttonLabel, styles.wButtonLabel]}
                                containerStyle={[styles.button, styles.wButton]}
                                onPress={onViewOrder}
                            />
                            <CustomButton
                                label='Continue To Shopping'
                                labelStyle={[styles.buttonLabel]}
                                containerStyle={[styles.button, { marginTop: 10 }]}
                                onPress={onContinueShopping}
                            />
                        </>
                        :
                        <CustomButton
                            label={isOrderWaiting ? 'Close' : 'Try Again'}
                            labelStyle={[styles.buttonLabel]}
                            containerStyle={styles.button}
                            onPress={closeSheet}
                        />
                }
            </BottomSheetView>
        </BottomSheetModal>
    )
}

export default memo(OrderCancellationBottomSheet)



const styles = StyleSheet.create({
    sheet: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(60),
    },
    content: {
        backgroundColor: colors.white,
        paddingTop: 10,
        paddingBottom: 10,
        paddingHorizontal: 15
    },
    icon: {
        width: ms(60),
        height: ms(60),
        alignSelf: 'center'
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(16),
        color: colors.black,
        textAlign: 'center',
        marginTop: 10
    },
    subHeading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.grey4,
        textAlign: 'center',
        marginTop: 5
    },
    message: {
        fontFamily: fonts.medium,
        fontSize: nf(11),
        color: colors.red1,
        textAlign: 'center',
        marginTop: 5
    },
    button: {
        marginTop: 20
    },
    wButton: {
        borderColor: colors.grey1,
        borderWidth: 1,
        backgroundColor: colors.bgcolor
    },
    buttonLabel: {
        fontFamily: fonts.semiBold
    },
    wButtonLabel: {
        color: colors.black
    },
    orderBlock: {
        backgroundColor: colors.grey6,
        borderRadius: 10,
        padding: 10,
        marginTop: 20
    },
    rowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: nf(10),
        color: colors.grey7,
    },
    value: {
        fontFamily: fonts.bold,
        fontSize: nf(16),
        color: colors.black,
    },
    mt_10: {
        marginTop: 10
    }
})