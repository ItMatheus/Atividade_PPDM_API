import axios from "axios";
import { useEffect, useState } from "react";
import {View, Text, FlatList, StyleSheet, Image, Pressable, ImageBackground} from 'react-native';

import { useNavigation } from "@react-navigation/native";

import imgBack from "../assets/images/1430486-cumulos-nuvens-no-ceu-azul-brilhante-vetor.jpg"

export default function Lista(){
    const navigation = useNavigation()

    const [pagina, setPagina] = useState(0)
    const [digimon, setDigimon] = useState([]);

    async function fetchDigimon() {
      try {
      const response = await axios.get(`https://digi-api.com/api/v1/digimon?page=${pagina}`)
      setDigimon(response.data.content)
      console.log(response.data)
    } catch (error) {
      console.log("Erro ao buscar API")
    }
    }
  
    useEffect(() => {
      fetchDigimon()
    }, [pagina])
  

    return(
    

        <ImageBackground
        source={imgBack}
        style={styles.imgBackground}
        >
          <View style={styles.container}>

          <Text style={styles.text}>Lista de Digimons</Text>
        <View style={styles.botoesPaginas}>
            <Pressable
            style={styles.pageButton}
            onPress={() => {if(pagina > 0){
                setPagina(pagina - 1)
            }
        }}
            ><Text>Página Anterior</Text></Pressable>
            <Pressable
            style={styles.pageButton}
            onPress={() => {if(pagina <= 298){
                setPagina(pagina + 1)
            }
        }}
            ><Text>Proxima Página</Text></Pressable>
        </View>
        <FlatList
        data={digimon}
        keyExtractor={(item)=> String(item.id)}
        renderItem={({item}) => (
            <View style ={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Image source={item.image} style={styles.imagesApi}></Image>
            </View>
        )}
        />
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
    
      text: {
        fontSize: 40,
        fontWeight: 'bold',
        marginBottom: 20,
        color: 'white',
        fontFamily: 'helvetica'
      },
    
      card: {
        backgroundColor: "#1D4ED8",
        borderRadius: 20,
        marginVertical: 10,
        marginHorizontal: 15,
        overflow: "hidden",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,

        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",

        width: "95%",
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: 20
      },
    
      name: {
        fontSize: 30,
        fontWeight: 'bold',
        color: 'white',
        fontFamily: 'helvetica'
      },
    
      price: {
        marginTop: 10,
        fontWeight: 'bold',
        color: 'green'
      },
      imagesApi: {
        width: 150,
        height: 150
      },
      botoesPaginas: {
        width: "100%",
        justifyContent: 'space-between',
        flexDirection: 'row ',
        marginBottom: 50,
        marginTop: 50
      },
      pageButton:{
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
      },
      imgBackground: {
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
      }
})