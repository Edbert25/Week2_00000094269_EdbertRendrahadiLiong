import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require("../../assets/images/profile.jpg")}
          style={styles.image}
        />

        <Text style={styles.text}>Edbert Rendrahadi Liong</Text>
        <Text style={styles.text}>00000094269</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/pierre.jpg")}
          style={styles.image}
        />

        <Text style={styles.text}>Pierre Rambe</Text>
        <Text style={styles.text}>pierre.rambe@student.umn.ac.id</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/matthew.jpg")}
          style={styles.image}
        />

        <Text style={styles.text}>Matthew Yuslih</Text>
        <Text style={styles.text}>matthew.yuslih@student.umn.ac.id</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/dhaniel.jpg")}
          style={styles.image}
        />

        <Text style={styles.text}>Dhaniel Chang</Text>
        <Text style={styles.text}>dhaniel.chang@student.umn.ac.id</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/winson.jpg")}
          style={styles.image}
        />

        <Text style={styles.text}>Winson Sovian</Text>
        <Text style={styles.text}>winson.sovian@student.umn.ac.id</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    padding: 30,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 20,
    borderRadius: 10,
    elevation: 3,
    alignItems:"center"
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    marginBottom: 5,
    textAlign:"center"
  },
  image: {
    width: 120,
    height: 120,
    
    marginBottom: 10,
  },
});
