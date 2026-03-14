import React, { useState } from 'react'; 
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function BookDetail() {
  const router = useRouter(); 
  const [isBookmarked, setIsBookmarked] = useState(false);
  return (
    <SafeAreaView style={styles.container}>
        {/* --- 1. 頁首 Header --- */}
      <View style={styles.header}>
        {/* 左邊：單純的 < 箭頭 */}
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Feather name="chevron-left" size={28} color="black" />
        </TouchableOpacity>
        
        {/* 右邊：書籤圖示 */}
        <TouchableOpacity 
          style={styles.iconBtn}
          // 點擊的時候，把狀態反轉 (false 變成 true，true 變成 false)
          onPress={() => setIsBookmarked(!isBookmarked)} 
        >
          {/* 我們換成 FontAwesome，這樣就可以切換實心(bookmark)和空心(bookmark-o) */}
          <FontAwesome 
            name={isBookmarked ? "bookmark" : "bookmark-o"} 
            size={24} 
            // 如果是 true 就給紫色，false 就給黑色
            color={isBookmarked ? "#8A2BE2" : "black"} 
          />
        </TouchableOpacity>
      </View>

      {/* --- 2. 內容區塊 --- */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          
          {/* YSL 粉紅書本大封面 */}
          {/* 這裡讀取你在首頁設定好的 ysl.png */}
          <View style={styles.imageShadowContainer}>
            <Image 
              source={require('../assets/images/ysl.png')} 
              style={styles.mainImage} 
            />
          </View>
          
          {/* 書名與作者 */}
          <Text style={styles.title}>Yves Saint Laurent</Text>
          <Text style={styles.author}>Suzy Menkes</Text>

          {/* 星星評分 (4.0 / 5.0) */}
          <View style={styles.starContainer}>
            <FontAwesome name="star" size={14} color="#FFC107" style={styles.star} />
            <FontAwesome name="star" size={14} color="#FFC107" style={styles.star} />
            <FontAwesome name="star" size={14} color="#FFC107" style={styles.star} />
            <FontAwesome name="star" size={14} color="#FFC107" style={styles.star} />
            <FontAwesome name="star" size={14} color="#E0E0E0" style={styles.star} />
            <Text style={styles.ratingText}>
              <Text style={styles.ratingScore}>4.0</Text> / 5.0
            </Text>
          </View>

          {/* 內容簡介 (完全置中對齊) */}
          <Text style={styles.description}>
            A spectacular visual journey through 40 years of haute couture from one of the best-known and most trend-setting brands in fashion.
          </Text>

          {/* BUY NOW 按鈕 */}
          <TouchableOpacity style={styles.buyBtn}>
            <Text style={styles.buyBtnText}>BUY NOW FOR $46.99</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>

      {/* --- 3. 底部的導覽列 (Bottom Navigation) --- */}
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
      
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#F8F8F8', // 跟首頁一樣帶有一點點灰的淺色背景
  },
  header: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 15, 
    paddingTop: 15, 
    paddingBottom: 10,
  },
  iconBtn: {
    padding: 5, 
  },
  content: {
    alignItems: 'center', // 讓所有文字和圖片都乖乖置中
    paddingHorizontal: 40, // 左右往內縮，讓文字斷行跟圖片一樣
    paddingBottom: 40, 
  },
  imageShadowContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8, // 圖片陰影
    marginBottom: 25,
    marginTop: 10,
  },
  mainImage: {
    width: 200, 
    height: 280, 
    borderRadius: 8, // 書本微微的圓角
  },
  title: {
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#1A1A1A',
    textAlign: 'center', 
    marginBottom: 6,
  },
  author: {
    fontSize: 14, 
    color: '#888',
    marginBottom: 10,
  },
  starContainer: {
    flexDirection: 'row', 
    alignItems: 'center',
    marginBottom: 25, 
  },
  star: {
    marginRight: 4,
  },
  ratingText: {
    fontSize: 12, 
    color: '#888',
    marginLeft: 6, 
  },
  ratingScore: {
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  description: {
    fontSize: 14, 
    color: '#444', 
    textAlign: 'center', // 文字置中對齊
    lineHeight: 22, 
    marginBottom: 35,
  },
  buyBtn: {
    backgroundColor: '#6200EE', // 亮紫色
    paddingVertical: 14, 
    paddingHorizontal: 25, 
    borderRadius: 4, // 邊角比較方的按鈕
  },
  buyBtnText: {
    color: '#FFFFFF', 
    fontSize: 12, 
    fontWeight: 'bold',
    letterSpacing: 0.5, // 讓字母稍微分開一點點
  },
  bottomNav: {
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    backgroundColor: '#FFFFFF', 
    paddingVertical: 12, 
    borderTopWidth: 1, 
    borderTopColor: '#EAEAEA',
  },
  navItem: {
    alignItems: 'center', 
    justifyContent: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#888',
    marginTop: 4, 
  },
});