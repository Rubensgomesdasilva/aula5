import React, { useState } from "react";
import { Text, View,  TextInput, TouchableOpacity, Alert } from "react-native-web";
import { globalStyles } from '../styles/globalStyles';


export default function Formulario(){
    const [nome, setNome ] = useState('');

    const [nomeError, setNomeError] = useState('');

    const validadeForm = ()=> {
        let isValid = true;

        if(!nome.trim()){
            setNomeError("Nome é obrigatório!");
            isValid = false;
        } else{
            setNomeError("")
        } return isValid;
    };
    const handleSubmit = () =>{
        if(validadeForm()){
            const dados = { nome};
            console.log("Dados do formulario válidos", dados);
            Alert.alert("Sucesso!!","Formulario Criado com sucesso");
            alert("Sucesso!!")
            setNome("");

        }else{
            Alert.alert("Erro!","Formulario Erro");
            alert("Falha!!")
        }

     };
    return(
        <View style={globalStyles.container}>
            <View style={globalStyles.scrollContent}>
                <Text style={globalStyles.title}>Formulario</Text>

                <View style={globalStyles.inputContainer}>
                    <TextInput 
                    style={[globalStyles.input, nomeError && globalStyles.inputError]}
                    placeholder="Nome Completo"
                    value={nome}
                    onChangeText={setNome}
                    ></TextInput>
                    { nomeError ? <Text style={globalStyles.errorText}>{nomeError} :</Text> : null }
                    <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>

                        <Text style={globalStyles.buttonText}>Enviar</Text>

                    </TouchableOpacity>


                </View>
            </View>
        </View>
    );
}