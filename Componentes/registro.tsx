import React, { useEffect, useState } from "react";
import { Text,View,ImageBackground } from "react-native";
import { TextInput } from "react-native";
import EstilosRegistro from "./Css/EstilosRegistro";
import { Picker } from "@react-native-picker/picker";


export default function Registro(){
        
        const [miembro,setMiembro]=useState('')
        return(
                <ImageBackground
                source={{uri:'https://i.redd.it/1qvqlpaiimye1.jpeg'}}
                resizeMode="stretch"
                style={EstilosRegistro.backgroundImage}
                >
                <View style={EstilosRegistro.overlay}>
                <View style={EstilosRegistro.BordeF}>
                        <Text style={EstilosRegistro.title}>Nombre</Text>
                        <TextInput style={EstilosRegistro.textinput}></TextInput>
                        <Text style={EstilosRegistro.title}>Apellido</Text>
                        <TextInput style={EstilosRegistro.textinput}></TextInput>
                        <Text style={EstilosRegistro.title}>TEL</Text>
                        <TextInput style={EstilosRegistro.textinput}></TextInput>
                        <Text style={EstilosRegistro.title}>Documento</Text>
                        <TextInput style={EstilosRegistro.textinput}></TextInput>
                        <Text style={EstilosRegistro.title}>Tipo de usuario</Text>
                        <View style={EstilosRegistro.Tusuario}>
                        <Picker style={EstilosRegistro.title} selectedValue={miembro}
                        onValueChange={setMiembro}
                        
                        >
                                <Picker.Item label="Usuario" value="Usuario"/>
                                <Picker.Item label="Miembro" value="Miembro"/>
                        </Picker>
                        </View>
                </View>
                </View>
                </ImageBackground>
        )
}