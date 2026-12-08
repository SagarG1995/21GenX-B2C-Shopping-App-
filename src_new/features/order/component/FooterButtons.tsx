import { View, StyleSheet } from 'react-native'
import React, { memo, useState } from 'react'
import { useAppSelector } from '../../../redux/store'
import CustomButton from '../../../shared/component/CustomButton'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import CancelOrderBottomSheet from './CancelOrderBottomSheet'
import ReturnOrderBottomSheet from './ReturnOrderBottomSheet'
import { reOrder } from '../orderApi'
import { showToast } from '../../../shared/utils/toastConfig'
import { useNavigation } from '@react-navigation/native'
import TrackOrderBottomSheet from './TrackOrderBottomSheet'

const FooterButtons = () => {
    const navigation = useNavigation<any>()
    const { orderDetails } = useAppSelector(s => s?.order)

    const [loading, setLoading] = useState(false)
    const [openCancelModal, setOpenCancelModal] = useState(false)
    const [openReturnModal, setOpenReturnModal] = useState(false)
    const [openTrackModal, setOpenTrackModal] = useState(false)

    const toggleReturnModal = () => {
        setOpenReturnModal(!openReturnModal)
    }

    const toggleCancelModal = () => {
        setOpenCancelModal(!openCancelModal)
    }

    const toggleTrackModal = () => {
        setOpenTrackModal(!openTrackModal)
    }

    const onReorder = async () => {
        let list: Array<any> = []
        orderDetails?.orders.map((item: any, _index: number) => {
            list.push({
                product_id: item?.product_id,
                order_qty: 1
            })
        })

        setLoading(true)
        const res = await reOrder(JSON.stringify(list))
        setLoading(false)
        if (res?.success) {
            showToast('success', res?.message)
            navigation.navigate('checkout')
        } else {
            showToast('error', res?.message)
        }
    }

    return (
        <View style={styles.container}>
            <View style={[styles.row, { gap: 8, justifyContent: 'flex-end' }]}>
                {
                    orderDetails?.isCancel === true &&
                    <CustomButton
                        label='Cancel Order'
                        labelStyle={[styles.buttonLabel, { color: colors.black }]}
                        containerStyle={[styles.button, styles.wButton]}
                        onPress={toggleCancelModal}
                    />
                }
                {
                    orderDetails?.isReturn === true &&
                    <CustomButton
                        label='Return Order'
                        labelStyle={[styles.buttonLabel, { color: colors.black }]}
                        containerStyle={[styles.button, styles.wButton]}
                        onPress={toggleReturnModal}
                    />
                }
                <CustomButton
                    label='Re-Order'
                    loading={loading}
                    labelStyle={[styles.buttonLabel, { color: colors.black }]}
                    containerStyle={[styles.button, styles.wButton]}
                    onPress={onReorder}
                />
                <CustomButton
                    label='Track Order'
                    labelStyle={[styles.buttonLabel]}
                    containerStyle={[styles.button]}
                    onPress={toggleTrackModal}
                />

            </View>
            {
                openCancelModal &&
                <CancelOrderBottomSheet onClose={toggleCancelModal} />
            }
            {
                openReturnModal &&
                <ReturnOrderBottomSheet onClose={toggleReturnModal} />
            }
            {
                openTrackModal &&
                <TrackOrderBottomSheet onClose={toggleTrackModal} />
            }
        </View>
    )
}

export default memo(FooterButtons)

const styles = StyleSheet.create({
    container: {
        paddingVertical: 15
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    button: {
        height: ms(35),
        paddingHorizontal: 10,
        borderRadius: 8
    },
    buttonLabel: {
        fontSize: nf(12)
    },
    wButton: {
        backgroundColor: colors.white,
        borderColor: colors.grey1,
        borderWidth: 1
    }
})