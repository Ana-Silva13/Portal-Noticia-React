import React from 'react';
import {  StyleSheet, Text,  View,  Image,  ScrollView} from 'react-native';

export default function App() {
  return (
    <View style = {styles.body}>
      {/* Cabeçario */}
      <View style={styles.header}>
        <View style={styles.logoArea}>
          <Image 
            source={require('../assets/imagens/logo-noticia.png')} 
            style={styles.logoSite} 
          />
          <View>
            <Text style={styles.headerTitle}>News Portal</Text>
            <Text style={styles.headerSubtitle}>Fonte da sua Notícia diária</Text>
          </View>
        </View>
        
       
        <View style={styles.nav}>
          <Text style={[styles.navItem, styles.activeNav]}>Início</Text>
          <Text style={styles.navItem}>Notícia</Text>
          <Text style={styles.navItem}>Contato</Text>
        </View>
      </View>

      <ScrollView style={styles.container}>
        
        {/* Destaque Principal  */}

        <View style={styles.section}>
          <Text style={styles.sectionHeading}>Destaque Principal</Text>
          <View style={styles.mainArticle}>
            <Image 
              source={require('../assets/imagens/operacao-rj.webp')}  
              style={styles.mainImage} 
            />
            <Text style={styles.mainArticleTitle}>
              Polícia faz operação contra o Comando Vermelho na Zona Oeste do Rio
            </Text>
            <Text style={styles.summaryText}>
              Investigações revelaram a existência de um sistema estruturado de domínio territorial...
            </Text>
            <p><Text style={styles.readMore}>Leia Mais</Text></p>
          </View>
        </View>

        {/* Notícia Segundarias  */}

        <View style={styles.section}>
          <Text style={styles.sectionHeading}>Outras Notícias</Text>

          {/* Card Notícia 1 */}

          <View style={styles.secondaryCard}>
            <Image source={require('../assets/imagens/ibge.jpg')} style={styles.thumbnail} />
            <View style={styles.secondaryContent}>
              <Text style={styles.secondaryTitle}>Concurso do IBGE com mais de 9 mil vagas</Text>
              <Text style={styles.readMore}>Leia Mais</Text>
            </View>
          </View>

          {/* Card Notícia 2 */}

          <View style={styles.secondaryCard}>
            <Image source={require('../assets/imagens/imigracao.webp')} style={styles.thumbnail} />
            <View style={styles.secondaryContent}>
              <Text style={styles.secondaryTitle}>EUA suspendem todos os pedidos de imigração</Text>
              <Text style={styles.readMore}>Leia Mais</Text>
            </View>
          </View>
        </View>

        {/* Categorias*/}

        <View style={styles.asideSection}>
          <Text style={styles.sectionHeading}>Categorias</Text>
          <View style={styles.categoriesContainer}>
            {['Política', 'Economia', 'Esportes', 'Tecnologia'].map((cat) => (
              <Text key={cat} style={styles.categoryBadge}>{cat}</Text>
            ))}
          </View>
        </View>

        {/* Rodapé */}

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 News Portal.Todos os Direitos Reservados</Text>
          <View style={styles.footerLinks}>
            <Text style={styles.footerLink}>Termo de Uso</Text>
            <Text style={styles.footerLink}>Privacidade</Text>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}
  {/* CSS/Estilos */}

const styles = StyleSheet.create({
  body: { flex: 1, backgroundColor: '#fff' },
  safeArea: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#df1818ff',
    padding: 15,
  },
  logoArea: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  logoSite: { width: 40, height: 40, marginRight: 10, borderRadius: 5 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  headerSubtitle: { color: '#f1faee', fontSize: 12 },
  nav: { flexDirection: 'row', marginTop: 10 },
  navItem: { color: '#fff', marginRight: 20, fontSize: 14 },
  activeNav: { fontWeight: 'bold', borderBottomWidth: 2, borderBottomColor: '#e63946' },
  
  container: { flex: 1, padding: 15 },
  section: { marginBottom: 25 },
  sectionHeading: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#dd2c2cff', borderLeftWidth: 4, borderLeftColor: '#e63946', paddingLeft: 10 },
  
  mainArticle: { backgroundColor: '#ffffff71', borderRadius: 8, overflow: 'hidden' },
  mainImage: { width: '100%', height: 200 },
  mainArticleTitle: { fontSize: 18, fontWeight: 'bold', marginVertical: 10, color: '#333' },
  summaryText: { fontSize: 14, color: '#666', lineHeight: 20 },
  readMore: { color: '#e63946', fontWeight: 'bold', marginTop: 5 },

  secondaryCard: { flexDirection: 'row', marginBottom: 15, backgroundColor: '#c5c5c575', borderRadius: 8, overflow: 'hidden' },
  thumbnail: { width: 100, height: 100 },
  secondaryContent: { flex: 1, padding: 10, justifyContent: 'center' },
  secondaryTitle: { fontSize: 14, fontWeight: 'bold', color: '#333' },

  asideSection: { padding: 15, backgroundColor: '#f1faee6d', borderRadius: 8, marginBottom: 20 },
  categoriesContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  categoryBadge: { backgroundColor: '#b91212ff', color: '#fff', padding: 8, borderRadius: 5, marginRight: 8, marginBottom: 8, fontSize: 12 },

  footer: { padding: 20, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#eee' },
  footerText: { fontSize: 12, color: '#999' },
  footerLinks: { flexDirection: 'row', marginTop: 10 },
  footerLink: { fontSize: 12, color: '#d70808ff', marginHorizontal: 10 }
});