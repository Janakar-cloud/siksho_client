import React, { useState, useEffect, useRef } from 'react'
import { Text, View, TouchableOpacity, StyleSheet, Image, ScrollView, FlatList, Dimensions, Platform, TouchableWithoutFeedback } from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { followUnfollowUser, getMediaPosts, getOtherUserProfile } from '../../../services/PostAndFeedService';

const { width } = Dimensions.get('window');
const GRID_SIZE = (width - 48) / 3;

// Use your local assets if available, otherwise fallback to URLs
const profileImage = require('../../../assests/images/Profile/female.jpg');
const verifyTick = require('../../../assests/images/Profile/profile_verifytick.png');
const goldHeart = require('../../../assests/images/Profile/heartAfterName.png');

const STATIC_IMAGES = [
  "https://randomuser.me/api/portraits/men/32.jpg",
];

const ViewProfile = ({ navigation, route }: any) => {

  const [postImages, setPostImages] = useState(STATIC_IMAGES);
  const [user_data, setuser_data] = useState<any>({})
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<any>(null);

  const fetchMemories = async () => {
    try {
      const res = await getMediaPosts(user.user_id);
      const posts = res.data.data;
      // const urls = posts.map(post => post.url);
      const urls = posts.map((post: { url: string }) => post.url);
      const combined = [...urls, ...STATIC_IMAGES];
      setPostImages(combined);
    } catch (error : any) {
      console.log('Error fetching memories :', error?.response?.data?.error);
      // Optionally, setPostImages(STATIC_IMAGES) or show an error state
    }
  };

  // const fetchMemories = async () => {
  //   const res = await getMediaPosts(user.id);
  //   const posts = res.data
  //   const urls = posts.map((post: { url: string }) => post.url);
  //   const combined = [...urls, ...STATIC_IMAGES];
  //   setPostImages(combined);
  // };

  useEffect(() => {

    fetchMemories()
    get_user_data();
  }, []);

  const get_user_data = async() =>{
    try {
      console.log("user.user_id :", user.user_id);
      
      const result = await getOtherUserProfile(user.user_id);
      const res = result.data
      setuser_data(res);
      console.log("res : ", res);
      
    } catch (error: any) {
      console.log('Error fetching user data:', error?.response?.data?.error || error?.message || error);
      // Optionally set a default state or show an error message to the user
      // setuser_data({}); // Set empty object as fallback
    }
  }

  const user = route?.params?.user || {
    name: 'Stephan Louis',
    avatar: Image.resolveAssetSource(profileImage).uri,
    online: true,
    type: 'Youtuber',
    bio: 'Good times, great friends, and making memories',
    link: 'Youtube Link',
    memories: 11,
    followers: '100k',
    following: 1000,
  };
  user.type = 'Youtuber';
  user.bio = 'Good times, great friends, and making memories';
  user.link = 'Youtube Link';
  user.memories = 11;
  user.followers = '100k';
  user.following = 1000;
  user.is_followed = true;

  const renderMemory = ({ item, index }: { item: any; index: number }) => (
    <View style={styles.memoryItem}>
      <Image source={{ uri: item }} style={styles.memoryImage} />
    </View>
  );

  const UnFollowedAction = () => {
    //  when user not follow the seleted user
    return(
      <View style={styles.buttonRow}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={followAction}
          style={{ flex: 1 }}
        >
          <LinearGradient
            colors={['#7B2FF7', '#F107A3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientButton}>
            <Text style={styles.gradientButtonText}>Follow</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="chatbubble-ellipses-outline" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="id-card-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    )
  }

  const FollowedAction = () => {
    return (
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.iconButton} onPress={unfollowAction}>
          <Icon name="person-remove" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => navigation.navigate('ChatDetailScreen', { user })}
          style={{ flex: 1 }}
        >
          <LinearGradient
            colors={['#7B2FF7', '#F107A3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientButton}>
            <Text style={styles.gradientButtonText}>Lets Chat</Text>
          </LinearGradient>
        </TouchableOpacity>
        <LinearGradient
          colors={['#7B2FF7', '#F107A3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}>
          <Text style={styles.gradientButtonText}>Contact</Text>
        </LinearGradient>
      </View>
    )
  }

  const followAction = async () => {
    // if (isFollowLoading) return; // Prevent multiple simultaneous requests
    const originalState = { ...user_data };
    
    try {
      setuser_data((prev: any) => ({
        ...prev,
        follow_status: "following",
        my_followers_count: (prev.my_followers_count || 0) + 1
      }));
      
      const result = await followUnfollowUser(user.user_id, "follow");
      // console.log("here .. ", result);
      const res = result.data
      
      if (!res.success) {
        // Rollback on API failure
        setuser_data(originalState);
      }
    } catch (error) {
      // Rollback on network/other errors
      setuser_data(originalState);
      console.log('Follow action failed:', error);
    }
  }

  const unfollowAction = async () => {
    // if (isFollowLoading) return; // Prevent multiple simultaneous requests
    const originalState = { ...user_data };
    
    try {
      // Optimistic update
      setuser_data((prev: any) => ({
        ...prev,
        follow_status: "not following",
        my_followers_count: Math.max((prev.my_followers_count || 0) - 1, 0)
      }));
      
      // console.log("res ->", user.user_id);
      const result = await followUnfollowUser(user.user_id, "unfollow");
      const res = result.data
      
      if (!res.success) {
        // Rollback on API failure
        setuser_data(originalState);
      }
    } catch (error) {
      // Rollback on network/other errors
      setuser_data(originalState);
      console.log('Unfollow action failed:', error);
    }
  }

  const handleDropdownToggle = () => {
    setShowDropdown(!showDropdown);
  };

  const handleOutsideClick = () => {
    setShowDropdown(false);
  };

  const handleMenuAction = (action: string) => {
    console.log(`Menu action: ${action}`);
    setShowDropdown(false);
    // Add your menu action logic here
  };

  return (
    <TouchableWithoutFeedback onPress={handleOutsideClick}>
      <View style={{ flex: 1 }}>
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerIcon}>
              <Icon name="chevron-back" size={28} color="#222" />
            </TouchableOpacity>
            <TouchableOpacity 
              ref={dropdownRef}
              style={styles.headerIcon}
              onPress={handleDropdownToggle}
            >
              <Icon name="chevron-down" size={28} color="#222" />
            </TouchableOpacity>
          </View>

      {/* Dropdown Menu */}
      {showDropdown && (
        <View style={styles.dropdownWrapper}>
          <LinearGradient
            colors={['#7B2FF7', '#F107A3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.dropdownContainer}
          >
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleMenuAction('block')}
            >
              <Icon name="person-remove-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Block User</Text>
            </TouchableOpacity>
            
            <View style={styles.menuDivider} />
            
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleMenuAction('share')}
            >
              <Icon name="share-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Share Profile</Text>
            </TouchableOpacity>
            
            <View style={styles.menuDivider} />
            
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleMenuAction('report')}
            >
              <Icon name="warning-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Report User</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      )}

      <View style={styles.titleRow}>
        <Text style={styles.titleScript}>Skisho King of Hearts</Text>
        <Image source={goldHeart} style={styles.goldHeart} />
      </View>
      <View style={styles.avatarWrapper}>
        <Image source={{ uri: user.profile_picture }} style={styles.avatar} />
      </View>
      <Text style={styles.userType}>{user.type}</Text>
      <View style={styles.nameRow}>
        <Text style={styles.userName}>{user.username}</Text>
        <Image source={verifyTick} style={styles.verifyTick} />
      </View>
      <Text style={styles.bio}>{user_data.bio ? user_data.bio : 'Good times, great friends, and making memories'}</Text>
      <Text style={styles.link}>{user_data.link} <Icon name="link" size={14} color="#007BFF" /></Text>
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{user_data.memories_count ? user_data.memories_count : 0}</Text>
          <Text style={styles.statLabel}>Memories</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{user_data.my_followers_count ? user_data.my_followers_count : 0}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{user_data.me_following_count ? user_data.me_following_count : 0}</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>
      {user_data.follow_status === "not following" ? <UnFollowedAction /> : <FollowedAction />}
      <View style={styles.memoriesHeaderRow}>
        <Icon name="apps" size={24} color="#A259C9" style={styles.memoriesIcon} />
        <Text style={styles.memoriesTitle}>ALL MEMORIES</Text>
        <TouchableOpacity>
          <Icon name="filter" size={22} color="#222" />
        </TouchableOpacity>
      </View>
      <FlatList
        data={postImages}
        renderItem={renderMemory}
        keyExtractor={(_, idx) => idx.toString()}
        numColumns={3}
        contentContainerStyle={styles.gridContainer}
        scrollEnabled={false}
      />
        </ScrollView>
      </View>
    </TouchableWithoutFeedback>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginHorizontal: 16,
  },
  headerIcon: {
    padding: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 8,
    gap: 4,
  },
  titleScript: {
    fontSize: 22,
    fontWeight: Platform.OS === 'ios' ? '600' : 'bold',
    fontFamily: Platform.OS === 'ios' ? 'Snell Roundhand' : 'cursive',
    color: '#222',
    textAlign: 'center',
  },
  goldHeart: {
    width: 32,
    height: 32,
    marginLeft: 4,
    resizeMode: 'contain',
  },
  avatarWrapper: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#A259C9',
  },
  userType: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginRight: 6,
  },
  verifyTick: {
    width: 20,
    height: 20,
    marginLeft: 2,
    resizeMode: 'contain',
  },
  bio: {
    textAlign: 'center',
    color: '#444',
    fontSize: 15,
    marginTop: 6,
    marginBottom: 2,
  },
  link: {
    textAlign: 'center',
    color: '#007BFF',
    fontSize: 13,
    marginBottom: 10,
    textDecorationLine: 'underline',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
    marginBottom: 8,
    marginHorizontal: 8,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  statLabel: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 24,
    gap: 10,
  },
  iconButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#A259C9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    shadowColor: '#A259C9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
  },
  gradientButton: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    shadowColor: '#A259C9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
  },
  gradientButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
    letterSpacing: 0.5,
  },
  disabledButton: {
    opacity: 0.6,
  },
  memoriesHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 12,
    marginHorizontal: 16,
    minHeight: 36,
  },
  memoriesIcon: {
    marginRight: 8,
  },
  memoriesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center',
    letterSpacing: 0.5,
    flex: 1,
  },
  gridContainer: {
    paddingHorizontal: 8,
    marginTop: 4,
  },
  memoryItem: {
    width: GRID_SIZE,
    height: GRID_SIZE,
    borderRadius: 12,
    margin: 4,
    backgroundColor: '#eee',
    overflow: 'hidden',
  },
  memoryImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  dropdownWrapper: {
    position: 'absolute',
    top: 60,
    right: 16,
    zIndex: 1000,
  },
  dropdownContainer: {
    borderRadius: 12,
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    paddingVertical: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 2,
  },
  menuText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 12,
  },
  menuDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    width: '100%',
    marginVertical: 2,
  },
});

export default ViewProfile;