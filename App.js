
import { useState } from 'react';
import { StyleSheet, Text, View,TextInput, Button, Image,KeyboardAvoidingView, Platform } from 'react-native';

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState("");

  const validateForm = ()=>{
     let errors = {};

    if (!username) errors.username = "Username is required";
    if (!password) errors.password = "Password is required";

    setErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log("Submitted", username, password);
      setUsername("");
      setPassword("");
      setErrors({});
    }
  };
  return (
    <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={Platform.OS==='ios'?100:0} style={styles.container}>
      <View style={styles.form}>
        <Image source={require('./assets/adaptive-icon.png')} style={styles.Image}/>
        <Text style={styles.label}>Username</Text>
          <TextInput  style={styles.input}placeholder='enter your name' value={username} onChange={setUsername}/>
          {errors.username ? (
          <Text style={styles.errorText}>{errors.username}</Text>
        ) : null}
          <Text style={styles.label}>Password</Text>
          <TextInput  style={styles.input}placeholder='enter password' secureTextEntry value={password} onChange={setPassword}/>
          {errors.password ? (
          <Text style={styles.errorText}>{errors.password}</Text>
        ) : null}
          <Button title='Login' onPress={handleSubmit}></Button>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    paddingHorizontal:20
  },
  form:{
    backgroundColor:'white',
    padding:20,
    borderRadius:20,
    shadowColor:'black',
    shadowOffset:{
      width:0,
      height:2
    },
    shadowOpacity:0.25,
    shadowRadius:1,
    elevation:5
  },
  label:
  {
    fontSize:16,
    fontWeight:'bold',
    marginBottom:5
  },
  input:
  {
    height:40,
    borderColor:'#ddd',
    borderWidth:1,
    marginBottom:15, 
    padding:10,
    borderRadius:5
  },
  Image:{
    height:200,
    width:200,
    alignSelf:'center',
    marginBottom:20
  },
  errorText: {
    color: "red",
    marginBottom: 10,
  }
});
