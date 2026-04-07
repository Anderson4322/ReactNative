import { StyleProp, Text, TextInput, StyleSheet, View } from "react-native";

type MeuCampoTextoProps = {
  label: string;
  placeholder: string;
};


const texto = ({ label, placeholder }: MeuCampoTextoProps) => {
  return (
    <View>
      <Text style={style.text}>{label}</Text>
      <TextInput placeholder={placeholder} style={style.input} />
    </View>
  );
};
const style = StyleSheet.create({
  input: {
    height: 40,
    width: 300,
    borderColor: '#fff',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    padding: 10,
  },
  
  text: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 5,
  },

});

export default texto;
