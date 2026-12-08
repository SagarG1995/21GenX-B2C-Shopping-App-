import { View, Text, FlatList, StyleSheet } from 'react-native'
import React, { FC, memo } from 'react'
import { nf } from '../../../shared/constants/scale';
import { fonts } from '../../../shared/constants/fonts';
import { colors } from '../../../shared/constants/colors';
import { SCREEN_HEIGHT } from '../../../shared/constants/dimensions';

interface ActivityTimeline {
    activities?: any[]
}
const ActivityTimeline: FC<ActivityTimeline> = ({
    activities = []
}) => {

    const formatLabel = (label: string) => {
        return label
            .trim()
            .replace(/_/g, ' ')
            .replace(/\b\w/g, c => c.toUpperCase());
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <FlatList
            data={activities}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item, index }) => {
                const isLast = index === activities.length - 1;
                return (
                    <View style={styles.row}>
                        <View style={styles.leftContainer}>
                            <View style={styles.dot} />
                            {!isLast && <View style={styles.line} />}
                        </View>

                        <View style={styles.content}>
                            <Text style={styles.title}>{formatLabel(item.label)}</Text>
                            <Text style={styles.date}>{formatDate(item.date)}</Text>
                        </View>
                    </View>
                );
            }}
            style={{
                marginTop: 30,
                maxHeight: SCREEN_HEIGHT * 0.4
            }}
        />
    )
}

export default memo(ActivityTimeline)


const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        paddingBottom: 24,
    },
    leftContainer: {
        width: 30,
        alignItems: 'center',
    },
    dot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: colors.green4,
        zIndex: 2,
    },
    line: {
        width: 2,
        flex: 1,
        backgroundColor: colors.green4,
        marginTop: 4,
    },
    content: {
        flex: 1,
        paddingLeft: 10,
    },
    title: {
        fontSize: nf(13),
        fontFamily: fonts.medium,
        color: colors.black
    },
    date: {
        fontFamily: fonts.regular,
        marginTop: 4,
        fontSize: nf(10),
        color: colors.grey2,
    },
});