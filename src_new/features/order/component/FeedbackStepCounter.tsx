import { View, Text, StyleSheet } from 'react-native'
import React, { FC, memo } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'

interface FeedbackStepCounter {
    step?: number
}

const FeedbackStepCounter: FC<FeedbackStepCounter> = ({
    step = 1
}) => {

    const step1Active = step >= 1
    const step2Active = step >= 2
    const step3Active = step === 3

    return (
        <View style={styles.container}>
            <View style={styles.outerCircle}>
                <View style={[styles.innerCircle, step1Active && styles.activeInnerCircle]}>
                    <Text style={[styles.step, step1Active && styles.activeStep]}>1</Text>
                </View>
            </View>
            <View style={styles.separator} />

            <View style={styles.outerCircle}>
                <View style={[styles.innerCircle, step2Active && styles.activeInnerCircle]}>
                    <Text style={[styles.step, step2Active && styles.activeStep]}>2</Text>
                </View>
            </View>
            <View style={styles.separator} />

            <View style={styles.outerCircle}>
                <View style={[styles.innerCircle, step3Active && styles.activeInnerCircle]}>
                    <Text style={[styles.step, step3Active && styles.activeStep]}>3</Text>
                </View>
            </View>
        </View>
    )
}

export default memo(FeedbackStepCounter)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'center'
    },
    outerCircle: {
        width: 40,
        height: 40,
        borderRadius: 30,
        borderColor: colors.grey2,
        borderWidth: 1,
        borderStyle: 'dotted',
        justifyContent: 'center',
        alignItems: 'center'
    },
    innerCircle: {
        width: 25,
        height: 25,
        borderRadius: 15,
        backgroundColor: colors.grey1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    step: {
        fontFamily: fonts.bold,
        fontSize: 13,
        color: colors.white
    },
    activeInnerCircle: {
        backgroundColor: colors.black
    },
    activeStep: {
        color: colors.white
    },
    separator: {
        borderWidth: 0.5,
        borderColor: colors.grey5,
        borderStyle: 'dotted',
        width: '10%'
    }
})