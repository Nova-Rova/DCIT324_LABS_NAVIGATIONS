import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { linkTo } from 'expo-router/build/global-state/routing'

const index = () => {
    return (
        <View style={styles.container}>
            <Text>index</Text>
            <Link style={styles.link} href='/home'> go home</Link>
            <Link style={styles.link} href='/profile'> profile</Link>
        </View>
    )
}

export default index

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
    },
    link:{
        color:"blue",
        borderBottomWidth:1,
        fontStyle:"italic",
        borderColor:"blue"
    }
})