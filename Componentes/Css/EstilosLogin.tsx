import { StyleSheet, Dimensions } from "react-native";

export const estilosInicio = StyleSheet.create({
    backgroundImage: {
        flex: 1,
        width: '100%',
        height: '100%',
        alignSelf: 'center',
        marginHorizontal: 10,
        
    },
    overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Opcional: oscurece un poco el fondo
},
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        marginHorizontal: 15, // ← Esto mantiene el contenido dentro de los bordes
        backgroundColor: 'rgba(255, 255, 255, 0.8)', // Fondo semi-transparente para mejor legibilidad
    },
    title: {
        fontSize: 18,
        color: '#f32323ff',
        fontWeight: '600',
        marginBottom: 8,
        marginTop: 20,
    },
    textinput: {
        borderColor: '#0984e3',
        borderWidth: 1.5,
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingVertical: 12,
        backgroundColor: '#ffffff',
        color: '#054152ff',
        fontSize: 16,
        shadowColor: '#f105deff',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    picker: {
        borderColor: '#0984e3',
        borderWidth: 1.5,
        borderRadius: 12,
        backgroundColor: '#ff9292ff',
        marginTop: 5,
        shadowColor: '#7effffff',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        color:'#7effffff'
    },
    button: {
        backgroundColor: '#0984e3',
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 30,
        shadowColor: '#0984e3',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    }
});

export default estilosInicio;