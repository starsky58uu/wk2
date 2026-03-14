import React, { useState } from 'react'; 
import { StyleSheet, Text, View, ScrollView, FlatList, Image, Modal, TouchableOpacity } from 'react-native'; 
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { router } from 'expo-router'; 

export default function Home() {
  // 控制抽屜開關的狀態
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const router = useRouter(); 
  const popularBooks = [
    { id: '1', title: 'Fashionopolis', author: 'Dana Thomas', image: require('../assets/images/fashionopolis.png') },
    { id: '2', title: 'Chanel', author: 'Patrick Mauriès', image: require('../assets/images/chanel.png') },
    { id: '3', title: 'Calligraphy', author: 'June & Lucy', image: require('../assets/images/calligraphy.png') },
  ];

  const newestBooks = [
    { id: '4', title: 'Yves Saint Laurent', author: 'Karl Lagerfeld', image: require('../assets/images/ysl.png'), rating: 4 },
    { id: '5', title: 'The Book of Signs', author: 'Rudolf Koch', image: require('../assets/images/tbos.png'), rating: 5 },
    { id: '6', title: 'Stitched Up', author: 'Tansy E Hoskins', image: require('../assets/images/stitched.png'), rating: 3 }
  ];

  const renderStars = (rating) => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FontAwesome key={i} name={i <= rating ? "star" : "star-o"} size={14} color="#FFC107" style={{ marginRight: 4 }} />
      );
    }
    return <View style={styles.starContainer}>{stars}</View>;
  };

  return (
    <SafeAreaView style={styles.container}>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setIsDrawerOpen(true)}>
            <Feather name="menu" size={24} color="black" />
          </TouchableOpacity>
          <Feather name="search" size={24} color="black" />
        </View>

        {/* --- Popular Books 區塊 --- */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Popular Books</Text>
          <FlatList
            data={popularBooks} horizontal={true} showsHorizontalScrollIndicator={false} keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              // 修改：換成 TouchableOpacity 並加上 router.push 跳轉到詳細頁面
              <TouchableOpacity style={styles.bookCard} onPress={() => router.push('/detail')}>
                <Image source={item.image} style={styles.bookImage} />
                <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.bookAuthor} numberOfLines={1}>{item.author}</Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* --- Newest 區塊 --- */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Newest</Text>
          <FlatList
            data={newestBooks} horizontal={true} showsHorizontalScrollIndicator={false} keyExtractor={(item) => item.id} 
            renderItem={({ item }) => (
              // 🌟 修改：換成 TouchableOpacity 並加上 router.push 跳轉到詳細頁面
              <TouchableOpacity style={styles.bookCard} onPress={() => router.push('/detail')}>
                <Image source={item.image} style={styles.bookImage} />
                {renderStars(item.rating)}
                <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.bookAuthor} numberOfLines={1}>{item.author}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </ScrollView>

      {/* --- 底部導覽列 --- */}
      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <FontAwesome name="home" size={24} color="#8A2BE2" />
          <Text style={[styles.navText, { color: '#8A2BE2', fontWeight: 'bold' }]}>Home</Text>
        </View>
        <View style={styles.navItem}>
          <FontAwesome name="bookmark" size={24} color="#888" />
          <Text style={styles.navText}>Wishlist</Text>
        </View>
        <View style={styles.navItem}>
          <FontAwesome name="book" size={24} color="#888" />
          <Text style={styles.navText}>My books</Text>
        </View>
      </View>

      {/* --- 側邊抽屜 Modal --- */}
      <Modal visible={isDrawerOpen} animationType="fade" transparent={true}>
        <View style={styles.drawerOverlay}>
          
          <View style={styles.drawerContent}>
            <Image 
              source={require('../assets/images/avatar.png')} 
              style={styles.avatar} 
            />
            <Text style={styles.drawerName}>May</Text>

            <TouchableOpacity style={styles.drawerItem} onPress={() => setIsDrawerOpen(false)}>
              <FontAwesome name="home" size={20} color="#555" />
              <Text style={styles.drawerItemText}>Home</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.drawerItem} onPress={() => setIsDrawerOpen(false)}>
              <FontAwesome name="user-circle" size={20} color="#555" />
              <Text style={styles.drawerItemText}>Account</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.drawerItem} onPress={() => setIsDrawerOpen(false)}>
              <FontAwesome name="cog" size={20} color="#555" />
              <Text style={styles.drawerItemText}>Setting</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.drawerCloseArea} onPress={() => setIsDrawerOpen(false)} />
          
        </View>
      </Modal>

    </SafeAreaView>
  );
}

// 樣式表
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 20 },
  sectionContainer: { marginTop: 20, paddingLeft: 20 },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 15, color: '#1A1A1A' },
  bookCard: { marginRight: 20, width: 140 },
  bookImage: { width: 140, height: 210, borderRadius: 8, marginBottom: 10 },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  bookAuthor: { fontSize: 14, color: '#888', marginTop: 4 },
  starContainer: { flexDirection: 'row', marginBottom: 4 },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#FFFFFF', paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#EAEAEA' },
  navItem: { alignItems: 'center', justifyContent: 'center' },
  navText: { fontSize: 12, color: '#888', marginTop: 4 },
  
  // Drawer 樣式
  drawerOverlay: { flex: 1, flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.5)' },
  drawerContent: { width: '70%', backgroundColor: '#FFFFFF', paddingTop: 80, paddingHorizontal: 30 },
  drawerCloseArea: { flex: 1 },
  //修改：更新大頭貼的樣式名稱與設定，讓它變成完美的圓形圖片
  avatar: { width: 60, height: 60, borderRadius: 30, marginBottom: 15 },
  drawerName: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A', paddingBottom: 20, marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  drawerItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  drawerItemText: { fontSize: 16, color: '#555', marginLeft: 20 },
});