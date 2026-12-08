import { View, Text, StyleSheet, StyleProp, ViewStyle, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo } from 'react'
import StarRating from '../../../shared/component/StarRating'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import CustomInput from '../../../shared/component/CustomInput'

interface ReviewCard {
    label: string
    question?: string
    containerStyle?: StyleProp<ViewStyle>
    showStar?: boolean
    showTextBox?: boolean
    options?: { label: string, value: string, icon: any }[]
    value?: string | number | null
    onChange?: (value: string | number) => void
    error?: string | null
}

const ReviewCard: FC<ReviewCard> = ({
    label, question, containerStyle, showStar = false, showTextBox = false, options, value, onChange, error
}) => {
    return (
        <View style={[styles.container, containerStyle]}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.question}>{question}</Text>
            {showStar ? (
                <StarRating
                    rating={value as number || 0}
                    onRate={onChange}
                    containerStyle={{ alignSelf: 'flex-start' }}
                />
            ) :
                showTextBox ?
                    (
                        <CustomInput
                            multiline
                            numberOfLines={3}
                            maxLength={2000}
                            value={value as string ?? ''}
                            onChangeText={(text) => onChange?.(text)}
                            placeholder='Share your thoughts with us ...'
                            inputStyle={{
                                height: 100,
                                textAlignVertical: 'top',
                            }}
                            containerStyle={{ marginTop: 10 }}
                        />
                    )
                    :
                    (
                        <View style={styles.row}>
                            {options?.map(opt => {
                                const isSelected = value === opt.value
                                return (
                                    <TouchableOpacity
                                        key={opt.value}
                                        style={[styles.button, isSelected && { backgroundColor: colors.blue1, }]}
                                        onPress={() => onChange?.(opt.value)}
                                    >
                                        <Image source={opt.icon} style={[styles.icon, { tintColor: isSelected ? colors.white : colors.black }]} tintColor={isSelected ? colors.white : colors.black} resizeMode='contain' />
                                        <Text style={[styles.buttonLabel, isSelected && { color: colors.white }]}>{opt.label}</Text>
                                    </TouchableOpacity>
                                )
                            })}
                        </View>
                    )}

            {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>
    )
}

export default memo(ReviewCard)

const styles = StyleSheet.create({
    container: {
        padding: 10,
        borderRadius: 8,
        backgroundColor: colors.white,
        boxShadow: [
            {
                offsetX: 1,
                offsetY: 1,
                blurRadius: 6,
                spreadDistance: -2,
                color: colors.grey1,
            },
        ],
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        gap: 10
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: 9,
        color: colors.blue1
    },
    question: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black,
        marginTop: 10
    },
    button: {
        width: '17%',
        minHeight: 65,
        borderRadius: 8,
        backgroundColor: colors.blue7,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 2,
    },
    buttonLabel: {
        fontFamily: fonts.medium,
        fontSize: 10,
        color: colors.black,
        marginTop: 5,
        textAlign: 'center',
    },
    icon: {
        width: 20,
        height: 20
    },
    errorText: {
        fontFamily: fonts.regular,
        fontSize: 11,
        color: colors.red1,
        marginTop: 8
    }
})