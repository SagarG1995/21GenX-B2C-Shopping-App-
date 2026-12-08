import { View, StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import Header from '../component/Header'
import { colors } from '../../../shared/constants/colors'
import UserInfoHeader from '../component/UserInfoHeader'
import ProfileMenu from '../component/ProfileMenu'
import AppFooterMenu from '../../../shared/component/AppFooterMenu'

const Profile = () => {
    return (
        <View style={styles.container}>
            <Header />
            <ScrollView contentContainerStyle={styles.content}>
                <UserInfoHeader />
                <ProfileMenu />
            </ScrollView>
            <AppFooterMenu />
        </View>
    )
}

export default Profile

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor,
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: 15,
        paddingVertical: 15
    },
})