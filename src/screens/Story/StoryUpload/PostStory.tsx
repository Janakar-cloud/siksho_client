import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Modal, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { uploadMediaStory } from '../../../services/PostAndFeedService';


const privacyOptions = {
  hideStory: '10 People',
  repliesFrom: [
    { label: 'My followers', key: 'followers' },
    { label: 'My followings', key: 'followings' },
    { label: 'All', key: 'all' },
    { label: 'Turn Off', key: 'off' },
  ],
  shareStory: [
    { label: 'My followers', key: 'followers' },
    { label: 'My followings', key: 'followings' },
    { label: 'Tagged Peoples', key: 'tagged' },
    { label: 'All', key: 'all' },
    { label: 'Turn Off', key: 'off' },
  ],
  saveStory: [
    { label: 'To Gallery', key: 'gallery' },
    { label: 'To Profile', key: 'profile' },
  ],
};

const PostStory = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { imageUri, fileName, fileType } = route.params as { imageUri: string, fileName: string, fileType: string };
  const post_information = { imageUri, fileName, fileType }

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedReplies, setSelectedReplies] = useState('followers');
  const [selectedShare, setSelectedShare] = useState('followers');
  const [saveToGallery, setSaveToGallery] = useState(true);
  const [saveToProfile, setSaveToProfile] = useState(true);
  const [saveAsPost, setSaveAsPost] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSelectReplies = (key) => setSelectedReplies(key);
  const handleSelectShare = (key) => setSelectedShare(key);
  const handleToggleGallery = () => setSaveToGallery((prev) => !prev);
  const handleToggleProfile = () => setSaveToProfile((prev) => !prev);
  const handleToggleSaveAsPost = () => setSaveAsPost((prev) => !prev);

  const story_upload = async () => {
    setLoading(true);
    try {
      const result = await uploadMediaStory(imageUri , post_information);
      navigation.navigate('Main');
    } catch (error) {
      console.error('Failed to upload story:', error);
      // Optionally, show an error message to the user here
    } finally {
      setLoading(false);
    }
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <Icon name="chevron-left" size={32} color="#333" />
        </TouchableOpacity>
        <LinearGradient colors={["#A4508B", "#5F0A87"]} style={styles.postButton}>
          <TouchableOpacity onPress={story_upload} style={{ justifyContent: 'center', alignItems: 'center' }} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.postButtonText}>Post</Text>
            )}
          </TouchableOpacity>
        </LinearGradient>
      </View>

      {/* Image Preview */}
      <View style={styles.imageContainer}>
        {/* <Image source={{uri : imageUri}} style={styles.image} resizeMode="cover" /> */}
        {imageUri ? 
        <Image
          source={{uri : imageUri}}
          style={styles.image}
          resizeMode="cover"
        />
        :
        <Image
          source={require('../../../assests/images/story/Story.png')}
          style={styles.image}
          resizeMode="cover"
        />
      }
      </View>

      {/* Swipe-up Arrow */}
      <TouchableOpacity style={styles.swipeUp} onPress={() => setModalVisible(true)}>
        <Icon name="chevron-up" size={36} color="#888" />
      </TouchableOpacity>

      {/* Privacy Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <LinearGradient colors={["#A4508B", "#5F0A87"]} style={styles.modalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Hide Story */}
              <View style={styles.optionRow}>
                <Text style={styles.optionTitle}>Hide Story</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={styles.optionValue}>{privacyOptions.hideStory}</Text>
                  <Icon name="account-multiple" size={22} color="#fff" style={{ marginLeft: 8 }} />
                </View>
              </View>

              {/* Replies from */}
              <View style={styles.sectionSpacing} />
              <Text style={styles.sectionLabel}>Replies from</Text>
              <Text style={styles.sectionSubLabel}>(Choose who can reply to your story)</Text>
              {privacyOptions.repliesFrom.map((item) => (
                <View key={item.key} style={styles.choiceRow}>
                  <Text style={styles.choiceText}>{item.label}</Text>
                  <TouchableOpacity onPress={() => handleSelectReplies(item.key)}>
                    <Icon
                      name={selectedReplies === item.key ? 'checkbox-marked' : 'checkbox-blank-outline'}
                      size={22}
                      color="#fff"
                    />
                  </TouchableOpacity>
                </View>
              ))}

              {/* Share Story */}
              <View style={styles.sectionSpacing} />
              <Text style={styles.sectionLabel}>Share Story</Text>
              <Text style={styles.sectionSubLabel}>(Choose who can share your story)</Text>
              {privacyOptions.shareStory.map((item) => (
                <View key={item.key} style={styles.choiceRow}>
                  <Text style={styles.choiceText}>{item.label}</Text>
                  <TouchableOpacity onPress={() => handleSelectShare(item.key)}>
                    <Icon
                      name={selectedShare === item.key ? 'checkbox-marked' : 'checkbox-blank-outline'}
                      size={22}
                      color="#fff"
                    />
                  </TouchableOpacity>
                </View>
              ))}

              {/* Save Story */}
              <View style={styles.sectionSpacing} />
              <Text style={styles.sectionLabel}>Save Story</Text>
              <View style={styles.choiceRow}>
                <Text style={styles.choiceText}>To Gallery</Text>
                <TouchableOpacity onPress={handleToggleGallery}>
                  <Icon
                    name={saveToGallery ? 'checkbox-marked' : 'checkbox-blank-outline'}
                    size={22}
                    color="#fff"
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.choiceRow}>
                <Text style={styles.choiceText}>To Profile</Text>
                <TouchableOpacity onPress={handleToggleProfile}>
                  <Icon
                    name={saveToProfile ? 'checkbox-marked' : 'checkbox-blank-outline'}
                    size={22}
                    color="#fff"
                  />
                </TouchableOpacity>
              </View>

              {/* Save as Post */}
              <View style={styles.sectionSpacing} />
              <Text style={styles.sectionLabel}>Save as Post</Text>
              <View style={styles.choiceRow}>
                <Text style={styles.choiceText}>Save as Post</Text>
                <TouchableOpacity onPress={handleToggleSaveAsPost}>
                  <Icon
                    name={saveAsPost ? 'checkbox-marked' : 'checkbox-blank-outline'}
                    size={22}
                    color="#fff"
                  />
                </TouchableOpacity>
              </View>

              {/* Done Button */}
              <TouchableOpacity style={styles.doneButton} onPress={() => { setModalVisible(false); console.log('Done pressed'); }}>
                <Text style={styles.doneButtonText}>Done</Text>
              </TouchableOpacity>
            </ScrollView>
          </LinearGradient>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: '#fff',
    zIndex: 2,
  },
  postButton: {
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 8,
    minWidth: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 0,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  swipeUp: {
    alignItems: 'center',
    paddingVertical: 8,
    backgroundColor: 'transparent',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    minHeight: 420,
    maxHeight: '80%',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  optionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  optionValue: {
    color: '#fff',
    fontSize: 15,
    marginRight: 4,
  },
  sectionLabel: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 10,
    marginBottom: 2,
  },
  sectionSubLabel: {
    color: '#fff',
    fontSize: 12,
    marginBottom: 6,
  },
  sectionSpacing: { height: 16 },
  choiceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  choiceText: {
    color: '#fff',
    fontSize: 14,
    marginRight: 6,
  },
  doneButton: {
    marginTop: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 12,
  },
  doneButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default PostStory;
