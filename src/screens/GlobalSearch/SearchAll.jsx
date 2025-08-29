import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  Dimensions,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../../assests/colors';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export const SearchAll = () => {
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Food', 'Blog', 'Comedy', 'Sports', 'Travel', 'Fashion'];

  // Mock data for the image grid
  const mockImages = [
    // { id: 1, uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop' },
    { id: 2, uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
    { id: 3, uri: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop' },
    { id: 4, uri: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop' },
    { id: 5, uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop' },
    // { id: 6, uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop' },
    { id: 7, uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
    { id: 8, uri: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop' },
    { id: 9, uri: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop' },
    { id: 10, uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop' },
    // { id: 11, uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop' },
    { id: 12, uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
  ];

  const renderCategoryButton = (category) => (
    <TouchableOpacity
      key={category}
      onPress={() => setSelectedCategory(category)}
      style={styles.categoryButton}
    >
      <LinearGradient
        colors={selectedCategory === category ? [colors.gradientcolor1, colors.gradientcolor2] : ['#f0f0f0', '#f0f0f0']}
        style={styles.categoryGradient}
      >
        <Text style={[
          styles.categoryText,
          { color: selectedCategory === category ? colors.white : colors.dark }
        ]}>
          {category}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderImageItem = (item, index) => (
    <TouchableOpacity key={item.id} style={styles.imageContainer}>
      <Image
        source={{ uri: item.uri }}
        style={styles.gridImage}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      {/* Search Bar Section */}
      <View style={styles.searchSection}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="chevron-back" size={24} color={colors.dark} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.searchBarContainer}
          onPress={() => navigation.navigate('SearchResults', { searchText: searchText })}
        >
          <Icon name="search" size={20} color="#999" style={styles.searchIcon} />
          <Text style={styles.searchPlaceholder}>
            {searchText || "Search Something"}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.moreButton}>
          <Icon name="grid-outline" size={20} color={colors.dark} />
        </TouchableOpacity>
      </View>

      {/* Category Filters */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map(renderCategoryButton)}
      </ScrollView>

      {/* Image Grid */}
      <ScrollView style={styles.gridContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.imageGrid}>
          {mockImages.map(renderImageItem)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    backgroundColor: colors.white,
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.white,
  },
  backButton: {
    marginRight: 12,
    padding: 4,
  },
  searchBarContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 16,
    color: '#999',
  },
  moreButton: {
    marginLeft: 12,
    padding: 4,
  },
  categoriesContainer: {
    backgroundColor: colors.white,
    paddingVertical: 8,
    marginBottom: 0,
  },
  categoriesContent: {
    paddingHorizontal: 16,
  },
  categoryButton: {
    marginRight: 12,
  },
  categoryGradient: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  gridContainer: {
    // flex: 1,
    backgroundColor: colors.white,
    marginTop: 10,
    paddingTop: 0,
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 6,
  },
  imageContainer: {
    width: (width - 12) / 3,
    height: (width - 12) / 2,
    padding: 2,
  },
  gridImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
});