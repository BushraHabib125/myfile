import * as Device from 'expo-device';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';




export default function HomeScreen() {
  return (
    <SafeAreaView>
      <View style={styles.container}>

      <Text style={styles.heading}>
        What time would you{"\n"}like to meditate?
      </Text>

      <Text style={styles.description}>
        Any time you can choose but We recommend{"\n"}
        first thing in the morning.
      </Text>

      <View style={styles.time}>
        <Text>10       29</Text>
        <Text style={styles.selected}>11       30       AM</Text>
        <Text>12       31       PM</Text>
      </View>

      <Text style={styles.heading}>
        Which day would you{"\n"}like to meditate?
      </Text>

      <Text style={styles.description}>
        Everyday is best, but we recommend picking{"\n"}
        at least five.
      </Text>

      <View style={styles.days}>
        <Text style={styles.circle}>SU</Text>
        <Text style={styles.circle}>M</Text>
        <Text style={styles.circle}>T</Text>
        <Text style={styles.circle}>W</Text>
        <Text style={styles.lightCircle}>TH</Text>
        <Text style={styles.lightCircle}>F</Text>
        <Text style={styles.circle}>S</Text>
      </View>

      <View style={styles.button}>
        <Text style={styles.buttonText}>SAVE</Text>
      </View>

      <Text style={styles.noThanks}>NO THANKS</Text>

    </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 15,
    paddingTop: 60,
  },

  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },

  description: {
    fontSize: 11,
    color: 'gray',
    marginTop: 10,
  },

  time: {
    backgroundColor: '#F5F5F9',
    height: 145,
    marginVertical: 20,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },

  selected: {
    fontSize: 17,
    fontWeight: 'bold',
  },

  days: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },

  circle: {
    backgroundColor: '#34343F',
    color: 'white',
    padding: 9,
    borderRadius: 20,
    fontSize: 10,
  },

  lightCircle: {
    borderWidth: 1,
    borderColor: 'gray',
    color: 'gray',
    padding: 9,
    borderRadius: 20,
    fontSize: 10,
  },

  button: {
    backgroundColor: '#8585F5',
    padding: 15,
    borderRadius: 30,
    marginTop: 40,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 11,
  },

  noThanks: {
    textAlign: 'center',
    marginTop: 18,
    fontSize: 10,
  
  
  },
});
