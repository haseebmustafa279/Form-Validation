import { StyleSheet, View ,Text, Button} from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();
function Starter({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to the App!</Text>
      <View style={styles.button}>
        <Button
          title="Go to Login Screen"
          onPress={() => navigation.navigate("Login")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',      
    alignItems: 'center',         
    backgroundColor: '#fff', 
    marginTop: 20,
  },
  text: {
    fontSize: 24,
    color: 'blue',
    fontWeight: 'bold',
  },
  button: {

    alignContent: 'center',
    position: 'absolute',
    top:'50%',
    transform: [{ translateY: -20 }],
    width: '50%',
  },
});

export default Starter;

