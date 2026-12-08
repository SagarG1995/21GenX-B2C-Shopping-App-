import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'

interface UpperTab {
    onChangeTab?: (tab: 'promotional' | 'transactional') => void
}

const UpperTab: FC<UpperTab> = ({
    onChangeTab
}) => {

    const [activeTab, setActiveTab] = useState<'promotional' | 'transactional'>('promotional')

    const onChange = (tab: 'promotional' | 'transactional') => {
        setActiveTab(tab)
        onChangeTab?.(tab)
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity style={[styles.tab, activeTab === 'promotional' && styles.activeTab]} onPress={() => onChange('promotional')}>
                <Text style={[styles.label, activeTab === 'promotional' && styles.activeLabel]}>Promotional</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tab, activeTab === 'transactional' && styles.activeTab]} onPress={() => onChange('transactional')}>
                <Text style={[styles.label, activeTab === 'transactional' && styles.activeLabel]}>Transactional</Text>
            </TouchableOpacity>
        </View>
    )
}

export default memo(UpperTab)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        gap: 10,
        marginTop: 15
    },
    tab: {
        backgroundColor: colors.grey9,
        height: 30,
        paddingHorizontal: 15,
        borderRadius: 15,
        justifyContent: 'center'
    },
    activeTab: {
        backgroundColor: colors.black
    },
    label: {
        fontFamily: fonts.regular,
        fontSize: nf(11),
        color: colors.grey30
    },
    activeLabel: {
        color: colors.white,
        fontFamily: fonts.semiBold
    }
})