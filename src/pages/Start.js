import { StyleSheet, Text, View, Pressable, ImageBackground } from "react-native";          
import { useNavigation } from "@react-navigation/native";

import imgFundo from "../assets/images/c4592622ea4b85269a6313c752ce1e5b.jpg"

export default function Start(){
    const navigation = useNavigation()


    return(
        
            <ImageBackground source={imgFundo} style={styles.imageFundo}>
                <View style={styles.container}>
                <Pressable
                style={styles.botao}
                onPress={() => navigation.navigate("Lista")}
                ><Text style={styles.textBotao}>Ir para Lista</Text></Pressable>
                </View>  
            </ImageBackground>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        marginTop: 40,
        alignItems: 'center'
      },
      imageFundo: {
        width: "100%", 
        height: "100%", 
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        bottom: 0,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    botao: {
        position: 'absolute',
        top: 100,   
        backgroundColor: "rgba(255, 255, 255, 0.25)", 
        paddingVertical: 14,
        paddingHorizontal: 30,
        borderRadius: 20,
      
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.5)",
      
        backdropFilter: "blur(10px)", 
      
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
      
        elevation: 5,
        width: 300
    
    },
    textBotao: {
        fontFamily: 'helvetica',
        color: "#ffffff",
        fontSize: 25,
        fontWeight: "bold",
        letterSpacing: 1,
        textAlign: 'center',
        textAlignVertical: 'center'
    }
})