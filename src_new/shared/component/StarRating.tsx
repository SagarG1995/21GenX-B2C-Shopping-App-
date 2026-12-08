import { View, Text, StyleSheet, TouchableOpacity, StyleProp, ViewStyle } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { colors } from '../constants/colors'

interface StarRating {
    disabled?: boolean
    rating?: number
    onRate?: (r: number) => void
    starSize?: number
    containerStyle?: StyleProp<ViewStyle>
}

const StarRating: FC<StarRating> = ({
    disabled = false,
    rating = 0,
    onRate,
    starSize = 30,
    containerStyle
}) => {

    const [rate, setRate] = useState(rating)

    const rateMe = useCallback((newRate: number) => {
        setRate(newRate)
        onRate?.(newRate)
    }, [onRate])

    return (
        <View style={[styles.container, containerStyle]}>
            {
                Array.from({ length: 5 }, (_, index) => (
                    <TouchableOpacity key={index} onPress={() => rateMe(index + 1)} disabled={disabled}>
                        <Text style={[styles.star, { fontSize: starSize }, (index + 1 <= rate && index + 1 > 0 && index + 1 <= 5) && { color: colors.yellow8 }]}>
                            {
                                (index + 1 <= rate && index + 1 > 0 && index + 1 <= 5) ? '★' : '☆'
                            }
                        </Text>
                    </TouchableOpacity>
                ))
            }
        </View>
    )
}

export default memo(StarRating)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: 20,
        gap: 5
    },
    star: {
        color: colors.grey1
    }
})