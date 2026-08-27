import { View, StyleSheet, Text, ScrollView, ImageBackground, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
 
export default function FilmeScreen() {
  const params = useLocalSearchParams<{ title?: string; cor?: string; imagem?: string }>();
  const router = useRouter();
 
  const tituloFilme = params.title || 'Título do Filme';
  const corCard = params.cor || '#383838';
  const imagemFilme = params.imagem;
 
  const sourceImagem = imagemFilme ? { uri: imagemFilme } : require('../../assets/images/react-logo.png');
 
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>{tituloFilme}</Text>
      </View>
 
      <View style={[styles.card, { backgroundColor: corCard }]}>
        <ImageBackground
          source={sourceImagem}
          style={styles.imagemfundo}
          imageStyle={styles.imagemEstilo}
        >
        </ImageBackground>
 
        <Text style={styles.subtitulo}>Sinopse</Text>
        <Text style={styles.descricao}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt sapien non ex tempor porta. Fusce malesuada risus nisi. Maecenas vestibulum metus nisl, in tempus leo mattis ut.
        </Text>
 
        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => router.back()}
          activeOpacity={0.1}
        >
          <Text style={styles.textoBotao}>Voltar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 20,
  },
  header: {
    marginBottom: 15,
    marginTop: 10,
  },
  titulo: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  card: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  imagemfundo: {
    width: '100%',
    height: 500,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    overflow: 'hidden',
  },
  imagemEstilo: {
    borderRadius: 12,
    resizeMode: 'cover',
  },
  subtitulo: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  descricao: {
    color: '#e0e0e0',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
  botaoVoltar: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
 
 