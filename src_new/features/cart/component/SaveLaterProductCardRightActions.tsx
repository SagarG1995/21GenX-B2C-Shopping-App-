import { Text, StyleSheet, Image } from 'react-native'
import React, { useState } from 'react'
import Reanimated, {
    Extrapolation,
    interpolate,
    SharedValue,
    useAnimatedStyle,
} from "react-native-reanimated";
import { RectButton } from 'react-native-gesture-handler';
import { icons } from '../../../shared/constants/icons';
import { fonts } from '../../../shared/constants/fonts';
import { ms, nf } from '../../../shared/constants/scale';
import { colors } from '../../../shared/constants/colors';
import { deleteFromSaveLater } from '../cartApi';
import { addBackToCart } from '../../cart/cartApi';
import DeleteConfirmationBottomSheet from '../../../shared/component/DeleteConfirmationBottomSheet';

interface Props {
    data?: Record<string, any>
    progress: SharedValue<number>
    drag: SharedValue<number>
    isBuyNow?: boolean
}

const SaveLaterProductCardRightActions = ({
    data,
    progress,
    isBuyNow = false,
}: Props) => {
    const productId = data?.product_id
    const [showDeleteModal, setShowDeleteModal] = useState(false)

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    translateX: interpolate(
                        progress.value,
                        [0, 0.15, 1],
                        [20, 0, 0],
                        Extrapolation.CLAMP
                    ),
                },
            ],
            opacity: interpolate(
                progress.value,
                [0, 0.3, 1],
                [0, 0.6, 1],
                Extrapolation.CLAMP
            ),
        }
    })

    const deleteProduct = async () => {
        const param = {
            "product_id": productId,
        }
        await deleteFromSaveLater(param, isBuyNow)
    }

    const addToCart = async () => {
        const param = {
            "product_id": productId,
            "order_qty": "1"
        }
        await addBackToCart(param, isBuyNow)
    }

    // console.log(data);


    return (
        <Reanimated.View style={[styles.container, animatedStyle]}>
            <RectButton style={[styles.button, { backgroundColor: colors.grey23 }]} onPress={addToCart}>
                <Image
                    source={icons.bag}
                    resizeMode='contain'
                    style={styles.icon}
                    tintColor={colors.white}
                />
                <Text style={styles.label}>Add To Cart</Text>
            </RectButton>
            <RectButton style={[styles.button, { backgroundColor: colors.red1 }]} onPress={() => setShowDeleteModal(true)}>
                <Image
                    source={icons.delete}
                    resizeMode='contain'
                    style={styles.icon}
                    tintColor={colors.white}
                />
                <Text style={styles.label}>Delete</Text>
            </RectButton>
            {
                showDeleteModal &&
                <DeleteConfirmationBottomSheet
                    type='save-for-later-product-delete'
                    data={data}
                    addToCart={addToCart}
                    onSure={deleteProduct}
                    onCancel={() => setShowDeleteModal(false)}
                />
            }
        </Reanimated.View>
    )
}

export default (SaveLaterProductCardRightActions)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
    },
    button: {
        justifyContent: 'center',
        alignItems: 'center',
        width: ms(60),
        paddingHorizontal: 2
    },
    icon: {
        width: 20,
        height: 20,
        tintColor: colors.white
    },
    label: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.white,
        textAlign: 'center',
        marginTop: 5
    }
})