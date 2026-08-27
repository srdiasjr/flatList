import { View, StyleSheet, Text, Image, ScrollView, TouchableOpacity, FlatList, ImageBackground } from 'react-native';

export default function FilmeScreen() {
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Título do Filme</Text>
      </View>
    
      <View style={styles.card}>
        <ImageBackground
  source={require('../../assets/images/android-icon-background.png')}
  style={styles.imagemfundo}>
        </ImageBackground>
        <Text style={styles.descricao}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt sapien non ex tempor porta. Fusce malesuada risus nisi. Maecenas vestibulum metus nisl, in tempus leo mattis ut.</Text>
      </View>
    
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f1f1fff',
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  titulo: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#383838ff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  poster: {
    backgroundColor: '#555555ff',
    height: 300,
    marginBottom: 15,
  },
  descricao: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 20,
  },
  imagemfundo:{
    width: '100%',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
