import 'react-native-gesture-handler';
import React from "react";
import Inicio from "./login";
import Tablero from "./Tareas"
import Registro from "./registro";

import AsyncStorage from "@react-native-async-storage/async-storage";
import {createStackNavigator} from "@react-navigation/stack"
import {NavigationContainer} from "@react-navigation/native"


export type RootStackParamList={
    Inicio:undefined
    Tablero:undefined
    Registro:undefined
}
const Stack=createStackNavigator<RootStackParamList>()

export default function App(){
    return(
        <NavigationContainer>
            <Stack.Navigator
            initialRouteName="Inicio"
            >

            <Stack.Screen
            name="Tablero"
            component={Tablero}
                />               
            <Stack.Screen
            name="Inicio"
            component={Inicio}
            />
            <Stack.Screen
            name="Registro"
            component={Registro}
            />

            </Stack.Navigator>
        </NavigationContainer>
    )
}