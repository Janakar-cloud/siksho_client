import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Dimensions, TouchableOpacity, Switch, Alert, ActivityIndicator } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { testUploadWithBundledAsset } from '../../services/PostAndFeedService';

const { width } = Dimensions.get('window');

const PostPreviewScreen = () => {
  const route = useRoute();
  // const navigation = useNavigation();
  const navigation = useNavigation<any>();
  const { imageUri, fileName, fileType, caption } = route.params as { imageUri: string, fileName: string, fileType: string, caption: string };
  const post_information = {
    imageUri, fileName, fileType, caption
  }
  // Mock data for preview
  const taggedUsers = ['@MAHTAN', '@NITHI'];
  const location = 'CHENNAI, TAMILNADU';
  const categories = 'BLOG - FOOD\nENTERTAINMENT - TV, MOVIE';
  const [downloadVideo, setDownloadVideo] = React.useState(true);
  const [turnOffComments, setTurnOffComments] = React.useState(true);
  const [isPosting, setIsPosting] = React.useState(false);

  const testWithBundledAsset = async () => {
    setIsPosting(true);
    try {
      console.log("Testing with bundled asset...");
      const result = await testUploadWithBundledAsset(imageUri, post_information);
      navigation.navigate('Main');
      // Alert.alert("Success", "Bundled asset upload successful!");
    } catch (error) {
      console.error("Bundled asset upload failed:", error);
      Alert.alert("Error", "Bundled asset upload failed. Check console for details.");
    } finally {
      setIsPosting(false);
    }
  }
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#222" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Preview</Text>
        <View style={{ width: 32 }} />
      </View>
      
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
              {/* Profile Section (placeholder) */}
      <View style={styles.profileRow}>
        <Image
          source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
          style={styles.profileImage}
        />
        <View>
          <Text style={styles.profileName}>Designers World</Text>
          <Text style={styles.profileLocation}>Chennai, Tamil Nadu</Text>
        </View>
      </View>
      {/* Image */}
      <Image source={{ uri: imageUri }} style={styles.mainImage} resizeMode="cover" />
      {/* Caption */}
      <Text style={styles.captionText}>{caption}</Text>
        {/* Options List */}
        <View style={styles.optionsContainer}>
          <View style={styles.optionRow}>
            <Icon name="link-variant" size={22} color="#A4508B" style={styles.optionIcon} />
            <Text style={styles.optionText}>EVANDA UNAKU CUSTODY</Text>
          </View>
          
          <View style={styles.optionRow}>
            <Icon name="account-search-outline" size={22} color="#A4508B" style={styles.optionIcon} />
            <View style={styles.chipsContainer}>
              {taggedUsers.map((user, idx) => (
                <View key={user} style={styles.chip}>
                  <Text style={styles.chipText}>{user}</Text>
                  <Text style={styles.chipRemove}>✕</Text>
                </View>
              ))}
              <TouchableOpacity style={styles.addChipBtn}>
                <Icon name="plus" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.optionRow}>
            <Icon name="map-marker-outline" size={22} color="#A4508B" style={styles.optionIcon} />
            <Text style={styles.optionText}>{location}</Text>
          </View>
          
          <View style={styles.optionRow}>
            <Icon name="shape-outline" size={22} color="#A4508B" style={styles.optionIcon} />
            <Text style={styles.optionText}>{categories}</Text>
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
        </View>
      </ScrollView>

      {/* Action Buttons - Fixed at bottom */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity activeOpacity={0.8}>
          <LinearGradient
            colors={['#A4508B', '#5F0A87']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.nextButtonText}>Schedule Post</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={testWithBundledAsset} activeOpacity={0.8} disabled={isPosting}>
          <LinearGradient
            colors={['#A4508B', '#5F0A87']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            {isPosting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.nextButtonText}>Post</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  backButton: {
    width: 32,
    height: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
    color: '#222',
  },
  scrollContainer: {
    flex: 1,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  profileName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  profileLocation: {
    color: '#888',
    fontSize: 13,
  },
  mainImage: {
    width: width * 0.85,
    height: width * 0.85,
    borderRadius: 12,
    marginBottom: 16,
    alignSelf: 'center',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  dotActive: {
    width: 16,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#A4508B',
    marginHorizontal: 4,
  },
  captionText: {
    fontSize: 15,
    color: '#222',
    padding: 10,
    backgroundColor: '#fff',
  },
  optionsContainer: {
    marginHorizontal: 10,
    marginTop: 8,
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
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    flex: 1,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3e6fa',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 4,
  },
  chipText: {
    color: '#a259c6',
    fontWeight: 'bold',
    marginRight: 4,
  },
  chipRemove: {
    color: '#a259c6',
    fontSize: 13,
  },
  addChipBtn: {
    backgroundColor: '#A4508B',
    borderRadius: 16,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F2E7FA',
    backgroundColor: '#fff',
  },
  buttonGradient: {
    width: 130,
    height: 45,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default PostPreviewScreen; 