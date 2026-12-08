import { View, StyleSheet, Text } from 'react-native'
import React, { FC, memo, useState } from 'react'
import CustomDropdown from '../../../shared/component/CustomDropdown'
import BottomSheetTextBox from '../../../shared/component/BottomSheetTextBox'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'

interface ReasonSelectionStep {
    reasonList?: any[]
    onSelectReason?: (reason: string) => void
    onChangeDescription?: (text: string) => void
}

const ReasonSelectionStep: FC<ReasonSelectionStep> = ({
    reasonList = [],
    onChangeDescription,
    onSelectReason
}) => {

    const [reason, setReason] = useState('')
    const [desc, setDesc] = useState('')

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Choose Reason To Return</Text>
            <CustomDropdown
                label='Please select a reason for your cancel'
                search={false}
                maxHeight={200}
                data={reasonList}
                onSelect={(e) => {
                    setReason(e?.value)
                    onSelectReason?.(e?.value)
                }}
                selectedValue={reason}
                containerStyle={{
                    marginTop: 10
                }}
            />
            <BottomSheetTextBox
                label='Description'
                placeholder='Enter a Description'
                value={desc}
                onChangeText={(e) => { onChangeDescription?.(e); setDesc(e) }}
                onBlur={() => onChangeDescription?.(desc)}
                multiline
                numberOfLines={4}
                inputContainer={styles.input}
                textAlignVertical='top'
                placeholderTextColor={colors.grey2}
                containerStyle={{
                    marginTop: 15
                }}
            />
        </View>
    )
}

export default memo(ReasonSelectionStep)

const styles = StyleSheet.create({
    container: {
        marginTop: 25
    },
    input: {
        height: ms(100),
        paddingTop: 8
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.grey2,
    },
})