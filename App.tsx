import React from 'react';
import { StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  TextInput,
  Button,
  Alert,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

let number = Math.floor(Math.random() * 100) + 1;
function App() {
  
  const [text, setText] = React.useState('');
  function doGuess(){
    if(parseInt(text) === number){
      Alert.alert('You guessed right!');
      number = Math.floor(Math.random() * 100) + 1;
    } else if (parseInt(text) < number){
      Alert.alert('Too low!');
    } else if (parseInt(text) > number){
      Alert.alert('Too high!');
    } else {
      Alert.alert('Please enter a valid number');
    }
  }

  return (
    <>
      <StatusBar barStyle={'dark-content'} />
      <SafeAreaProvider>
      <TextInput style={styles.input} value={text} onChangeText={setText} />
      <Button title="Guess" onPress={doGuess} />
      </SafeAreaProvider>
    </>
    
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 2,
    borderColor: 'black',
    margin: 30,
    height: 50,
  }
});

export default App;
