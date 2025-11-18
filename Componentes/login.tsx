import React, { useEffect, useState } from "react";
import { Text,View,ImageBackground } from "react-native";
import { TextInput } from "react-native";
import estilosInicio from "./Css/EstilosLogin.tsx";
import { Picker } from "@react-native-picker/picker";


export default function Inicio(){
        
        const [miembro,setMiembro]=useState('')
        return(
                <ImageBackground
                source={{uri:'https://i.pinimg.com/736x/8c/8b/a7/8c8ba7bf66b37a43c3d364e6587fc95f.jpg'}}
                resizeMode="stretch"
                style={estilosInicio.backgroundImage}
                >
                <View style={estilosInicio.overlay}>
                <View>
                        <Text style={estilosInicio.title}>usuario</Text>
                        <TextInput style={estilosInicio.textinput}></TextInput>
                        <Text style={estilosInicio.title}>Contraseña</Text>
                        <TextInput style={estilosInicio.textinput}></TextInput>
                        <Text style={estilosInicio.title}>Membresia</Text>
                        <Picker style={estilosInicio.title} selectedValue={miembro}
                        onValueChange={setMiembro}
                        
                        >
                                <Picker.Item label="Usuario" value="Usuario"/>
                                <Picker.Item label="Miembro" value="Miembro"/>
                        </Picker>
                </View>
                </View>
                </ImageBackground>
        )
}