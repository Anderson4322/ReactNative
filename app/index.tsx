import { Text, View } from "react-native"
import MeuCampoTexto from "../components/MeuCampoTexto/MeuCampoTexto"
import MeuBotao from "../components/MeuBotao/MeuBotao"
import MeuCabecalho from "../components/MeuCabecalho/MeuCabecalho"
const App = () => {
    return (
        <View>
            <MeuCabecalho logo="https://reactnative.dev/img/tiny_logo.png"/>
            <View style={{paddingBottom: 300, backgroundColor: 'gray', height: '100%', alignItems: 'center', justifyContent: 'center'}}>

            <MeuCampoTexto label="Email" placeholder="Digite seu email"/>
            <MeuCampoTexto label="Senha" placeholder="Digite sua senha"/>
            <MeuBotao title="Entrar"/>
            </View>
        </View>
  )
};



export default App;