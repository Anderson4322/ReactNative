import { Button } from "react-native";

type MeuBotaoProps = {
    title: string;
}

const MeuBotao = ({ title }: MeuBotaoProps) => {
    return <Button title={title} onPress={() => alert("Botão pressionado!")} />;
}
export default MeuBotao;