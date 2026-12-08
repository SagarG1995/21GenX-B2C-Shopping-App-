import { Text, StyleSheet, Image, View, ActivityIndicator } from 'react-native'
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
import { addToSaveForLater, deleteCartProduct } from '../cartApi';
import { showToast } from '../../../shared/utils/toastConfig';
// import { useAppDispatch } from '../../../redux/store';
import { addToWishlist, deleteFromWishlist } from '../../wishlist/wishlistApi';
import { useIsWishlistItem } from '../../wishlist/hooks/useIsWishlistItem';
import DeleteConfirmationBottomSheet from '../../../shared/component/DeleteConfirmationBottomSheet';
import { onShareProduct } from '../../../shared/share/productShare';
import { logAnalyticsAddToWishlist, logAnalyticsRemoveFromCart, logAnalyticsRemoveFromWishlist } from '../../../shared/analytics/events';

interface Props {
    data?: Record<string, any>
    progress: SharedValue<number>
    drag: SharedValue<number>
    isBuyNow?: boolean
}

const ProductCardRightActions = ({
    data,
    progress,
    isBuyNow = false,
    // drag,
}: Props) => {

    const cartId = data?.cart_id
    const productId = data?.product_id
    const isWishListItem = useIsWishlistItem(productId)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [shareLoading, setShareLoading] = useState(false)

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: interpolate(progress.value, [0, 0.15, 1], [0, 1, 1]),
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
    }));

    const deleteProduct = async () => {
        setShowDeleteModal(false)
        const param = {
            cartIds: [cartId]
        }
        const res = await deleteCartProduct(param, productId, isBuyNow)
        if (res?.success) {
            logAnalyticsRemoveFromCart(data)
            showToast('success', 'Product Deleted.')
        } else {
            showToast('error', res?.message)
        }
    }

    const wishlistProduct = async () => {
        if (isWishListItem) {
            deleteFromWishlist(productId)
            logAnalyticsRemoveFromWishlist(data)
        } else {
            addToWishlist(productId)
            logAnalyticsAddToWishlist(data)
        }
    }

    const share = async () => {
        setShareLoading(true)
        await onShareProduct(data)
        setShareLoading(false)
    }

    const saveForLater = async () => {
        const param = {
            "product_id": productId,
        }
        setShowDeleteModal(false)
        const res = await addToSaveForLater(param, isBuyNow)
        if (res?.success) {
            showToast('success', res?.message)
        } else {
            showToast('error', res?.message)
        }
    }

    return (
        <Reanimated.View style={[styles.container, animatedStyle]}>
            <View style={styles.leftSideGap} />
            <RectButton style={[styles.button, { backgroundColor: colors.grey25 }]} onPress={share}>
                {
                    shareLoading ?
                        <ActivityIndicator animating color={colors.black} />
                        :
                        <>
                            <Image
                                source={icons.share}
                                resizeMode='contain'
                                style={styles.icon}
                                tintColor={colors.white}
                            />
                            <Text style={styles.label}>Share</Text>
                        </>
                }

            </RectButton>
            <RectButton style={[styles.button, { backgroundColor: colors.grey26 }]} onPress={wishlistProduct}>
                <Image
                    source={isWishListItem ? icons.heartfill : icons.heart2}
                    resizeMode='contain'
                    style={styles.icon}
                    tintColor={colors.white}
                />
                <Text style={styles.label}>Wishlist</Text>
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
                    type='product-delete'
                    data={data}
                    saveForLater={saveForLater}
                    onCancel={() => setShowDeleteModal(false)}
                    onSure={deleteProduct}
                />
            }
        </Reanimated.View>
    )
}

export default (ProductCardRightActions)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
    },
    leftSideGap: {
        width: 10
    },
    button: {
        justifyContent: 'center',
        alignItems: 'center',
        width: ms(60)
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