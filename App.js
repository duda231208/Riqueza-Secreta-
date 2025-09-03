import { useState } from 'react';
import react { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheer, ScrollView, TextInput, Alert } from 'react-native';

export default function App() {
  const [pagina, setPagina] = useState('home');
  return(
    <SafeAreaView style={Styles.container}>
      <Header pagina={pagina} setPagina={setPagina} />
      <ScrollView contentContainerStyle={styles.content}>
        {pagina === 'home' && <Home />}
        {pagina === 'sobre' && <Sobre />}
        {pagina === 'servicos' && <Servicos />}
        {pagina === 'contato' && <Contato />}
      </ScrollView>
      </Footer>
      </SafeAreaView>
  );
}
function Header({pagina, setPagina}){
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Riqueza secreta </Text>
       <View style={style.nav}>
        {['home', 'sobre', 'servicos', 'contato'].map((p) => (
          <TouchableOpacity
          key={p}
          style={[styles.navBtutton, pagina === p && styles.navButtonActive]}
          onePress={() => setPagina (p)}
        >
          <Text style={styles.navBtuttonText}>{p.charAt(0).toUpperCase() + p.slice(1)}</Text>

        </TouchableOpacity>
        ))}
       </View>
    </View>
  );
}
function Home() {
  return(
    <View style={styles.section}>
       <Text style={style.title}> Bem-vindo a nossa Empresa </Text>
       <Text> Tranformamos sentimentos em paças únicas</Text>
        </View>
  );
}
function Sobre () {
  return (
    <View style={styles.section}>
      <Text style={styles.title}> Sobre nós </Text>
      <Text > fundada em 2020, somos uma empresa que transforma sentimentos em peças únicas</Text>
    </View>
  );
}
function Servicos() {
  return(
    <View style={styles.section}>
      <Text style={styles.title}>nossos servicos</Text>
      <Text>- Atender a um publico que busca significado e elegancia </Text>
      <Text>- Desing exclusivo e personalizado </Text>
      <Text>- Embalagens sofisticadas </Text>
    </View>
  )
}
function Contato() {
   const [nome, setNome] = REact.useState('');
   const [email, setEmail] = Reaact.useState('');
   const [mensagem, setMensagem] = React.useState('');

   function enviar() {
     if (!nome || !email || !mensagem){
      Alert.alert('erro', 'por favor preencha todos os campos');
      return;
     }
     Alert.alert('mensagem enviada', `obrigado, ${nome}! Retornaremos em breve`);
     setNome('');
     setEmail('');
     setMensagem('');
   }
   
   return (
    <View style={styles.section}>
      <Text style={styles.title}>Contato</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Mensagem"
        value={mensagem}
        onChangeText={setMensagem}
        multiline
      />
      <TouchableOpacity style={styles.button} onPress={enviar}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>
    </View>
  );
}
function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={{color: 'white'}}>Riqueza secreta</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7fa' },
  header: { backgroundColor: '#004080', padding: 40, alignItems: 'center', alignContent: 'center' },
  headerTitle: { color: 'white', fontSize: 24, fontWeight: 'bold', marginBottom: 13 },
  nav: { flexDirection: 'row', justifyContent: 'space-around' },
  navButton: { padding: 8, paddingHorizontal: 12, borderRadius: 4 },
  navButtonActive: { backgroundColor: '#0066cc' },
  navButtonText: { color: '#fff' },
  section: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8 },
  button: { backgroundColor: '#333', padding: 8 },
  buttonText: { color: '#fff' },
 })
 


