import { View, StyleSheet } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import CustomButton from '../../../shared/component/CustomButton'

interface SegmentButtonsInterface {
    buttons?: any,
    containerStyle?: any,
    onPress?: (label: string) => void
}

const SegmentButtons: FC<SegmentButtonsInterface> = ({
    buttons = [],
    containerStyle,
    onPress
}) => {
    const [active, setActive] = useState(0)

    if (buttons?.length === 0) {
        return null
    }
    return (
        <View style={[styles.container, containerStyle]}>
            {
                buttons.map((item: any, index: number) =>
                    <CustomButton
                        label={item}
                        labelStyle={[styles.buttonlabel, active === index && styles.activeLabel]}
                        containerStyle={[styles.button, active === index && styles.activeButton]}
                        key={item + "_SEGBTN"}
                        onPress={() => { setActive(index); onPress?.(item) }}
                    />
                )
            }
        </View>
    )
}

export default memo(SegmentButtons)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        borderColor: colors.transparentBlack2,
        borderWidth: 1,
        borderRadius: 10,
        marginHorizontal: ms(15),
        marginTop: 15
    },
    button: {
        flex: 1,
        height: 33,
        backgroundColor: colors.bgcolor
    },
    activeButton: {
        backgroundColor: colors.black,
    },
    buttonlabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.grey26
    },
    activeLabel: {
        color: colors.white
    }
})