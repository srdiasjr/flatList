import { View, StyleSheet, FlatList, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
 
const categorias = [
  {
    id: "1",
    titulo: "Em Alta",
    filmes: [
      { id: "1a", titulo: "Oppenheimer", cor: "#4a154b", imagem: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=500" },
      { id: "1b", titulo: "Duna 2", cor: "#8b263e", imagem: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=500" },
      { id: "1c", titulo: "Barbie", cor: "#d63384", imagem: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500" },
      { id: "1d", titulo: "Poor Things", cor: "#533483", imagem: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500" },
      { id: "1e", titulo: "Saltburn", cor: "#1e3d59", imagem: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500" },
    ],
  },
  {
    id: "2",
    titulo: "Ação",
    filmes: [
      { id: "2a", titulo: "John Wick 4", cor: "#b22222", imagem: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500" },
      { id: "2b", titulo: "Missão Impossível", cor: "#162447", imagem: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500" },
      { id: "2c", titulo: "Top Gun", cor: "#1f4068", imagem: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=500" },
      { id: "2d", titulo: "Mad Max", cor: "#d9534f", imagem: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500" },
    ],
  },
  {
    id: "3",
    titulo: "Comédia",
    filmes: [
      { id: "3a", titulo: "Superbad", cor: "#e67e22", imagem: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500" },
      { id: "3b", titulo: "The Grand Budapest", cor: "#008080", imagem: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500" },
      { id: "3c", titulo: "Knives Out", cor: "#6a0572", imagem: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500" },
    ],
  },
  {
    id: "4",
    titulo: "Documentários",
    filmes: [
      { id: "4a", titulo: "Free Solo", cor: "#2e7d32", imagem: "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=500" },
      { id: "4b", titulo: "The Social Dilemma", cor: "#1565c0", imagem: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500" },
      { id: "4c", titulo: "My Octopus Teacher", cor: "#00838f", imagem: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500" },
    ],
  },
  {
    id: "5",
    titulo: "Terror",
    filmes: [
      { id: "5a", titulo: "Hereditary", cor: "#4a0072", imagem: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500" },
      { id: "5b", titulo: "Midsommar", cor: "#e65100", imagem: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=500" },
      { id: "5c", titulo: "Get Out", cor: "#212121", imagem: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500" },
    ],
  },
];
 
export default function App() {
  const router = useRouter();
 
  return (
    <View style={styles.container}>
      <FlatList
        data={categorias}
        keyExtractor={(item) => item.id}
        renderItem={(props) => renderCategoria(props, router)}
        contentContainerStyle={styles.listaCategorias}
      />
    </View>
  );
}
 
function renderCategoria({ item }: any, router: any) {
  return (
    <View style={styles.categoriaContainer}>
      <Text style={styles.tituloCategoria}>{item.titulo}</Text>
      <FlatList
        data={item.filmes}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(filme) => filme.id}
        contentContainerStyle={styles.listaFilmesHorizontal}
        renderItem={({ item: filme }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push({
              pathname: '/filme',
              params: { filmId: filme.id, title: filme.titulo, cor: filme.cor, imagem: filme.imagem }
            })}
          >
            <ImageBackground
              source={{ uri: filme.imagem }}
              style={[styles.cardFilme, { backgroundColor: filme.cor }]}
              imageStyle={styles.imagemCardEstilo}
            >
              <Text style={styles.textoFilme}>{filme.titulo}</Text>
            </ImageBackground>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  listaCategorias: {
    paddingVertical: 15,
  },
  categoriaContainer: {
    marginBottom: 25,
  },
  tituloCategoria: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  listaFilmesHorizontal: {
    paddingHorizontal: 20,
  },
  cardFilme: {
    width: 160,
    height: 220,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    marginRight: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    overflow: 'hidden',
  },
  imagemCardEstilo: {
    opacity: 0.5,
    resizeMode: 'cover',
    borderRadius: 14,
  },
  textoFilme: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});
 
 
 
 