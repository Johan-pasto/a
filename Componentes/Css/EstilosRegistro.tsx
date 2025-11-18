import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get('window');

// Colores base para mantener consistencia
const COLORS = {
  primary: '#0984e3',
  secondary: '#24fff4ff',
  accent: '#f105de',
  background: '#ffffff',
  text: {
    primary: '#204155ff',
    secondary: '#00eeffff',
    light: '#f70000ff'
  },
  overlay: {
    dark: 'rgba(199, 157, 157, 0.13)',
    light: 'rgba(255, 0, 0, 0.85)'
  }
};

// Espaciado consistente
const SPACING = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 30
};

// Bordes y sombras
const BORDER_RADIUS = 12;
const SHADOW = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  }
};

export const EstilosRegistro = StyleSheet.create({
  // Layout principal
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay.dark,
  },
  container: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
    marginHorizontal: SPACING.sm,
    backgroundColor: COLORS.overlay.light,
    borderRadius: BORDER_RADIUS,
    marginVertical: SPACING.lg,
  },
  BordeF : {
  margin:15,
  backgroundColor: 'rgba(255, 255, 255, 0.5)',
  
  borderColor:'#92e9ffff',
  borderRadius: 20,
  borderWidth: 4
    },

  // Títulos y texto
  title: {
    fontSize: width * 0.045, // Responsivo
    color: COLORS.secondary,
    fontWeight: '600',
    marginBottom: SPACING.xs,
    marginTop: SPACING.lg,
    textAlign: 'center',
  },
  Tusuario:{
    backgroundColor: '#8f9df788',
    borderRadius: 60,
    margin: 20,
    fontSize:0.4
  },
  // Inputs
  inputContainer: {
    marginBottom: SPACING.md,
  },
  textinput: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.background,
    color: COLORS.text.primary,
    fontSize: width * 0.04,
    ...SHADOW.light,
  },
  
  // Picker
  pickerContainer: {
    marginBottom: SPACING.md,
  },
  picker: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
    borderRadius: BORDER_RADIUS,
    backgroundColor: COLORS.background,
    ...SHADOW.light,
    
  },
  pickerItem: {
    fontSize: width * 0.04,
    color: COLORS.text.primary,
  },

  // Botones
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS,
    alignItems: 'center',
    marginTop: SPACING.xxl,
    ...SHADOW.medium,
  },
  buttonText: {
    color: COLORS.text.light,
    fontSize: width * 0.042,
    fontWeight: '600',
  },

  // Estados interactivos
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  inputFocused: {
    borderColor: COLORS.accent,
    shadowColor: COLORS.accent,
    shadowOpacity: 0.2,
  },

  // Utilidades para diseño responsive
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  fullWidth: {
    width: '100%',
  },
});



export default EstilosRegistro;