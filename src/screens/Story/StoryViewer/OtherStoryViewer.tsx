import React, { useRef, useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, TextInput, Dimensions, Animated, SafeAreaView, PanResponder, GestureResponderEvent } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

// Define the type for a story
interface Story {
  id: string;
  type: string;
  source: { uri: string };
  time: string;
  music: string;
}

// Define the type for API story data
interface ApiStory {
  id: string;
  media?: string;
  name?: string;
  image?: any;
  profile_picture?: any;
  username?: any;
}

// Dummy user info for demonstration
const userInfo: Record<string, { username: string; profile_picture: string }> = {
  User1: { username: 'Stephan Louis', profile_picture: 'https://randomuser.me/api/portraits/women/44.jpg'  },
  User2: { username: 'Mathan', profile_picture: 'https://randomuser.me/api/portraits/men/45.jpg'  },
};

const STORY_DURATION = 5000; // 5 seconds for demo

const menuOptions = [
  { icon: 'warning-outline', label: 'Report User' },
  { icon: 'share-outline', label: 'Share' }, 
  { icon: 'person-remove-outline', label: 'Block User' }
];

type RootStackParamList = {
  OthersStoryViewer: {
    stories: Record<string, ApiStory[]>;
    userId: string;
  };
};

const OtherStoryViewer = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'OthersStoryViewer'>>();
  const { stories, userId } = route.params;
  
  // Track current user and current story index
  const [currentUserIdx, setCurrentUserIdx] = useState(() => {
    // Find the index of the userId in the stories keys
    const userKeys = Object.keys(stories);
    return userKeys.indexOf(userId);
  });
  const [currentStoryIdx, setCurrentStoryIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [message, setMessage] = useState('');
  const progress = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();
  const [showMenu, setShowMenu] = useState(false);
  // const [stories, setFriendsStories] = useState<any>(static_stories);
  const [keylen, setFkeylen] = useState<string[]>(Object.keys(stories));
  // const [friendsStories, setFriendsStories] = useState<any>(stories);

  // PanResponder for swipe down to close
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_: GestureResponderEvent, gestureState: any) => Math.abs(gestureState.dy) > 10,
      onPanResponderMove: (_: GestureResponderEvent, gestureState: any) => {
        if (gestureState.dy > 100) {
          navigation.goBack();
        }
      },
    })
  ).current;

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
  }, [currentUserIdx, currentStoryIdx, isPaused, showMenu]);

  // useEffect(() => {
  //   const fetchFriendsStories = async () => { 
  //     try {
  //       const data = await getFriendsStory();
        
  //       setFriendsStories(data.data[0]);
  //       const x: string[] = Object.keys(data.data[0]);
  //       setFkeylen({...keylen, ...x});
  //     } catch (error) {
  //       // Optionally handle error
  //       console.error('Failed to fetch friends stories:', error);
  //     }
  //   };
  //   fetchFriendsStories();
  // }, []);

  // Pause when menu is open
  useEffect(() => {
    if (showMenu) setIsPaused(true);
    else setIsPaused(false);
    // console.log("currentUserInfo", currentUserInfo);
    
  }, [showMenu]);

  // Pause on long press
  const handleLongPress = () => setIsPaused(true);
  const handlePressOut = () => setIsPaused(false);

  // Navigation logic for next story/user
  const handleNext = () => {
    if (currentStoryIdx < userStories.length - 1) {
      // Move to next story of current user
      setCurrentStoryIdx(currentStoryIdx + 1);
    } else if (currentUserIdx < keylen.length - 1) {
      // Move to first story of next user
      setCurrentUserIdx(currentUserIdx + 1);
      setCurrentStoryIdx(0);
    } else {
      // No more stories, go back
      navigation.goBack();
    }
  };

  // Navigation logic for previous story/user
  const handlePrev = () => {
    if (currentStoryIdx > 0) {
      // Move to previous story of current user
      setCurrentStoryIdx(currentStoryIdx - 1);
    } else if (currentUserIdx > 0) {
      // Move to last story of previous user
      const prevUser = keylen[currentUserIdx - 1];
      setCurrentUserIdx(currentUserIdx - 1);
      setCurrentStoryIdx(stories[prevUser]?.length - 1 || 0);
    }
  };

  // Get the current story and user info
  const user = keylen[currentUserIdx];
  const userStories = stories[user] || [];
  
  // Convert API story format to Story format for display
  const currentApiStory = userStories[currentStoryIdx];
  const current: Story = currentApiStory ? {
    id: currentApiStory.id,
    type: 'image',
    source: { uri: currentApiStory.media || '' },
    time: '1h ago',
    music: 'Music Details (Running)',
  } : {
    id: '1',
    type: 'image',
    source: { uri: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308' },
    time: '1h ago',
    music: 'Music Details (Running)',
  };
  
  const currentUserInfo = userStories[0] || userInfo.User1;
  // console.log("currentUserInfo :", currentUserInfo);
  
  // const currentUserInfo = userInfo[user] || userInfo.User1;

  // Calculate total number of progress bars (only current user's stories)
  const progressBars = userStories.map((_: ApiStory, idx: number) => ({ user, idx }));
  // Find the index of the current story within the current user's stories
  const flatCurrentIdx = currentStoryIdx;

  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#000' }}>
      {/* Progress Bars */}
      <View style={styles.progressBarRow}>
        {progressBars.map((bar: { user: string; idx: number }, idx: number) => (
          <View key={idx} style={styles.progressBarBg}>
            {idx === flatCurrentIdx ? (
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
                  idx < flatCurrentIdx && { width: '100%' },
                  idx > flatCurrentIdx && { width: '0%' },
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
        style={styles.imageWrapper}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity style={styles.leftZone} onPress={handlePrev} onLongPress={handleLongPress} onPressOut={handlePressOut} />
        {current.type === 'image' ? (
          <Image source={current.source} style={styles.storyImage} resizeMode="cover" />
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
        <Image source={{uri: currentUserInfo.profile_picture}} style={styles.avatar} />
        <View style={{ flex: 1, marginLeft: 8 }}>
          <Text style={styles.username}>{currentUserInfo.username} <Text style={styles.time}>({current.time})</Text></Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
            <Ionicons name="musical-notes" size={13} color="#fff" style={{ marginRight: 4 }} />
            <Text style={styles.music}>{current.music}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => setIsMuted(!isMuted)} style={{ marginRight: 10 }}>
          <Ionicons name={isMuted ? 'volume-mute' : 'volume-high'} size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={{ marginRight: 10 }} onPress={(e: GestureResponderEvent) => { e.stopPropagation && e.stopPropagation(); setShowMenu(!showMenu); }}>
          <Ionicons name="chevron-down" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="close" size={22} color="#fff" onPress={() => navigation.goBack()} />
        </TouchableOpacity>
        {/* Dropdown Menu */}
        {showMenu && (
          <View style={styles.menuPopup} pointerEvents="box-none">
            {menuOptions.map((option, idx) => (
              <TouchableOpacity key={option.label} style={styles.menuOption} onPress={(e: GestureResponderEvent) => { e.stopPropagation && e.stopPropagation(); setShowMenu(false); }}>
                <Ionicons name={option.icon} size={20} color="#fff" style={{ marginRight: 12 }} />
                <Text style={styles.menuLabel}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Bottom Bar: Message & Reactions */}
      <View style={styles.bottomBar}>
        <Ionicons name="happy-outline" size={24} color="#fff" style={{ marginHorizontal: 8 }} />
        <TextInput
          style={styles.input}
          placeholder="Type your message"
          placeholderTextColor="#ccc"
          selectionColor="#fff"
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity>
          <Ionicons name="send" size={24} color="#fff" style={{ marginHorizontal: 8 }} />
        </TouchableOpacity>
        {/* <TouchableOpacity onPress={toggleLike}>
          <Ionicons
            name={true ? 'heart' : 'heart-outline'}
            size={24}
            color={liked ? 'red' : '#fff'}
            style={{ marginHorizontal: 8 }}
          />
        </TouchableOpacity> */}
        <TouchableOpacity onPress={toggleLike}>
          <Ionicons
            name={liked ? 'heart' : 'heart-outline'}
            size={24}
            color={liked ? 'red' : '#fff'}
            style={{ marginHorizontal: 8 }}
          />
        </TouchableOpacity>
    </View>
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
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyImage: {
    width: '100%',
    height: '100%',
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
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  time: {
    color: '#fff',
    fontWeight: 'normal',
    fontSize: 12,
  },
  music: {
    color: '#fff',
    fontSize: 13,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30,30,30,0.5)',
    borderRadius: 24,
    marginHorizontal: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    paddingHorizontal: 10,
    backgroundColor: 'transparent',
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
});

export default OtherStoryViewer;