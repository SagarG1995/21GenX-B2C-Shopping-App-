import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Header from '../component/Header'
import { colors } from '../../../shared/constants/colors'
import { getTransactionalNotifications, getPromotionalNotifications } from '../notificationApi'
import { useAppSelector } from '../../../redux/store'
import EmptyPage from '../../../shared/component/EmptyPage'
import NotificationCard from '../component/NotificationCard'
import NotificationSkeleton from '../../../shared/skeleton/NotificationSkeleton'
import UpperTab from '../component/UpperTab'

const Notification = () => {

    const [activeTab, setActiveTab] = useState<'promotional' | 'transactional'>('promotional')
    const { notifications } = useAppSelector(s => s?.notification)
    const [loading, setLoading] = useState(false)

    const getTransactionalNotif = useCallback(async () => {
        setLoading(true)
        await getTransactionalNotifications()
        setLoading(false)
    }, [])

    const getPromotionallNotif = useCallback(async () => {
        setLoading(true)
        await getPromotionalNotifications()
        setLoading(false)
    }, [])


    // useFocusEffect(
    //     React.useCallback(() => {
    // getPromotionallNotif()
    //     }, [getPromotionallNotif])
    // )

    useEffect(() => {
        if (activeTab === 'promotional') {
            getPromotionallNotif()
        } else {
            getTransactionalNotif()
        }
    }, [activeTab, getPromotionallNotif, getTransactionalNotif])

    const renderItem = useCallback(({ item }: any) => <NotificationCard type={activeTab} data={item} />, [activeTab])
    const separator = useCallback(() => <View style={styles.separator} />, [])
    const empty = useCallback(() => <EmptyPage page="notification" />, [])

    return (
        <View style={styles.container}>
            <Header />
            <UpperTab onChangeTab={setActiveTab} />
            {
                loading ?
                    <NotificationSkeleton />
                    :
                    <FlatList
                        data={notifications}
                        keyExtractor={(item: any, index) => item?._id ?? index}
                        renderItem={renderItem}
                        ItemSeparatorComponent={separator}
                        contentContainerStyle={styles.listContainer}
                        ListEmptyComponent={empty}
                    />
            }
        </View>
    )
}

export default Notification

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    listContainer: {
        flexGrow: 1,
        paddingTop: 15,
        paddingBottom: 30,
        paddingHorizontal: 15,
    },
    separator: {
        marginTop: 15
    }
})