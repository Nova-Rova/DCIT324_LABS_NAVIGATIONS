import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const profile = () => {
    return (
        <View style={styles.container}>
        <Text>profile</Text>
        <Link style={styles.link} href='/home'> go home</Link>
        </View>
    )
}

export default profile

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