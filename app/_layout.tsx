import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>☕ Alone Café</Text>
      </View>

      {/* Featured Section */}
      <View style={styles.section}>
        <Text style={styles.title}>Featured Promo</Text>

        <View style={styles.card}>
          <Text style={styles.item}>👫 Couple Coffee</Text>
          <Text style={styles.price}>₱299</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.item}>👯 BFF Coffee</Text>
          <Text style={styles.price}>₱199</Text>
        </View>
      </View>

      {/* Menu Categories */}
      <View style={styles.section}>
        <Text style={styles.title}>Menu</Text>

        <View style={styles.row}>
          <View style={styles.menuBox}>
            <Text>🍰 Cake</Text>
            <Text style={styles.price}>₱300 / slice</Text>
          </View>

          <View style={styles.menuBox}>
            <Text>🧁 Cupcake</Text>
            <Text style={styles.price}>₱99 each</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.menuBox}>
            <Text>☕ Hot Coffee</Text>
            <Text style={styles.price}>₱50</Text>
          </View>

          <View style={styles.menuBox}>
            <Text>🧊 Cold Coffee</Text>
            <Text style={styles.price}>₱50</Text>
          </View>
        </View>
      </View>

      {/* Contact Info */}
      <View style={styles.section}>
        <Text style={styles.title}>Contact</Text>
        <Text>📱 0912-345-6789</Text>
        <Text>📍 Surigao City</Text>
      </View>

      {/* Action Button */}
      <View style={styles.button}>
        <Text style={styles.buttonText}>Order Now</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EFEFEF',
  },

  header: {
    padding: 20,
    backgroundColor: '#6D4C41',
    alignItems: 'center',
  },

  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  section: {
    padding: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#D7CCC8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  item: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  price: {
    color: '#4E342E',
    marginTop: 5,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  menuBox: {
    backgroundColor: '#BCAAA4',
    width: '48%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },

  button: {
    backgroundColor: '#4E342E',
    margin: 20,
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});