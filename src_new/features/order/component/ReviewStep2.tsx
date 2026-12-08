import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import CustomButton from '../../../shared/component/CustomButton'
import { StepPayload } from '../variables'

interface ReviewStep2 {
    selectedTags?: Array<any>
    tags?: Array<any>
    onNext?: ({ type, value }: StepPayload) => void
    onSkip?: () => void
}

const ReviewStep2: FC<ReviewStep2> = ({
    selectedTags = [],
    tags = [],
    onNext,
    // onSkip
}) => {


    const [reason, setReason] = useState<Array<string>>(selectedTags ?? [])
    const [showError, setShowError] = useState(false)


    const next = useCallback(() => {
        if (reason?.length > 0) {
            onNext?.({
                type: 'tags',
                value: reason
            })
            setShowError(false)
        } else {
            setShowError(true)
        }
    }, [onNext, reason])

    const onSelect = useCallback((item: string) => {
        setShowError(false)
        if (reason.includes(item)) {
            const curr = reason?.filter((itm: any) => itm !== item)
            setReason(curr)
        } else {
            setReason(prev => [...prev, item])
        }
    }, [reason])

    // const skip = useCallback(() => {
    //     setShowError(false)
    //     onSkip?.()
    // }, [onSkip])

    return (
        <View style={styles.container}>
            <Text style={styles.question}>What did you like the most ?</Text>
            <View style={styles.gridContainer}>
                {tags?.map((item) => {
                    const isActive = reason.includes(item?.value);
                    return (
                        <TouchableOpacity
                            key={item?.label}
                            style={[styles.tagContainer, isActive && styles.activeTagContainer]}
                            onPress={() => onSelect(item?.value)}
                            activeOpacity={0.7}
                        >
                            <Text style={[styles.tag, isActive && styles.activeTag]}>{item?.label}</Text>
                        </TouchableOpacity>
                    )
                })}
            </View>
            {
                (showError) &&
                <Text style={styles.error}>Please choose an option to continue.</Text>
            }

            <CustomButton
                label='Continue'
                onPress={next}
                containerStyle={styles.button}
            />
            {/* <CustomButton
                label='Skip'
                onPress={skip}
                containerStyle={[styles.button, styles.wButton]}
                labelStyle={{ color: colors.black }}
            /> */}

        </View>
    )
}

export default memo(ReviewStep2)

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
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 15,
        marginTop: 25,
    },
    tagContainer: {
        width: '47%',
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderColor: colors.grey1,
        borderWidth: 1,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 44,
    },
    activeTagContainer: {
        borderColor: colors.blue1,
        backgroundColor: colors.blue1 + '15'
    },
    tag: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.black,
        textAlign: 'center'
    },
    activeTag: {
        color: colors.blue1
    },
    error: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.red1,
        textAlign: 'center',
        marginTop: 10
    },
    button: {
        marginTop: 30,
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