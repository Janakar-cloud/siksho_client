import React, { useRef, useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, TextInput, Dimensions, Animated, SafeAreaView, PanResponder, Modal, Pressable, FlatList } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  StoryScreen: undefined;
  // Add other screens as needed
};

type NavigationProp = StackNavigationProp<RootStackParamList>;
import { getUser } from '../../../utils/storage';
// import Video from 'react-native-video'; // Uncomment if you add video support

const { width, height } = Dimensions.get('window');

const user = {
  name: 'Stephan Louis',
  avatar: { uri: 'https://randomuser.me/api/portraits/women/44.jpg' },
  // add more user fields if needed
};

// Default stories array - will be overridden by route params
const defaultStories: any[] = [];

const STORY_DURATION = 5000; // 5 seconds for demo

const menuOptions = [
  { icon: 'time-outline', label: 'Save Story' },
  { icon: 'trash-outline', label: 'Delete Story' },
  { icon: 'chatbubble-ellipses-outline', label: 'Turn Off Message' },
  { icon: 'document-text-outline', label: 'Save As Post' },
];

// Dummy data for viewers
const viewersList = [
  {
    id: '1',
    name: 'Nitheshwaran',
    avatar: { uri: 'https://randomuser.me/api/portraits/men/32.jpg' },
    time: '12 min ago',
  },
  // {
  //   id: '2',
  //   name: 'Mathan',
  //   avatar: { uri: 'https://randomuser.me/api/portraits/men/45.jpg' },
  //   time: '11 min ago',
  // },
  // {
  //   id: '3',
  //   name: 'Prem kumar',
  //   avatar: { uri: 'https://randomuser.me/api/portraits/men/46.jpg' },
  //   time: '10 min ago',
  // },
];

const tabOptions = [
  { label: 'All' },
  { label: 'Views' },
  { label: 'Like' },
  { label: 'Tag' },
];

const StoryViewer = () => {
  const route = useRoute<any>();
  const { stories } = route.params || { stories: [] };
  const [currentStory, setCurrentStory] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [message, setMessage] = useState('');
  const progress = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation<NavigationProp>();
  const [showMenu, setShowMenu] = useState(false);
  const [showViewers, setShowViewers] = useState(false);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch] = useState('');

  // PanResponder for swipe down to close
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dy) > 10,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 100) {
          navigation.goBack();
        }
      },
    })
  ).current;


  const [currentUser, setCurrentUser] = useState<any>({});
  const loadCurrentUser = async () => {
    try {
      const user_data = await getUser('current_user_data');
      console.log("user_data :", user_data.profile_picture);
      setCurrentUser(user_data);
      // console.log('👤 Current user loaded:', userId);
    } catch (error) {
      console.error('❌ Error loading current user:', error);
    }
  };


  // Progress bar animation
  useEffect(() => {    
    if (!isPaused && !showMenu) {
      progress.setValue(0);
      Animated.timing(progress, {
        toValue: 1,
        duration: STORY_DURATION,
        useNativeDriver: false,
      }).start(({ finished }) => {
        if (finished && !isPaused && !showMenu) handleNext();
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStory, isPaused, showMenu]);

  // Pause when menu is open or viewers popup is open
  useEffect(() => {
    loadCurrentUser()
    if (showMenu || showViewers) setIsPaused(true);
    else setIsPaused(false);
  }, [showMenu, showViewers]);

  // Pause on long press
  const handleLongPress = () => setIsPaused(true);
  const handlePressOut = () => setIsPaused(false);

  const handleNext = () => {
    if (currentStory < storiesToShow.length - 1) {
      setCurrentStory(currentStory + 1);
    } else {
      navigation.goBack();
    }
  };

  const handlePrev = () => {
    if (currentStory > 0) setCurrentStory(currentStory - 1);
  };

  const storiesToShow = stories.length > 0 ? stories : defaultStories;
  const current = storiesToShow[currentStory] || {};

  // Slide up animation for viewers popup
  useEffect(() => {
    if (showViewers) {
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [showViewers]);

  const handleStoryUpload = () => {
      navigation.navigate('StoryScreen');
  };

  return (
    <SafeAreaView style={{ flex: 1}}>
      {/* Progress Bars */}
      <View style={styles.progressBarRow}>
        {storiesToShow.map((_: any, idx: number) => (
          <View key={idx} style={styles.progressBarBg}>
            {idx === currentStory ? (
              <Animated.View
                style={[
                  styles.progressBarFg,
                  {
                    width: progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              />
            ) : (
              <View
                style={[
                  styles.progressBarFg,
                  idx < currentStory && { width: '100%' },
                  idx > currentStory && { width: '0%' },
                ]}
              />
            )}
          </View>
        ))}
        {/* Transparent touchable area for advancing story */}
        <TouchableOpacity style={styles.topAdvanceZone} onPress={handleNext} activeOpacity={0.1} />
      </View>

      {/* Story Media */}
      <View
        style={[styles.imageWrapper]}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity style={styles.leftZone} onPress={handlePrev} onLongPress={handleLongPress} onPressOut={handlePressOut} />
        {current.media_type?.includes('image') ? (
          <Image source={{ uri: current.media }} style={styles.storyImage} resizeMode="contain" />
        ) : (
          // <Video
          //   source={current.source}
          //   style={styles.storyImage}
          //   resizeMode="cover"
          //   paused={isPaused}
          //   muted={isMuted}
          //   onEnd={handleNext}
          // />
          <View style={[styles.storyImage, { backgroundColor: '#222', justifyContent: 'center', alignItems: 'center' }]}> 
            <Text style={{ color: '#fff' }}>Video Placeholder</Text>
          </View>
        )}
        <TouchableOpacity style={styles.rightZone} onPress={handleNext} onLongPress={handleLongPress} onPressOut={handlePressOut} />
      </View>

      {/* Top Bar */}
      <View style={styles.topBar}>
        <Image source={{ uri: currentUser?.profile_picture }} style={styles.avatar} />
        <View style={{ flex: 1, marginLeft: 8 }}>
          <Text style={styles.username}>{currentUser?.username} <Text style={styles.time}>({current.created_at ? new Date(current.created_at).toLocaleTimeString() : 'now'})</Text></Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
            <Ionicons name="musical-notes" size={13} color="#000" style={{ marginRight: 4 }} />
            {/* <Text style={styles.music}>{currentUser?.username}</Text> */}
            <Text style={styles.music}>Your Story</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => setIsMuted(!isMuted)} style={{ marginRight: 10 }}>
          <Ionicons name={isMuted ? 'volume-mute' : 'volume-high'} size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={{ marginRight: 10 }} onPress={(e) => { e.stopPropagation && e.stopPropagation(); setShowMenu(!showMenu); }}>
          <Ionicons name="chevron-down" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="close" size={22} color="#fff" onPress={() => navigation.goBack()} />
        </TouchableOpacity>
        {/* Dropdown Menu */}
        {showMenu && (
          <View style={styles.menuPopup} pointerEvents="box-none">
            {menuOptions.map((option, idx) => (
              <TouchableOpacity key={option.label} style={styles.menuOption} onPress={(e) => { e.stopPropagation && e.stopPropagation(); setShowMenu(false); }}>
                <Ionicons name={option.icon} size={20} color="#fff" style={{ marginRight: 12 }} />
                <Text style={styles.menuLabel}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Bottom Bar */}
      <View style={styles.bottomBarWrapper}>
        <View style={styles.bottomBarCustom}>
          {/* Left: Eye icon and view count */}
          <TouchableOpacity style={styles.bottomBarSection} onPress={() => setShowViewers(true)}>
            <Ionicons name="eye-outline" size={24} color="#A259C6" style={{ marginRight: 4 }} />
            <Text style={{ color: '#A259C6', fontSize: 18, fontWeight: '500' }}>1</Text>
          </TouchableOpacity>
          {/* Center: Plus button */}
          <TouchableOpacity style={styles.plusButton} onPress={handleStoryUpload}>
            <Ionicons name="add" size={36} color="#fff" />
          </TouchableOpacity>
          {/* Right: Heart icon */}
          <View style={styles.bottomBarSection}>
            <Ionicons name="heart-outline" size={26} color="#A259C6" style={{ marginRight: 4 }} />
          </View>
        </View>
      </View>

      {/* Viewers Popup Modal */}
      <Modal
        visible={showViewers}
        transparent
        animationType="none"
        onRequestClose={() => setShowViewers(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setShowViewers(false)}>
          <Animated.View
            style={[
              styles.viewersPopup,
              {
                transform: [
                  {
                    translateY: slideAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [400, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            {/* Search Bar */}
            <View style={styles.popupSearchRow}>
              <View style={styles.popupSearchBox}>
                <Ionicons name="search" size={20} color="#888" style={{ marginRight: 6 }} />
                <TextInput
                  style={styles.popupSearchInput}
                  placeholder="Search"
                  placeholderTextColor="#888"
                  value={search}
                  onChangeText={setSearch}
                />
              </View>
              <TouchableOpacity onPress={() => setShowViewers(false)}>
                <Text style={styles.popupCancel}>Cancel</Text>
              </TouchableOpacity>
            </View>
            {/* Stats Row */}
            <View style={styles.popupStatsRow}>
              <View style={styles.popupStatItem}>
                <Ionicons name="eye-outline" size={32} color="#222" style={{ marginRight: 4 }} />
                <Text style={styles.popupStatNum}>1</Text>
              </View>
              <View style={styles.popupStatItem}>
                <Ionicons name="heart-outline" size={30} color="#222" style={{ marginRight: 4 }} />
                <Text style={styles.popupStatNum}>0</Text>
              </View>
              <View style={styles.popupStatItem}>
                <Ionicons name="chatbubble-ellipses-outline" size={30} color="#222" style={{ marginRight: 4 }} />
                <Text style={styles.popupStatNum}>0</Text>
              </View>
            </View>
            {/* Tabs */}
            <View style={styles.popupTabsRow}>
              {tabOptions.map((tab, idx) => (
                <TouchableOpacity key={tab.label} style={styles.popupTabBtn} onPress={() => setActiveTab(idx)}>
                  <Text style={[styles.popupTabText, activeTab === idx && styles.popupTabTextActive]}>{tab.label}</Text>
                  {activeTab === idx && <View style={styles.popupTabUnderline} />}
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.popupDivider} />
            {/* Viewers List */}
            <FlatList
              data={viewersList}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <View style={styles.popupViewerRow}>
                  <Image source={item.avatar} style={styles.popupViewerAvatar} />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.popupViewerName}>{item.name}</Text>
                    <Text style={styles.popupViewerTime}>{item.time}</Text>
                  </View>
                  <Ionicons name="eye-outline" size={20} color="#A259C6" style={{ marginRight: 10 }} />
                  <Ionicons name="chatbubble-ellipses-outline" size={20} color="#A259C6" />
                </View>
              )}
              style={{ marginTop: 8 }}
              showsVerticalScrollIndicator={false}
            />
          </Animated.View>
        </Pressable>
      </Modal>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  progressBarRow: {
    flexDirection: 'row',
    position: 'absolute',
    top: 12,
    left: 0,
    right: 0,
    zIndex: 20,
    paddingHorizontal: 8,
    height: 6,
  },
  progressBarBg: {
    flex: 1,
    height: 4,
    backgroundColor: '#444',
    borderRadius: 2,
    marginHorizontal: 2,
    overflow: 'hidden',
  },
  progressBarFg: {
    height: 4,
    backgroundColor: '#fff',
    borderRadius: 2,
    width: '0%',
  },
  imageWrapper: {
    width: '100%',
    height: height * 0.8,
    // backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyImage: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    resizeMode: 'contain',
  },
  leftZone: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '30%',
    zIndex: 10,
  },
  rightZone: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '30%',
    zIndex: 10,
  },
  topBar: {
    position: 'absolute',
    top: 36,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 30,
    backgroundColor: 'rgba(0,0,0,0.0)',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: '#fff',
  },
  username: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  time: {
    color: '#000',
    fontWeight: 'normal',
    fontSize: 12,
  },
  music: {
    color: '#000',
    fontSize: 13,
  },
  bottomBarWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 24,
    alignItems: 'center',
    zIndex: 50,
  },
  bottomBarCustom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 36,
    paddingHorizontal: 32,
    paddingVertical: 10,
    minWidth: 320,
    // shadowColor: '#000',
    width: '90%',
  },
  bottomBarSection: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 48,
    justifyContent: 'center',
  },
  plusButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#A259C6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#A259C6',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 8,
    marginHorizontal: 8,
    borderWidth: 6,
    borderColor: '#fff',
  },
  menuPopup: {
    position: 'absolute',
    top: 48,
    right: 0,
    width: 180,
    borderRadius: 12,
    paddingVertical: 6,
    zIndex: 100,
    elevation: 10,
    backgroundColor: '#C74999',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  menuOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.15)',
  },
  menuLabel: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  topAdvanceZone: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 36,
    zIndex: 30,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  viewersPopup: {
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: 24,
    paddingHorizontal: 24,
    paddingBottom: 16,
    minHeight: 420,
    maxHeight: '85%',
    alignItems: 'stretch',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 20,
  },
  popupSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  popupSearchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 38,
    marginRight: 10,
  },
  popupSearchInput: {
    flex: 1,
    fontSize: 16,
    color: '#222',
  },
  popupCancel: {
    color: '#A259C6',
    fontSize: 16,
    fontWeight: '500',
  },
  popupStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  popupStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  popupStatNum: {
    fontSize: 28,
    color: '#222',
    fontWeight: '500',
    marginLeft: 2,
  },
  popupTabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 2,
    justifyContent: 'space-between',
  },
  popupTabBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
  },
  popupTabText: {
    color: '#888',
    fontSize: 16,
    fontWeight: '400',
  },
  popupTabTextActive: {
    color: '#A259C6',
    fontWeight: '500',
  },
  popupTabUnderline: {
    marginTop: 2,
    height: 3,
    width: 22,
    borderRadius: 2,
    backgroundColor: '#A259C6',
  },
  popupDivider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 8,
  },
  popupViewerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f2',
  },
  popupViewerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 2,
  },
  popupViewerName: {
    fontSize: 16,
    color: '#222',
    fontWeight: '500',
  },
  popupViewerTime: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
});

export default StoryViewer;