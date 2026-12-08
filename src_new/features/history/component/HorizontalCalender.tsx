import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { FC, memo, useEffect, useState } from 'react'
import moment from 'moment'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { ms } from '../../../shared/constants/scale'

interface HorizontalCalenderInterface {
    containerStyle?: any,
    onSelectDate?: (date: any) => void
}

const HorizontalCalender: FC<HorizontalCalenderInterface> = ({
    containerStyle,
    onSelectDate
}) => {

    const [last7dates, setLast7Dates] = useState<any>([])
    const [active, setActive] = useState<any>()

    useEffect(() => {
        Last7Days()
    }, [])



    const Last7Days = () => {
        var result = [];
        for (var i = 6; i >= 0; i--) {
            var d = new Date();
            d.setDate(d.getDate() - i);
            result.push({
                day: moment(d).format("ddd"),
                month: moment(d).format("MMM"),
                date: moment(d).format("DD"),
                year: moment(d).format("YYYY")
            })
        }
        setLast7Dates(result)
    }

    const onPressDate = (index: number) => {
        if (active === index) {
            setActive(null)
            onSelectDate?.(null)
        } else {
            setActive(index)
            onSelectDate?.(last7dates[index])
        }
    }

    return (
        <View style={[styles.container, containerStyle]}>
            {
                last7dates.map((item: any, index: number) =>
                    <TouchableOpacity onPress={() => onPressDate(index)} style={[styles.dateContainer, active === index && styles.activeDate]} key={item?.day + "HC"}>
                        <Text style={[styles.label, active === index && styles.activeLabel]}>{item.day}</Text>
                        <Text style={[styles.label, active === index && styles.activeLabel]}>{item.date}</Text>
                    </TouchableOpacity>
                )
            }
        </View>
    )
}

export default memo(HorizontalCalender)


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: ms(15),
        marginTop: ms(15),
    },
    dateContainer: {
        height: 50,
        width: (SCREEN_WIDTH - 60) / 7,
        justifyContent: 'center',
        alignItems: 'center'
    },
    label: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black
    },
    activeDate: {
        backgroundColor: colors.black,
        borderRadius: 4
    },
    activeLabel: {
        color: colors.white,
        fontFamily: fonts.semiBold
    }
})