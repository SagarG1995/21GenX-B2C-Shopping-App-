import { View, Text, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import StarRating from '../../../shared/component/StarRating'
import CustomButton from '../../../shared/component/CustomButton'
import { StepPayload } from '../variables'
import CacheImage from '../../../shared/component/CacheImage'
// import StarRatingDisplay from 'react-native-star-rating-widget';

interface ReviewStep1 {
    product?: any
    onNext?: ({ type, value }: StepPayload) => void
}

const ReviewStep1: FC<ReviewStep1> = ({
    product,
    onNext
}) => {

    const [rating, setRating] = useState(product?.review?.rating || 0);
    const [showError, setShowError] = useState(false);

    const next = useCallback(() => {
        if (rating > 0) {
            onNext?.({
                type: 'rating',
                value: rating
            })
        }
        else {
            setShowError(true)
        }
    }, [onNext, rating])

    return (
        <View style={styles.container}>
            <Text style={styles.bName}>{product?.brand_name}</Text>
            <Text style={styles.pName}>{product?.item_name}</Text>
            <CacheImage
                uri={product?.main_img}
                style={styles.pImage}
                resizeMode='contain'
            />
            <Text style={styles.question}>How satisfied are you with your purchase?</Text>
            <StarRating onRate={setRating} rating={product?.review?.rating || 0} />
            {
                (showError && rating === 0) &&
                <Text style={styles.error}>Please rate your experience before proceeding.</Text>
            }
            <CustomButton
                label='Next'
                onPress={next}
                containerStyle={styles.button}
            />
        </View>
    )
}

export default memo(ReviewStep1)

const styles = StyleSheet.create({
    container: {
        marginTop: 15
    },
    bName: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black,
        textAlign: 'center'
    },
    pName: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        textAlign: 'center',
        marginTop: 3
    },
    pImage: {
        width: 100,
        height: 100,
        marginTop: 15,
        borderRadius: 10,
        alignSelf: 'center'
    },
    question: {
        fontFamily: fonts.medium,
        fontSize: nf(14),
        color: colors.black,
        textAlign: 'center',
        marginTop: 20
    },
    button: {
        marginTop: 20,
        height: 35,
        width: '50%',
        alignSelf: 'center'
    },
    error: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.red1,
        textAlign: 'center',
        marginTop: 10
    }
})