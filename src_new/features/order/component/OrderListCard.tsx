import { View, StyleProp, ViewStyle, StyleSheet, Text } from 'react-native'
import React, { FC, memo, } from 'react'
import CustomButton from '../../../shared/component/CustomButton'
import { colors } from '../../../shared/constants/colors'
import { useNavigation } from '@react-navigation/native'
import OrderProductCard from './OrderProductCard'
import OrderStatusHeader from './OrderStatusHeader'
import { fonts } from '../../../shared/constants/fonts'

interface OrderListCardInterface {
    data?: Record<string, any>
    containerStyle?: StyleProp<ViewStyle>,
    isPreBookOrder?: boolean
    showfooterBtn?: boolean,
    onPressReview?: (product: any) => void
}

const OrderListCard: FC<OrderListCardInterface> = ({
    data = null,
    showfooterBtn = true,
    containerStyle,
    isPreBookOrder = false,
    onPressReview
}) => {

    const navigation = useNavigation<any>()

    if (data === null) {
        return null
    }


    return (
        <View style={[styles.container, containerStyle]}>
            <OrderStatusHeader data={data} />
            <View style={styles.body}>
                {
                    data?.order_details &&
                    data?.order_details.slice(0, 3).map((item: any, idx: number) =>
                        <OrderProductCard
                            data={item} key={idx + ""}
                            containerStyle={{ marginTop: idx === 0 ? 0 : 20, }}
                            isDelivered={data?.order_status === 'delivered'}
                            onPressReview={onPressReview}
                        />
                    )
                }
                {
                    data?.orders &&
                    data?.orders.map((item: any, idx: number) =>
                        <OrderProductCard
                            data={item} key={idx + ""}
                            containerStyle={{ marginTop: idx === 0 ? 0 : 20, }}
                            isDelivered={data?.order_status === 'delivered'}
                            onPressReview={onPressReview}
                        />
                    )
                }
            </View>
            {
                (data?.order_details?.length > 3 || data?.orders?.length > 3) &&
                <Text style={styles.moreLabel}>+{data?.order_details?.length - 3} More Products</Text>
            }
            {
                showfooterBtn &&
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 15 }}>
                    <CustomButton
                        label='See Details'
                        containerStyle={{ height: 35, width: '30%', marginLeft: 10 }}
                        onPress={() => {
                            isPreBookOrder ?
                                navigation.navigate("prebookorderdetails", { order_id: data?.user_order_id })
                                :
                                navigation.navigate("orderdetails", { order_id: data?.user_order_id })
                        }}
                    />
                </View>
            }
        </View>
    )
}

export default memo(OrderListCard)


const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        paddingVertical: 10,
        borderRadius: 8,
        paddingBottom: 20,
        paddingHorizontal: 15
    },
    body: {
        marginTop: 15
    },
    moreLabel: {
        fontFamily: fonts.semiBold,
        fontSize: 13,
        color: colors.blue1,
        marginTop: 15
    }
})