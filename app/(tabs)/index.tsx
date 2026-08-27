import { View, StyleSheet, FlatList, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const categorias = [
  {
    id: "1",
    titulo: "Em Alta",
    filmes: [
      { id: "1a", titulo: "Oppenheimer", cor: "#1a1a2e" },
      { id: "1b", titulo: "Duna 2", cor: "#16213e" },
      { id: "1c", titulo: "Barbie", cor: "#0f3460" },
      { id: "1d", titulo: "Poor Things", cor: "#533483" },
      { id: "1e", titulo: "Saltburn", cor: "#2b2d42" },
    ],
  },
  {
    id: "2",
    titulo: "Ação",
    filmes: [
      { id: "2a", titulo: "John Wick 4", cor: "#1b1b2f" },
      { id: "2b", titulo: "Missão Impossível", cor: "#162447" },
      { id: "2c", titulo: "Top Gun", cor: "#1f4068" },
      { id: "2d", titulo: "Mad Max", cor: "#1b262c" },
    ],
  },
  {
    id: "3",
    titulo: "Comédia",
    filmes: [
      { id: "3a", titulo: "Superbad", cor: "#2d132c" },
      { id: "3b", titulo: "The Grand Budapest", cor: "#1c3334" },
      { id: "3c", titulo: "Knives Out", cor: "#2c003e" },
    ],
  },
  {
    id: "4",
    titulo: "Documentários",
    filmes: [
      { id: "4a", titulo: "Free Solo", cor: "#0d0d0d" },
      { id: "4b", titulo: "The Social Dilemma", cor: "#001011" },
      { id: "4c", titulo: "My Octopus Teacher", cor: "#002b36" },
    ],
  },
  {
    id: "5",
    titulo: "Terror",
    filmes: [
      { id: "5a", titulo: "Hereditary", cor: "#200122" },
      { id: "5b", titulo: "Midsommar", cor: "#190a05" },
      { id: "5c", titulo: "Get Out", cor: "#0a0a0a" },
    ],
  },
];




export default function App() {
  const router = useRouter();
  
  return (
    <View style={{ flex: 1, backgroundColor: '#1f1f1fff' }}>
      <FlatList
        data={categorias}
        keyExtractor={(item) => item.id}
        renderItem={(props) => renderCategoria(props, router)}
      />
    </View>
  );
}

function renderCategoria({ item }: any, router: any) {
  return (
    <View style={styles.categorias}>
      <Text style={styles.textos}>{item.titulo}</Text>
      <FlatList
        data={item.filmes}
        horizontal
        keyExtractor={(filme) => filme.id}
        renderItem={({ item: filme }) => (
          <TouchableOpacity 
            onPress={() => router.push({
              pathname: '/filme',
              params: { filmId: filme.id, title: filme.titulo, cor: filme.cor }
            })}
          >
            <View style={[styles.cardFilme, { backgroundColor: filme.cor }]}>
              <Text style={styles.textoFilme}>{filme.titulo}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  categorias: {
    backgroundColor: '#383838ff',
    borderRadius: 20,
    height: 250,
    paddingTop: 5,
    paddingHorizontal: 20,
    justifyContent: 'flex-start',
    marginTop: 30,
    marginBottom: 70,

  },
  textos: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  cardFilme: {
    width: 150,
    height: 160,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    
  },

});
