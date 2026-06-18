import {StyleSheet} from 'react-native'
import { NavigationContainer } from "@react-navigation/native" 
import { createNativeStackNavigator} from "@react-navigation/native-stack" 

import Start from "./src/pages/Start"
import Lista from "./src/pages/Lista"

const Stack = createNativeStackNavigator()  

export default function App() {

  

  return (
    <NavigationContainer>
        <Stack.Navigator initialRouteName="Start">
          
          <Stack.Screen name="Start" component={Start}/>
          <Stack.Screen name="Lista" component={Lista}/>
          
          </Stack.Navigator>
      </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40
  },
})