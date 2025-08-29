import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  TextInput,
  Switch,
  ScrollView,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const PostEditScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { imageUri, fileName, fileType } = route.params as { imageUri: string, fileName: string, fileType: string };
  
  const [caption, setCaption] = useState('');
  const [downloadVideo, setDownloadVideo] = useState(true);
  const [turnOffComments, setTurnOffComments] = useState(true);

  // Create a single image array with the passed image
  const images = [{ uri: imageUri }];

  const renderImage = ({ item }: any) => (
    <Image source={{ uri: item.uri }} style={styles.carouselImage} resizeMode="cover" />
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => (navigation as any).navigate('PostPreview', { imageUri, fileName, fileType, caption })}>
          <LinearGradient
            colors={['#A4508B', '#5F0A87']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.nextButtonText}>Next</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Image Display */}
      <View style={styles.carouselContainer}>
        <Image source={{ uri: imageUri }} style={styles.carouselImage} resizeMode="cover" />
      </View>

      {/* Pagination Dots - Single dot since only one image */}
      <View style={styles.pagination}>
        <View style={styles.dotActive} />
      </View>

      {/* Caption Input */}
      <View style={styles.captionContainer}>
        <Text style={styles.captionLabel}>Caption</Text>
        <TextInput
          style={styles.captionInput}
          placeholder=""
          value={caption}
          onChangeText={setCaption}
          multiline
        />
      </View>

      {/* Options List */}
      <ScrollView style={styles.optionsContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.optionRow}>
          <Icon name="link-variant" size={22} color="#A4508B" style={styles.optionIcon} />
          <Text style={styles.optionText}>EVANDA UNAKU CUSTODY</Text>
        </View>
        <View style={styles.optionRow}>
          <Icon name="account-search-outline" size={22} color="#A4508B" style={styles.optionIcon} />
          <Text style={styles.optionText}>TAGGED PERSON NAME</Text>
          <TouchableOpacity style={styles.addButton}>
            <Icon name="plus" size={20} color="#A4508B" />
          </TouchableOpacity>
        </View>
        <View style={styles.optionRow}>
          <Icon name="map-marker-outline" size={22} color="#A4508B" style={styles.optionIcon} />
          <Text style={styles.optionText}>ADD LOCATION</Text>
        </View>
        <View style={styles.optionRow}>
          <Icon name="shape-outline" size={22} color="#A4508B" style={styles.optionIcon} />
          <Text style={styles.optionText}>SELECT YOUR CATEGORY</Text>
        </View>
        <View style={styles.optionRow}>
          <Icon name="download" size={22} color="#A4508B" style={styles.optionIcon} />
          <Text style={styles.optionText}>DOWNLOAD MY VIDEO</Text>
          <Switch
            value={downloadVideo}
            onValueChange={setDownloadVideo}
            trackColor={{ false: '#E0BFE6', true: '#A4508B' }}
            thumbColor={downloadVideo ? '#fff' : '#fff'}
          />
        </View>
        <View style={styles.optionRow}>
          <Icon name="comment-outline" size={22} color="#A4508B" style={styles.optionIcon} />
          <Text style={styles.optionText}>TURN OFF COMMENTS</Text>
          <Switch
            value={turnOffComments}
            onValueChange={setTurnOffComments}
            trackColor={{ false: '#E0BFE6', true: '#A4508B' }}
            thumbColor={turnOffComments ? '#fff' : '#fff'}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  buttonGradient: {
    width: 90,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  carouselContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: width * 0.6,
    marginBottom: 10,
  },
  carouselImage: {
    width: width * 0.32,
    height: width * 0.48,
    borderRadius: 12,
    marginHorizontal: 6,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0BFE6',
    marginHorizontal: 4,
  },
  dotActive: {
    width: 16,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#A4508B',
    marginHorizontal: 4,
  },
  captionContainer: {
    marginHorizontal: 20,
    marginBottom: 10,
  },
  captionLabel: {
    fontSize: 15,
    color: '#222',
    marginBottom: 4,
  },
  captionInput: {
    borderWidth: 1,
    borderColor: '#E0BFE6',
    borderRadius: 8,
    minHeight: 60,
    padding: 10,
    fontSize: 15,
    backgroundColor: '#fff',
  },
  optionsContainer: {
    marginHorizontal: 10,
    marginTop: 8,
    flex: 1,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F2E7FA',
    paddingHorizontal: 10,
  },
  optionIcon: {
    marginRight: 16,
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: '#222',
  },
  addButton: {
    padding: 4,
    borderRadius: 12,
    backgroundColor: '#F2E7FA',
  },
});

export default PostEditScreen; 