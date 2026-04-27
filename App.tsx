import { Text, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ScreenWrapperScrollable from './components/screen-wrappers/ScreenWrapperScrollable';
import VisitorAccess from './components/VisitorAccess';
import dataList from './components/Car';

type CarItem = {
  name: string;
  price: number;
  category: string;
  onSale: boolean;
};

export default function App() {
  const userName = "Leonardo Hirt";

  return (
    <SafeAreaProvider>
      <ScreenWrapperScrollable gap={15}>
        
        <Text style={styles.title}>Bem Vindo, {userName}</Text>

        {}
        <VisitorAccess />

        {}
        {dataList.map((item: CarItem, index: number) => (
          <View key={index} style={styles.card}>

            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.category}</Text>

            <Text style={{ color: item.onSale ? 'green' : 'gray' }}>
              R$ {item.price}
            </Text>

            {item.onSale && (
              <Text style={styles.sale}>OFERTA</Text>
            )}

          </View>
        ))}

      </ScreenWrapperScrollable>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff'
  },
  card: {
    width: '100%',
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#a7a3a399'
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  sale: {
    color: 'red',
    fontWeight: 'bold'
  }
});