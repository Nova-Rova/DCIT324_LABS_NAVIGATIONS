import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const home = () => {
  return (
    <View style={styles.container}>
      <Text>Home</Text>
      <Link style={styles.link} href='/'> go index</Link>
    </View>
  )
}

export default home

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