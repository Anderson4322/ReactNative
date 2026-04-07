import { StyleSheet,Image, View } from "react-native";

type MeuCabecalhoProps = {
  logo: string;
};
const styles = StyleSheet.create({
  container:{
    alignItems: 'center',
    padding: 10,
      backgroundColor: '#19193d',
  }
})
const MeuCabecalho = ({ logo }: MeuCabecalhoProps) => {
  return (
    <View style={styles.container}>
        <Image source={{ uri: logo }} style={{ width: 100, height: 100 }} />

    </View>

);
};
export default MeuCabecalho
