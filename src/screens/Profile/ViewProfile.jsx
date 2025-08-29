import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Dimensions,
  FlatList,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { getMediaPosts, getUserDetails, memories } from '../../services/PostAndFeedService';
import Feed_media from '../../components/Feed_media';

const { width, height } = Dimensions.get('window');

const profileImage = require('../../assests/images/Profile/gamer.png');
const verifyTick = require('../../assests/images/Profile/profile_verifytick.png');
const heartAfterName = require('../../assests/images/verifytick.png');
const heartAfterName1 = require('../../assests/images/Profile/heartAfterName.png');
const placeholderLogo = require('../../assests/images/Vector.png'); // Use as logo placeholder

const STATIC_IMAGES = [
  // "https://skisho-media.s3.ap-south-1.amazonaws.com/post_imgs/1751297583",
  "https://randomuser.me/api/portraits/men/32.jpg",
];

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [postImages, setPostImages] = useState(STATIC_IMAGES);
  const fetchMemories = async () => {
    try {
      const res = await getMediaPosts();
      const posts = res.data.data;
      const urls = posts.map(post => post.url);
      const combined = [...urls, ...STATIC_IMAGES];
      setPostImages(combined);
    } catch (error) {
      console.log('Error fetching memories:', error?.response);
      // Optionally, setPostImages(STATIC_IMAGES) or show an error state
    }
  };
  useEffect(() => {
    fetchMemories();
    get_user_data();
  }, []);
  const [user_data, setuser_data] = useState({})
  const get_user_data = async() =>{
    try {
      const result =  await getUserDetails();
      const res = result.data
      // console.log("result :", result);
      setuser_data(res)
    } catch (error) {
      console.log('Error fetching user data:', error.message);
      setuser_data(null)
    }
  }
  const user_data1 = null

  const renderMemory = ({ item, index }) => (
    <View style={[styles.memoryItem, index === memories.length - 1 && styles.storyBorder]}>
      <Image source={{uri:item}} style={styles.memoryImage} />
      {/* {(index === 0 || index === 2) && (
        <View style={styles.overlayIconContainer}>
          <Icon name={index === 0 ? 'eye' : 'lock-closed'} size={22} color="#fff" />
        </View>
      )} */}
      {/* {index === memories.length - 1 && (
        <View style={styles.storyProfileOverlay}>
          <Image source={profileImage} style={styles.storyProfileImage} />
        </View>
      )} */}
    </View>
  );
  const [isModalVisible, setIsModalVisible] = useState(false);
  const openModal = () => {
    console.log("openModal");
    setIsModalVisible(true);
  };
  return (
    <>
    {/* <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() => setIsModalVisible(false)}
          />
          <View style={{ borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: 'hidden', backgroundColor: 'white', padding: 0, minHeight: 300 }}>
            <LinearGradient
              colors={['#7B2FF2', '#F357A8']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ flex: 1, padding: 24, minHeight: 400, justifyContent: 'center' }}
            >
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                <TouchableOpacity 
                  style={styles.sliderButton}
                  onPress={handleStoryUpload}
                >
                  <Ionicons name="add-circle-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
                  <Text style={styles.sliderButtonText}>Story</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.sliderButton}  
                  onPress={handlePostUpload}
                >
                  <Ionicons name="document-text-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
                  <Text style={styles.sliderButtonText}>Post</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.sliderButton}>
                  <Ionicons name="tv-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
                  <Text style={styles.sliderButtonText}>Live</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.sliderButton}>
                  <Ionicons name="image-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
                  <Text style={styles.sliderButtonText}>Drafts</Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => setIsModalVisible(false)} style={{ alignSelf: 'center', marginTop: 20 }}>
                <Text style={{ color: '#fff', fontSize: 18 }}>Close</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Modal> */}

    <Feed_media isModalVisible={isModalVisible} setIsModalVisible={setIsModalVisible}/>
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'Home_feed' })}>
            <Icon name="chevron-back" size={24} style={styles.icon} />
          </TouchableOpacity>
          <Text style={styles.username}>{user_data?.username}</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity>
            <Image source={heartAfterName} style={styles.headerIconImg1} />
          </TouchableOpacity>
          <TouchableOpacity onPress={openModal}>
            <Image source={placeholderLogo} style={styles.headerIconImg}/>
          </TouchableOpacity>
          <TouchableOpacity 
          onPress={() => navigation.navigate('OverAllOptions')}
          // onPress={() => navigation.navigate('SettingsMain')}
          // onPress={()=>removeUser()}
          >
            <Icon name="settings-outline" size={24} style={styles.icon} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Title with gold heart and script-like font */}
      <View style={styles.titleRow}>
        <Text style={styles.titleScript}>Skisho King of Hearts</Text>
        {/* <Text style={styles.goldHeart}>💛</Text> */}
        <Image source={heartAfterName1} style={{width: 35, height: 35}}/>
      </View>

      {/* Profile Info */}
      <View style={styles.profileContainer}>
        <Image source={{ uri: user_data?.profile_picture ? user_data.profile_picture : "https://skisho-media.s3.ap-south-1.amazonaws.com/post_imgs/1753639506" }} style={styles.profileImage} />
        {/* <Image source={profileImage} style={styles.profileImage} /> */}
        <Text style={styles.contentCreator}>Content Creater</Text>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{user_data?.full_name}</Text>
          <Image source={verifyTick} style={styles.verifyTick} />
        </View>
        <Text style={styles.bio}>{user_data?.bio || "Good Times - Description"}</Text>
        <Text style={styles.link}>Youtube Link <Icon name="link" size={14} color="#007BFF" /></Text>
        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{user_data?.memories_count || 0}</Text>
            <Text style={styles.statLabel}>Memories</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{user_data?.my_followers_count || 0}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{user_data?.me_following_count || 0}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('EditProfile',{user_data})}>
            <LinearGradient
              colors={['#7B2FF7', '#F107A3']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.editButton}
            >
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity 
          // onPress={() => navigation.navigate('ShareProfile')}
          >
            <LinearGradient
              colors={['#7B2FF7', '#F107A3']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.editButton}
            >
              <Text style={styles.editButtonText}>Share Profile</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Memories Header */}
      <View style={styles.memoriesHeader}>
        <Icon name="grid" size={21} color="#8a2be2" style={styles.icon} />
        <Text style={styles.sectionTitle}>ALL MEMORIES</Text>
        <TouchableOpacity>
          <Icon name="filter" size={22} style={styles.icon} />
        </TouchableOpacity>
      </View>
      {/* <Image source={{ uri: "https://skisho-media.s3.ap-south-1.amazonaws.com/post_imgs/1751297583" }} style={styles.memoryImage} /> */}
      {/* Memories Grid */}
      <FlatList
        // data={memories}
        data={postImages}
        renderItem={renderMemory}
        keyExtractor={(_, idx) => idx.toString()}
        numColumns={3}
        contentContainerStyle={styles.memoriesGrid}
        scrollEnabled={false}
      />

      {/* Modal (hidden for now) */}
      <Modal animationType="slide" transparent={true} visible={false}>
        <View style={styles.modalcontainer}>
          <View style={{ maxHeight: height * 0.75 }}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
              <Text style={{ padding: 20 }}>Modal Content</Text>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  username: { fontSize: 17, fontWeight: 'bold', marginLeft: 8, color: '#222' },
  goldHeart: { fontSize: 24, marginLeft: 6 },
  icon: { marginHorizontal: 2 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    marginBottom: 2,
    gap: 4,
  },
  titleScript: {
    fontSize: 22,
    fontWeight: Platform.OS === 'ios' ? '600' : 'bold',
    fontFamily: Platform.OS === 'ios' ? 'Snell Roundhand' : 'cursive',
    color: '#222',
    textAlign: 'center',
  },
  profileContainer: { alignItems: 'center', marginTop: 8, marginBottom: 8 },
  profileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 8, borderWidth: 3, borderColor: '#fff', elevation: 3 },
  contentCreator: { fontSize: 13, color: '#888', marginBottom: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#222' },
  verifyTick: { width: 18, height: 18, marginLeft: 4 },
  bio: { fontSize: 13, color: '#444', marginVertical: 2, textAlign: 'center' },
  link: { fontSize: 13, color: '#007BFF', marginBottom: 8 },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginVertical: 10,
  },
  stat: { alignItems: 'center', flex: 1 },
  statNumber: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  statLabel: { fontSize: 13, color: '#888' },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    gap: 16,
    marginVertical: 8,
  },

  editButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
  },

  editButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  memoriesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 8,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
    letterSpacing: 1,
  },
  memoriesGrid: {
    paddingHorizontal: 8,
    paddingBottom: 24,
  },
  memoryItem: {
    width: (width - 32) / 3,
    aspectRatio: 1,
    margin: 4,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#eee',
    position: 'relative',
  },
  memoryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlayIconContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 12,
    padding: 2,
  },
  storyBorder: {
    borderWidth: 2,
    borderColor: '#e040fb',
  },
  storyProfileOverlay: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#fff',
    overflow: 'hidden',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyProfileImage: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  modalcontainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
  },
  sliderButton: {
    width: '47%',
    aspectRatio: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    marginBottom: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '500',
  },
  headerIconImg: { width: 20, height: 20, marginHorizontal: 2, resizeMode: 'contain' },
  headerIconImg1: { width: 30, height: 30, resizeMode: 'contain' },
});

export default ProfileScreen;