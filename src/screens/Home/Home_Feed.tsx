import React, { useCallback, useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Modal,
  TextInput,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFocusEffect, useRoute, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import axios from 'axios';
import LinearGradient from 'react-native-linear-gradient';
import PostUploadScreen from '../Post/PostUploadScreen';
import { getUser } from '../../utils/storage';
import { followUnfollowUser, getFriendsStory, getMediaFeed, getOwnStory, likeOrUnlikePost } from '../../services/PostAndFeedService';
import Feed_media from '../../components/Feed_media';

const { width } = Dimensions.get('window');

const dummyStories = [{
  "1":[{
    id: '134',
    // name: 'My Story',
    image: { uri: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/one.png' },
    media: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/one.png',
    }],
  // "2":[{
  //   id: '134',
  //   // name: 'My Story',
  //   image: { uri: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/one.png' },
  //   media: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/one.png',
  //   }],
}
];
// {
//   id: '3',
//   name: 'User2',
//   image: { uri: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/Rectangle+41869+(1).png' },
// },
// {
//   id: '4',
//   name: 'User1',
//   image: { uri: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/one.png' },
// },
// {
//   id: '5',
//   name: 'User2',
//   image: { uri: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/Rectangle+41869.png' },
// },
// {
//   id: '6',
//   name: 'User1',
//   image: { uri: 'https://skisho-media.s3.ap-south-1.amazonaws.com/story_media/1749231935' },
// },
// {
//   id: '7',
//   name: 'User2',
//   image: { uri: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/Rectangle+41869+(1).png' },
// },

const STATIC_FEED = [
  {
    id: 'post1',
    post_id: 'post1',
    username: 'Designers World',
    profile_picture:'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/Frame+313375.png',
    url: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/image+23.png',
    location: 'Chennai, Tamil Nadu',
    caption: 'Waking up before the sun gives you a head start, allowing you to prepare and take control of your day.',
    likes: 124,
    music: 'Evanda unaku custody',
    created_at: '19 Apr 2025',
    user_id: "ab90132e-4105-46ae-89d5-0d58f04eaca1"
  },
  {
    id: 'post2',
    post_id: 'post2',
    username: 'Designers World',
    profile_picture: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/Frame+313375.png',
    url: 'https://skisho-media.s3.ap-south-1.amazonaws.com/supporting-images/image+23+(1).png',
    location: 'Chennai, Tamil Nadu',
    caption: 'Waking up before the sun gives you a head start, allowing you to prepare and take control of your day',
    likes: 124,
    music: '',
    created_at: '19 Apr 2025',
    user_id: "ab90132e-4105-46ae-89d5-0d58f04eaca1"
  }
];

// Dummy comments array for demonstration (replace with API data later)
const dummyComments = [
  {
    id: '1',
    user: {
      name: 'John Doe',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    time: '2 mins',
    text: 'Pain itself is important, the elite of society to any extent, pure is the obstacle. Pain itself is important to any extent, pure is the obstacle.',
    likes: 15,
    replies: 6,
  },
  // Add more dummy comments as needed
];

interface StoryItem {
  id: string;
  name?: string;
  image?: any;
  media?: string;
  isOwn?: boolean;
  story_id?: string;
  user_id?: string;
  media_type?: string;
  created_at?: string;
  expires_at?: string;
  views?: any[];
  likes?: any[];
  comments?: any[];
}

interface StoriesData {
  [key: string]: StoryItem[];
}

interface FeedItem {
  id: string;
  post_id: string;
  url: any;
  name: string;
  username: string;
  profile_picture: any;
  profileImage: any;
  location: string;
  caption: string;
  likes: number;
  music: string;
  created_at: string;
  is_liked: boolean;
  follow_status: boolean;
  likes_count: boolean;
  user_id: string;
}

const NotificationBadge = ({ count }: { count: number }) => (
  <View style={{
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#9223A9',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    zIndex: 2,
  }}>
    <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>{count}</Text>
  </View>
);

// CommentItem component
const CommentItem = ({ comment }: { comment: typeof dummyComments[0] }) => (
  <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 18 }}>
    <Image
      source={{ uri: comment.user.avatar }}
      style={{ width: 40, height: 40, borderRadius: 20, marginRight: 12 }}
    />
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
        <Text style={{ fontWeight: 'bold', color: '#222', fontSize: 15 }}>{comment.user.name}</Text>
        <Text style={{ color: '#888', fontSize: 13, marginLeft: 8 }}>{comment.time}</Text>
      </View>
      <Text style={{ color: '#222', fontSize: 15, marginBottom: 8 }}>{comment.text}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginRight: 18 }}>
          <Ionicons name="thumbs-up-outline" size={18} color="#888" />
          <Text style={{ color: '#888', fontSize: 13, marginLeft: 4 }}>{comment.likes} Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="chatbubble-ellipses-outline" size={18} color="#888" />
          <Text style={{ color: '#888', fontSize: 13, marginLeft: 4 }}>{comment.replies} Replies</Text>
        </TouchableOpacity>
      </View>
    </View>
    <TouchableOpacity style={{ marginLeft: 8 }}>
      <Ionicons name="ellipsis-horizontal" size={20} color="#888" />
    </TouchableOpacity>
  </View>
);

const Home_feed = () => {
  const navigation = useNavigation() as any;
  const [Apiresponse, setapiresponse] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [showDropdown, setShowDropdown] = useState<string | null>(null);
  
  const openModal = () => {
    setIsModalVisible(true);
  };

  const toggleDropdown = (postId: string) => {
    setShowDropdown(showDropdown === postId ? null : postId);
  };

  const handleMenuAction = (action: string, item: any) => {
    console.log(`Menu action: ${action} for post:`, item.id);
    setShowDropdown(null);
    
    switch (action) {
      case 'add_to_story':
        // Handle add to story action
        console.log('Adding post to story:', item.id);
        break;
      case 'download':
        // Handle download action
        console.log('Downloading post:', item.id);
        break;
      case 'recreate':
        // Handle recreate action
        console.log('Recreating post:', item.id);
        break;
      case 'report_user':
        // Handle report user action
        console.log('Reporting user for post:', item.id);
        break;
      default:
        break;
    }
  };

  // Close dropdown when tapping outside
  useEffect(() => {
    const handleOutsideClick = () => {
      if (showDropdown) {
        setShowDropdown(null);
      }
    };

    // Add event listener for outside clicks
    const subscription = navigation.addListener('blur', handleOutsideClick);
    
    return () => {
      subscription();
    };
  }, [showDropdown, navigation]);

  const [dummyFeed, setdummyFeed] = useState<any[]>(STATIC_FEED);
  const fetchFeed = async () => {
    const feed = await getMediaFeed();
    const res = feed.data
    // const feed = res;
    // console.log('feed : --> ', res);
    
    // Ensure API data has unique IDs and proper structure
    let liked_list: string[] = [];
    const feedWithIds = res.map((item: any, index: number) => {
      if (item.is_liked) {
        liked_list.push(item.post_id);
      }
      return {
        ...item,
        id: item.post_id || `api-${index}`,
        // post_id: item.post_id || `api-${index}`,
      };
    });

    // console.log("feedWithIds :", feedWithIds);
    
    setLikedPosts(liked_list)
    // setdummyFeed([...STATIC_FEED, ...feedWithIds]);
    if (feedWithIds){
      setdummyFeed(feedWithIds);
    }

  };

  const [currentUser, setCurrentUser] = useState<any>(null);
  const loadCurrentUser = async () => {
    try {
      const userId = await getUser('user_id');
      // console.log("userId :", userId);
      setCurrentUser({ user_id: userId });
      console.log('👤 Current user loaded:', userId);
    } catch (error) {
      console.error('❌ Error loading current user:', error);
    }
  };

  const handle_like_or_unlike = (item: any) => {
  setLikedPosts(prev => {
    const wasLiked = prev.includes(item.id);
    const action = wasLiked ? 'unlike' : 'like'
    const newLikedPosts = wasLiked
      ? prev.filter(id => id !== item.id)
      : [...prev, item.id];

    // Optimistically update the feed's likes_count
    setdummyFeed(feedPrev =>
      feedPrev.map(feedItem =>
        feedItem.id === item.id
          ? {
              ...feedItem,
              likes_count: wasLiked
                ? (feedItem.likes_count || 0) - 1
                : (feedItem.likes_count || 0) + 1,
              is_liked: !wasLiked,
            }
          : feedItem
      )
    );
    // Optimistically update the state
    // Call the API
    
    likeOrUnlikePost(item.id, action)
      .catch(error => {
        // If error, revert the state
        setLikedPosts(prevLikedPosts => prev);
      });
      // console.log("working...");
      
    return newLikedPosts;
  });
};

  const [stories, setFriendsStories] = useState<StoriesData>(dummyStories[0]);
  const [ownStories, setOwnStories] = useState<any[]>([]);

  const getOwnStory_fun = async () => { 
    try {
      const data = await getOwnStory();
      const res = data.data

      if (res && res.data) {
        setOwnStories(res.data);
      }
    } catch (error:any) {
      console.log('Failed to fetch own stories:', error);
      if (error.response?.status === 404) {
        console.log('No stories found, returning empty array');
        return { data: [] };
      }
    }
  };
  const fetchFriendsStories = async () => { 
    try {
      const data = await getFriendsStory();
      const res = data.data
      setFriendsStories({...stories, ...res?.data[0]});
    } catch (error) {
      console.log('Failed to fetch friends stories: -----> ', error);
    }
  };
  
  useEffect(() => {
    fetchFeed();
    fetchFriendsStories();
    getOwnStory_fun();
    loadCurrentUser();
    // console.log("currentUser :", currentUser);
    
  }, []);


  // useFocusEffect(
  //   useCallback(() => {
  //     const fetchData = async () => {
  //       try {
  //         const response = await axios.get('https://skisho.nithi.xyz/ping');
  //         console.log('API Response:', response.data);
  //         setapiresponse(response.data);
  //       } catch (error) {
  //         console.error('API Error:', "error");
  //       }
  //     };

  //     fetchData();
  //   }, [])
  // );
  const [openCommentsPostId, setOpenCommentsPostId] = useState<string | null>(null);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [bookmarkedPosts, setBookmarkedPosts] = useState<string[]>([]);
  const renderStoryItem = ({ item }: { item: StoryItem }) => (
    <View style={styles.storyContainer}>
      <TouchableOpacity onPress={() => navigation.navigate('OthersStoryViewer')}>
        <View style={styles.storyOuterBorder}>
            <Image source={item.image} style={styles.storyImage} />
            {/* {item.isOwn && (
              <View style={styles.plusIconContainer}>
                <Ionicons name="add-circle" size={22} color="#6223A9" style={{ backgroundColor: '#fff', borderRadius: 11 }} />
              </View>
            )} */}
        </View>
      </TouchableOpacity>
    </View>
  );
  const handle_follow_action = async (item: any) => {
    try {
      const action = item?.follow_status === true ? "unfollow" : "follow";
      const user_id = item.user_id;

      // Optimistically update the feed
      setdummyFeed(feedPrev =>
        feedPrev.map(feedItem =>
          feedItem.user_id === user_id
            ? {
                ...feedItem,
                follow_status: !item?.follow_status
              }
            : feedItem
        )
      );

      // Call the API
      await followUnfollowUser(user_id, action);
    } catch (error: any) {
      // If error, revert the state
      setdummyFeed(feedPrev =>
        feedPrev.map(feedItem =>
          feedItem.user_id === item.user_id
            ? {
                ...feedItem,
                follow_status: item?.follow_status // revert to original
              }
            : feedItem
        )
      );
      // console.log(error?.response?.data?.message);
    }
  }

  const renderFeedItem = ({ item }: { item: FeedItem }) => (
    <TouchableOpacity 
      style={styles.feedContainer} 
      activeOpacity={1}
      onPress={() => {
        if (showDropdown === item.id) {
          setShowDropdown(null);
        }
      }}
    >
      <View style={styles.feedHeader}>
        <TouchableOpacity
          onPress={() => {
            if (currentUser.user_id !== item.user_id) {
              navigation.navigate('ViewProfile', { user: item });
            }else{
              navigation.navigate('Main', { screen: 'ProfileScreen' });
            }
          }}
          activeOpacity={0.7}
        >
          <Image source={{uri : item.profile_picture}} style={styles.feedProfileImage} />
        </TouchableOpacity>
        <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => {
              if (currentUser.user_id !== item.user_id) {
                navigation.navigate('ViewProfile', { user: item });
              }else{
                navigation.navigate('Main', { screen: 'ProfileScreen' });
              }
            }}
            activeOpacity={0.7}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.feedName}>{item.username}</Text>
              <Image source={require('../../assests/images/verifytick.png')} style={styles.verifyTick} />
            </View>
            <Text style={styles.feedLocation}>{item.location}</Text>
          </TouchableOpacity>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {item.follow_status == false ? (
          <TouchableOpacity style={styles.followRow} onPress={()=>handle_follow_action(item)}>
            <Ionicons name="person-add" size={20} color="#000" />
            <Text style={styles.followRowText}>Follow</Text>
          </TouchableOpacity>
          ):
          (
            <TouchableOpacity style={styles.followRow}>
              <Text style={styles.followRowText}>Following</Text>
            </TouchableOpacity>
            )
          
          }
          <TouchableOpacity 
            onPress={(e) => {
              e.stopPropagation();
              toggleDropdown(item.id);
            }}
          >
            <Ionicons name="chevron-down-outline" size={22} color="#000" style={{ marginLeft: 10 }} />
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Dropdown Menu */}
      {showDropdown === item.id && (
        <View style={styles.dropdownWrapper}>
          <LinearGradient
            colors={['#7B2FF7', '#F107A3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.dropdownContainer}
          >
            <TouchableOpacity
              style={styles.menuItem}
              onPress={(e) => {
                e.stopPropagation();
                handleMenuAction('add_to_story', item);
              }}
            >
              <Ionicons name="add-circle-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Add to story</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.menuItem}
              onPress={(e) => {
                e.stopPropagation();
                handleMenuAction('download', item);
              }}
            >
              <Ionicons name="download-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Download</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.menuItem}
              onPress={(e) => {
                e.stopPropagation();
                handleMenuAction('recreate', item);
              }}
            >
              <Ionicons name="refresh-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Recreate</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.menuItem}
              onPress={(e) => {
                e.stopPropagation();
                handleMenuAction('report_user', item);
              }}
            >
              <Ionicons name="chatbubble-ellipses-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Report User</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      )}
      
      <Image source={{ uri: item.url }} style={styles.feedImage} />
      <View style={styles.songDateRow}>
        <Text style={styles.postedDate}>Posted 19 hours ago</Text>
        <View style={{ flex: 1 }} />
        <Ionicons name="musical-notes" size={14} style={{ marginRight: 2 }} />
        <Text style={styles.songName}>{item.music}</Text>
      </View>
      <Text style={styles.feedDescription}>
        {item.caption}
      </Text>
      <View style={styles.divider} />
      <View style={styles.actionButtons}>
        <View style={styles.actionWithCount}>
          <TouchableOpacity
            onPress={() => {
              handle_like_or_unlike(item)
              
            }}
            style={{ flexDirection: 'row', alignItems: 'center' }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              // name={item.is_liked ? "heart" : "heart-outline"}
              name={likedPosts.includes(item.id) ? "heart" : "heart-outline"}
              size={22}
              // color={item.is_liked ? "#9223A9" : "#222"}
              color={likedPosts.includes(item.id) ? "#9223A9" : "#222"}

            />
            <Text style={[
              styles.actionCount,
              likedPosts.includes(item.id) && { color: "#9223A9", fontWeight: "bold" }
            ]}>
              {item.likes_count}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.actionWithCount}>
          <TouchableOpacity
            onPress={() => setOpenCommentsPostId(openCommentsPostId === item.id ? null : item.id)}
            style={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <Ionicons name="chatbubble-ellipses-outline" size={22} color="#222" />
            <Text style={styles.actionCount}>200</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.actionWithCount}>
          <Image source={require('../../assests/images/Share.png')} style={{ width: 22, height: 22}} />
          <Text style={styles.actionCount}>200</Text>
        </View>
        <View style={styles.actionWithCount}>
          <Image source={require('../../assests/images/Add_Category.png')} style={{ width: 22, height: 22}} />
        </View>
        <View style={{ marginLeft: 'auto' }}>
          <TouchableOpacity
            onPress={() => {
              setBookmarkedPosts(prev =>
                prev.includes(item.id)
                  ? prev.filter(id => id !== item.id)
                  : [...prev, item.id]
              );
            }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Image
              source={
                bookmarkedPosts.includes(item.id)
                  ? require('../../assests/images/Bookmark.png')
                  : require('../../assests/images/Bookmark_outline.png')
              }
              style={{ width: 22, height: 22 }}
            />
          </TouchableOpacity>
        </View>
      </View>
      {openCommentsPostId === item.id && (
        <View
          style={{
            backgroundColor: '#fff',
            borderBottomLeftRadius: 14,
            borderBottomRightRadius: 14,
            borderTopWidth: 1,
            borderTopColor: '#eee',
            paddingHorizontal: 12,
            paddingTop: 12,
            paddingBottom: 8,
          }}
        >
          {/* Header */}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <TouchableOpacity onPress={() => setOpenCommentsPostId(null)} style={{ padding: 4, marginRight: 8 }}>
              <Ionicons name="arrow-back" size={22} color="#222" />
            </TouchableOpacity>
            <Text style={{ fontWeight: 'bold', fontSize: 18, color: '#222', flex: 1 }}>Comments</Text>
            <TouchableOpacity style={{ padding: 4 }}>
              <Ionicons name="ellipsis-horizontal" size={22} color="#888" />
            </TouchableOpacity>
          </View>
          {/* Comments List */}
          <View style={{ maxHeight: 180 }}>
            {dummyComments.map(comment => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </View>
          {/* Input Bar */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 8,
              backgroundColor: '#F8F9FB',
              borderRadius: 22,
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderWidth: 1,
              borderColor: '#eee',
            }}
          >
            <Image
              source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }}
              style={{ width: 28, height: 28, borderRadius: 14, marginRight: 8 }}
            />
            <TextInput
              placeholder="Add a comment..."
              style={{ flex: 1, fontSize: 15, paddingVertical: 0, color: '#222' }}
              placeholderTextColor="#aaa"
            />
            <TouchableOpacity style={{ marginLeft: 8 }}>
              <Ionicons name="send" size={22} color="#9223A9" />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );

  const handlePostUpload = () => {
    setIsModalVisible(false);
    setTimeout(() => {
      navigation.navigate('PostUploadScreen');
    }, 300);
  };

  const handleStoryUpload = () => {
    setIsModalVisible(false);
    setTimeout(() => {
      navigation.navigate('StoryScreen');
    }, 300);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>SKISHO</Text>
        <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconContainer} onPress={()=>navigation.navigate('SearchAll')}>
              <Image source={require('../../assests/images/Search.png')} style={styles.headerIcon} />
            </TouchableOpacity>
          <TouchableOpacity style={styles.iconContainer} onPress={openModal}>
            <Image source={require('../../assests/images/Vector.png')} style={styles.headerIcon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconContainer} onPress={()=> navigation.navigate('NotificationData')}>
            <Image source={require('../../assests/images/Notification.png')} style={styles.headerIcon} />
            <NotificationBadge count={12} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content + Bottom Nav Wrapper */}
      <View style={styles.contentWithNav}>
        {/* Scrollable Content */}
        <FlatList
          ListHeaderComponent={() => (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.storiesContainer}
            >
              {/* Own Story */}
              <View style={styles.storyContainer}>
                <TouchableOpacity onPress={() => {
                  if (ownStories.length > 0) {
                    navigation.navigate('StoryViewer', { stories: ownStories });
                  } else {
                    navigation.navigate('StoryScreen');
                  }
                }}>
                  <View style={styles.storyOuterBorder}>
                    {ownStories.length > 0 ? (
                      <Image source={{uri: ownStories[0].media}} style={styles.storyImage} />
                    ) : (
                      <Image source={{uri: "https://randomuser.me/api/portraits/men/32.jpg"}} style={styles.storyImage} />
                    )}
                    {ownStories.length > 1 && (
                      <View style={styles.storyCountBadge}>
                        <Text style={styles.storyCountText}>{ownStories.length}</Text>
                      </View>
                    )}
                    <TouchableOpacity 
                      style={styles.plusIconContainer}
                      onPress={(e) => {
                        e.stopPropagation();
                        navigation.navigate('StoryScreen');
                      }}
                    >
                      <Ionicons name="add-circle" size={22} color="#6223A9" style={{ backgroundColor: '#fff', borderRadius: 11 }} />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              </View>
                {Object.entries(stories).map(([userId, storyArray]) => (
                 <View key={userId} style={styles.storyContainer}>
                   <TouchableOpacity onPress={() => navigation.navigate('OthersStoryViewer', {stories, userId})}>
                     <View style={styles.storyOuterBorder}>
                       <Image source={{uri: storyArray[0].media}} style={styles.storyImage} />
                       {/* <Image source={storyArray[0].image} style={styles.storyImage} /> */}
                       {/* {storyArray.length > 1 && (
                         <View style={styles.storyCountBadge}>
                           <Text style={styles.storyCountText}>{storyArray.length}</Text>
                         </View>
                       )} */}
                     </View>
                   </TouchableOpacity>
                   {/* <Text style={styles.storyName}>{storyArray[0].media}</Text> */}
                   {/* <Text style={styles.storyName}>{storyArray[0].name}</Text> */}
                 </View>
               ))}
            </ScrollView>
          )}
          data={dummyFeed}
          renderItem={renderFeedItem}
          keyExtractor={(item, index) => `${item.post_id || item.id}-${index}`}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 70 }} // make space for bottom nav
        />
      </View>
      <Feed_media isModalVisible={isModalVisible} setIsModalVisible={setIsModalVisible} />
    </View>
  );
};

// type FeedMediaProps = {
//   isModalVisible: boolean;
//   setIsModalVisible: (visible: boolean) => void;
//   handleStoryUpload: () => void;
//   handlePostUpload: () => void;
// };

// const Feed_media1 = ({isModalVisible, setIsModalVisible, handleStoryUpload, handlePostUpload}:FeedMediaProps) =>{
//   return(
//     <Modal
//         visible={isModalVisible}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setIsModalVisible(false)}
//       >
//         <View style={{ flex: 1, justifyContent: 'flex-end' }}>
//           {/* Touchable area to close modal when tapping outside */}
//           <TouchableOpacity
//             style={{ flex: 1 }}
//             activeOpacity={1}
//             onPress={() => setIsModalVisible(false)}
//           />
//           <View style={{ borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: 'hidden', backgroundColor: 'white', padding: 0, minHeight: 300 }}>
//             <LinearGradient
//               colors={['#7B2FF2', '#F357A8']}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 1 }}
//               style={{ flex: 1, padding: 24, minHeight: 400, justifyContent: 'center' }}
//             >
//               <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
//                 {/* Story */}
//                 <TouchableOpacity 
//                   style={styles.sliderButton}
//                   onPress={handleStoryUpload}
//                 >
//                   <Ionicons name="add-circle-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
//                   <Text style={styles.sliderButtonText}>Story</Text>
//                 </TouchableOpacity>
//                 {/* Post */}
//                 <TouchableOpacity 
//                   style={styles.sliderButton}  
//                   onPress={handlePostUpload}
//                 >
//                   <Ionicons name="document-text-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
//                   <Text style={styles.sliderButtonText}>Post</Text>
//                 </TouchableOpacity>
//                 {/* Live */}
//                 <TouchableOpacity style={styles.sliderButton}>
//                   <Ionicons name="tv-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
//                   <Text style={styles.sliderButtonText}>Live</Text>
//                 </TouchableOpacity>
//                 {/* Drafts */}
//                 <TouchableOpacity style={styles.sliderButton}>
//                   <Ionicons name="image-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
//                   <Text style={styles.sliderButtonText}>Drafts</Text>
//                 </TouchableOpacity>
//               </View>
//               <TouchableOpacity onPress={() => setIsModalVisible(false)} style={{ alignSelf: 'center', marginTop: 20 }}>
//                 <Text style={{ color: '#fff', fontSize: 18 }}>Close</Text>
//               </TouchableOpacity>
//             </LinearGradient>
//           </View>
//         </View>
//       </Modal>
//   )
// }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 0,
  },
  contentWithNav: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#F4F4F4',
    paddingHorizontal: 0,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 900,
    flex: 1,
    color: '#000',
    letterSpacing: 1.5,
    fontFamily: 'cursive',
    // fontFamily: 'Avenir-Regular',
  },
  headerIcons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 18,
  },
  storiesContainer: {
    paddingVertical: 12,
    paddingLeft: 12,
    backgroundColor: '#fff',
  },
  storyContainer: {
    alignItems: 'center',
    marginRight: 5,
    // width: 70,
  },
  storyOuterBorder: {
    borderWidth: 3,
    borderColor: '#FF9800',
    borderRadius: 28,
    marginBottom: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyInnerBorder: {
    borderWidth: 3,
    borderColor: '#fff',
    borderRadius: 34,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyImage: {
    width: 75,
    height: 75,
    borderRadius: 30,
  },
  plusIconContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    zIndex: 2,
  },
  storyName: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
    color: '#222',
    fontWeight: '500',
  },
  feedContainer: {
    marginBottom: 25,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 0,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 0.5,
    borderColor: '#eee',
  },
  feedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingBottom: 0,
  },
  feedProfileImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#fff',
  },
  feedName: {
    fontWeight: 'bold',
    color: '#000',
    fontSize: 15,
  },
  feedLocation: {
    fontSize: 12,
    color: '#777',
    marginTop: 1,
  },
  followRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 0,
    paddingVertical: 0,
    backgroundColor: 'transparent',
    borderWidth: 0,
    marginRight: 4,
  },
  followRowText: {
    color: '#000',
    fontSize: 16,
    marginLeft: 4,
    fontWeight: '400',
  },
  feedImage: {
    width: '100%',
    height: 260,
    borderRadius: 12,
    marginVertical: 10,
  },
  songDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 2,
  },
  postedDate: {
    fontSize: 12,
    color: '#666',
  },
  songName: {
    fontSize: 12,
    marginLeft: 2,
  },
  feedDescription: {
    marginTop: 2,
    fontSize: 14,
    paddingHorizontal: 12,
    marginBottom: 6,
    color: '#222',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginHorizontal: 12,
    marginVertical: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 10,
    paddingTop: 2,
  },
  actionWithCount: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 22,
  },
  actionCount: {
    marginLeft: 4,
    fontSize: 13,
    color: '#222',
    fontWeight: '500',
  },
  verifyTick: {
    width: 33,
    height: 33,
    resizeMode: 'contain',
  },
  iconContainer: {
    position: 'relative',
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerIcon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  // sliderButton: {
  //   width: '47%',
  //   aspectRatio: 1,
  //   backgroundColor: 'rgba(255,255,255,0.08)',
  //   borderRadius: 16,
  //   marginBottom: 18,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
  // sliderButtonText: {
  //   color: '#fff',
  //   fontSize: 20,
  //   fontWeight: '500',
  // },
  storyCountBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#9223A9',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  storyCountText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  dropdownWrapper: {
    position: 'absolute',
    top: 60,
    right: 12,
    zIndex: 1000,
    elevation: 5,
  },
  dropdownContainer: {
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 4,
    minWidth: 180,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  menuText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 12,
  },
  menuDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginVertical: 4,
    marginHorizontal: 8,
  },
});

export default Home_feed;
