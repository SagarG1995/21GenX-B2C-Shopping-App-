import { View, Text, BackHandler, StyleSheet, Image, Linking, Modal } from 'react-native'
import React, { FC, memo, useCallback, useEffect } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { fonts } from '../../../shared/constants/fonts'
import CustomButton from '../../../shared/component/CustomButton'
import { formatPrice } from '../../../shared/utils/formatPrice'
import { useNavigation } from '@react-navigation/native'

interface OrderPlacedBottomSheet {
    orderData?: Record<string, any> | null
    onClose?: () => void
}

const OrderPlacedBottomSheet: FC<OrderPlacedBottomSheet> = ({
    orderData = null,
    onClose
}) => {

    const navigation = useNavigation<any>()
    const insets = useSafeAreaInsets()

    const closeSheet = useCallback(() => {
        onClose?.()
        return true;
    }, [onClose]);

    useEffect(() => {
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            closeSheet
        );
        return () => {
            backHandler.remove();
        };
    }, [closeSheet]);

    const onViewOrder = () => {
        closeSheet()
        Linking.openURL('projectgenx21://orderdetails/' + orderData?.order_details?.user_order_id)
    }

    const onContinueShopping = () => {
        closeSheet()
        navigation.reset({
            index: 0,
            routes: [{ name: 'home' }],
        });
    }

    return (
        <Modal
            visible
            transparent={false}
            animationType="slide"
            statusBarTranslucent
            onRequestClose={closeSheet}
        >
            <View
                style={[
                    styles.content,
                    {
                        paddingTop: insets.top + 10,
                        paddingBottom: insets.bottom + 10,
                    },
                ]}
            >
                <Image
                    source={icons.tick}
                    style={styles.icon}
                    resizeMode='contain'
                />
                <Text style={styles.heading}>{orderData?.heading}</Text>
                <Text style={styles.subHeading}>{orderData?.subHeading}</Text>
                {
                    orderData?.message &&
                    <Text style={styles.message}>{orderData?.message}</Text>
                }

                <Text style={styles.heading2}>Payment Details:</Text>
                <View style={styles.orderBlock}>
                    <View style={styles.rowBetween}>
                        <Text style={styles.label}>ORDER ID</Text>
                        <Text style={[styles.value, { fontSize: nf(12) }]}>{orderData?.order_details?.user_order_id}</Text>
                    </View>
                    <View style={[styles.rowBetween, styles.mt_10]}>
                        <Text style={styles.label}>
                            {
                                orderData?.payment_method === 'COD' ? 'PAYMENT METHOD' : 'PAYMENT ID'
                            }
                        </Text>
                        <Text style={[styles.value, { fontSize: nf(12) }]}>{orderData?.payment_id}</Text>
                    </View>
                    <View style={[styles.rowBetween, styles.mt_10]}>
                        <Text style={styles.label}>{orderData?.payment_method === 'COD' ? 'AMOUNT PAYABLE' : 'AMOUNT PAID'}</Text>
                        <Text style={styles.value}>₹{formatPrice(orderData?.orderPrice)}</Text>
                    </View>
                </View>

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
            </View>
        </Modal>
    )
}

export default memo(OrderPlacedBottomSheet)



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
        flex: 1,
        backgroundColor: colors.white,
        paddingTop: 10,
        paddingBottom: 10,
        paddingHorizontal: 15,
        justifyContent: 'center',
    },
    icon: {
        width: ms(100),
        height: ms(100),
        alignSelf: 'center',
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(18),
        color: colors.black,
        textAlign: 'center',
        marginTop: 30
    },
    heading2: {
        fontFamily: fonts.bold,
        fontSize: nf(14),
        color: colors.black,
        marginTop: 30
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: nf(14),
        color: colors.black,
        textAlign: 'center',
        marginTop: 10,
        lineHeight: 20
    },
    message: {
        fontFamily: fonts.medium,
        fontSize: nf(11),
        color: colors.red1,
        textAlign: 'center',
        marginTop: 5
    },
    button: {
        borderColor: colors.grey1,
        borderWidth: 1
    },
    wButton: {
        borderColor: colors.grey1,
        borderWidth: 1,
        backgroundColor: colors.bgcolor,
        marginTop: 40
    },
    buttonLabel: {
        fontSize: nf(13),
        fontFamily: fonts.semiBold
    },
    wButtonLabel: {
        color: colors.black
    },
    orderBlock: {
        backgroundColor: colors.grey6,
        borderRadius: 10,
        padding: 10,
        marginTop: 10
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