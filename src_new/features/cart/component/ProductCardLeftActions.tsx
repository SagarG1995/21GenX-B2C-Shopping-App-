import { Text, StyleSheet, Image, View } from 'react-native'
import React from 'react'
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
import { addToSaveForLater } from '../cartApi';
import { showToast } from '../../../shared/utils/toastConfig';

interface Props {
    progress: SharedValue<number>
    drag: SharedValue<number>
    productId: string
    isBuyNow?: boolean
}

const ProductCardLeftActions = ({
    progress,
    // drag,
    productId,
    isBuyNow = false
}: Props) => {

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    translateX: interpolate(
                        progress.value,
                        [0, 0.3, 1],
                        [60, 60 * 0.4, 0],
                        Extrapolation.CLAMP
                    ),
                },
            ],
            opacity: interpolate(
                progress.value,
                [0, 0.2, 1],
                [0, 0.7, 1],
                Extrapolation.CLAMP
            ),
        }
    })

    const saveForLater = async () => {
        const param = {
            "product_id": productId,
        }
        await addToSaveForLater(param, isBuyNow)
    }

    return (
        <Reanimated.View style={[styles.container, animatedStyle]}>

            <RectButton style={[styles.button, { backgroundColor: colors.grey9 }]} onPress={saveForLater}>
                <Image
                    source={icons.archive}
                    resizeMode='contain'
                    style={styles.icon}
                />
                <Text style={styles.label}>Save For Later</Text>
            </RectButton>
            <View style={styles.rightSideGap} />
        </Reanimated.View>
    )
}

export default (ProductCardLeftActions)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
    },
    rightSideGap: {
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
    },
    label: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.black,
        textAlign: 'center',
        marginTop: 5
    }
})