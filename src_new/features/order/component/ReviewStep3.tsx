import { View, Text, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import BottomSheetTextBox from '../../../shared/component/BottomSheetTextBox'
import MediaUploader from './MediaUploader'
import CustomButton from '../../../shared/component/CustomButton'
import { showToast } from '../../../../src/utils/toast'

interface ReviewStep3 {
    product?: any
    submit?: (exp: string) => void
    maybeLater?: () => void
}

const ReviewStep3: FC<ReviewStep3> = ({
    product,
    submit,
    maybeLater
}) => {

    const [experience, setExperience] = useState(product?.review?.review ?? '')

    const onSubmit = useCallback(() => {
        if (!experience) {
            showToast('error', "Please write your experience")
            return
        }
        submit?.(experience)
    }, [experience, submit])

    return (
        <View style={styles.container}>
            <Text style={styles.question}>Would you like to share your experience?</Text>
            <Text style={styles.headline}>Your review helps others discover great products.</Text>

            <BottomSheetTextBox
                value={experience}
                onChangeText={setExperience}
                placeholder='Share your detailed experience with this product ...'
                numberOfLines={5}
                inputContainer={styles.input}
                containerStyle={{ marginTop: 15 }}
                multiline
            />

            <Text style={[styles.headline, { marginTop: 30 }]}>Add  Photos & Videos</Text>
            <Text style={styles.headline2}>Capture and add your product experiences!</Text>


            <MediaUploader media={product?.review?.media} />


            <CustomButton
                label='Submit review'
                onPress={onSubmit}
                containerStyle={styles.button}
            />
            <CustomButton
                label='Maybe later'
                onPress={maybeLater}
                labelStyle={{ color: colors.black }}
                containerStyle={[styles.button, styles.wButton]}
            />

        </View>
    )
}

export default memo(ReviewStep3)

const styles = StyleSheet.create({
    container: {
        marginTop: 25
    },
    question: {
        fontFamily: fonts.medium,
        fontSize: nf(14),
        color: colors.black,
        textAlign: 'center'
    },
    headline: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        textAlign: 'center',
        marginTop: 10,
        width: '70%',
        alignSelf: 'center'
    },
    headline2: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.black,
        textAlign: 'center',
        marginTop: 5,
    },
    input: {
        height: 100,
        paddingVertical: 10,
    },
    button: {
        marginTop: 20,
        height: 40,
        width: '90%',
        alignSelf: 'center'
    },
    wButton: {
        backgroundColor: colors.white,
        borderColor: colors.grey1,
        borderWidth: 1,
        marginTop: 10
    }
})