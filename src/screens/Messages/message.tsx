import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  Modal,
  Dimensions,
  Animated,
  Alert
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { getUsersList } from '../../services/chatService';
import PasswordModal from '../../components/PasswordModal';
import { Swipeable } from 'react-native-gesture-handler';
// import gamerImg from '../../assests/images/msg_lock_icon.png';

const TABS = ['All', 'Unread', 'My Spot', 'Message Request'];

const MOCK_MESSAGES = [
  {
    _id: 'c213c3f1-8f0e-45ee-9f8b-910f8c71c0d1',
    username: 'Zayner Josiah',
    profile_picture: 'https://images.unsplash.com/photo-1750712406219-549c4ba27210?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    // message: 'Hi Zayn!',
    // time: '9.56 AM',
    // unread: true,
    // online: true,
  },
  {
    _id: '2',
    username: 'Josiah Zayner',
    profile_picture: 'https://cdn.pixabay.com/photo/2017/06/15/03/34/child-2403981_1280.jpg',
    // message: 'Hi there!',
    // time: '9.56 AM',
    // unread: true,
    // online: true,
  }
];

interface MessageScreenProps {
  navigation: any;
}

const MessageScreen: React.FC<MessageScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState('All');
  const [tabWidths, setTabWidths] = useState<Record<string, number>>({});
  const [messages, setMessages] = useState<any[]>(MOCK_MESSAGES);

  const handleTabTextLayout = (tab: string, event: { nativeEvent: { layout: { width: number } } }) => {
    const width = event.nativeEvent.layout.width;
    setTabWidths(prev => ({ ...prev, [tab]: width }));
  };
  const fetchUsers = async () => {
    try {
      const response = await getUsersList();
      const res = response.data;
      setMessages([...res.data, ...MOCK_MESSAGES]);
    } catch (error) {
      console.log('Failed to fetch users:', error);
      // Optionally, show an alert to the user:
      // Alert.alert('Error', 'Failed to fetch users. Please try again later.');
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  const handleMessagePress = (item: any) => {
    navigation.navigate('ChatDetailScreen', {
      user: {
        user_id: item._id,
        username: item.username,
        profile_picture: item.profile_picture,
        // online: item.online,
      }
    });
  };

  const filteredMessages = selectedTab === 'All'
    ? messages
    : selectedTab === 'Unread'
    ? messages.filter(m => m.unread)
    : messages; // For demo, only filter Unread

  const swipeableRowRefs = useRef<any>({});
  const [openRowKey, setOpenRowKey] = useState<string | null>(null);

  const renderRightActions = (progress: any, dragX: any, item: any) => (
    <View style={{
      flexDirection: 'row',
      height: '100%',
      backgroundColor: '#F7F7F7',
      alignItems: 'center',
      borderTopRightRadius: 12,
      borderBottomRightRadius: 12,
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowOffset: { width: -2, height: 0 },
      shadowRadius: 4,
      elevation: 2,
      width: 120, // ensures all three 40px buttons are fully visible
    }}>
      <TouchableOpacity style={{ width: 40, alignItems: 'center', justifyContent: 'center', marginHorizontal: 2 }}>
        <Ionicons name="notifications-off-outline" size={22} color="#555" />
      </TouchableOpacity>
      <TouchableOpacity style={{ width: 40, alignItems: 'center', justifyContent: 'center', marginHorizontal: 2 }}>
        <Ionicons name="lock-closed-outline" size={22} color="#555" />
      </TouchableOpacity>
      <TouchableOpacity style={{ width: 40, alignItems: 'center', justifyContent: 'center', marginHorizontal: 2 }}>
        <Ionicons name="trash-outline" size={22} color="#D32F2F" />
      </TouchableOpacity>
    </View>
  );

  const renderItem = ({ item }: any) => (
    <Swipeable
      ref={ref => {
        if (ref && item._id) swipeableRowRefs.current[item._id] = ref;
      }}
      renderRightActions={(progress, dragX) => renderRightActions(progress, dragX, item)}
      friction={5}
      rightThreshold={1}
      overshootRight={false}
      onSwipeableOpen={() => {
        if (openRowKey && openRowKey !== item._id && swipeableRowRefs.current[openRowKey]) {
          swipeableRowRefs.current[openRowKey].close();
        }
        setOpenRowKey(item._id);
      }}
      onSwipeableClose={() => {
        if (openRowKey === item._id) setOpenRowKey(null);
      }}
    >
      <TouchableOpacity 
        style={styles.messageRow}
        onPress={() => handleMessagePress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.avatarWrapper}>
          <Image source={{ uri: item.profile_picture || "https://randomuser.me/api/portraits/men/32.jpg"}} style={styles.avatar} />
          {item.online && <View style={styles.onlineDot} />}
        </View>
        <View style={styles.messageContent}>
          <Text style={[styles.name, item.unread && styles.bold]}>{item.username}</Text>
          {/* <Text style={[styles.lastMessage, item.unread && styles.bold]}>{item.message}</Text> */}
        </View>
        {/* <Text style={styles.time}>{item.time}</Text> */}
      </TouchableOpacity>
    </Swipeable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'Home_feed' })}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>

        <View style={styles.searchInputContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Find Special One"
            placeholderTextColor="#BDBDBD"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <TouchableOpacity style={styles.headerIcon} onPress={()=>navigation.navigate('MySpotScreen')}>
          {/* <Ionicons name="lock-closed" size={22} color="#000" /> */}
          <Image source={require('../../assests/images/edit_pencil.png')} style={styles.headerIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerIcon} onPress={() => setShowPasswordModal(true)}>
          {/* <Ionicons name="lock-closed" size={22} color="#000" /> */}
          <Image source={require('../../assests/images/golden_lock.png')} style={styles.headerIcon} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="chevron-down" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabsContainer}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab}
            style={styles.tab}
            onPress={() => setSelectedTab(tab)}
          >
            <Text
              style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}
              onLayout={event => handleTabTextLayout(tab, event)}
            >
              {tab}
            </Text>
            {selectedTab === tab && (
              <View
                style={[
                  styles.tabUnderline,
                  tabWidths[tab] ? { width: tabWidths[tab] } : { width: 28 }
                ]}
              />
            )}
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredMessages}
        keyExtractor={item => item._id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      {/* <PasswordModal visible={showPasswordModal} onClose={() => setShowPasswordModal(false)} /> */}
      <PasswordModal visible={showPasswordModal} onClose={() => setShowPasswordModal(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginTop: 20
  },
  searchInputContainer: {
    flex: 1,
    marginHorizontal: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingHorizontal: 10
  },
  searchInput: {
    height: 40
  },
  headerIcon: {
    marginLeft: 4,
    fontWeight: 'bold',
    // width: 30,
    // height: 30
  },
  tabsContainer: {
    flexDirection: 'row',
    marginTop: 10,
    paddingHorizontal: 15
  },
  tab: {
    marginRight: 25,
    paddingVertical: 5,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent'
  },
  tabText: {
    fontSize: 16,
    color: '#333'
  },
  tabTextActive: {
    color: '#7C3AED',
    fontWeight: 'bold'
  },
  tabUnderline: {
    marginTop: 4,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#7C3AED',
    alignSelf: 'center',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 80
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0'
  },
  avatarWrapper: {
    marginRight: 12,
    position: 'relative'
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#7C3AED'
  },
  onlineDot: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4ADE80',
    borderWidth: 2,
    borderColor: '#fff'
  },
  messageContent: {
    flex: 1
  },
  name: {
    fontSize: 15,
    color: '#222'
  },
  lastMessage: {
    fontSize: 14,
    color: '#222',
    marginTop: 2
  },
  bold: {
    fontWeight: 'bold'
  },
  time: {
    fontSize: 13,
    color: '#BDBDBD',
    marginLeft: 8,
    alignSelf: 'flex-start'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end'
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20
  },
  dragHandle: {
    width: 50,
    height: 5,
    backgroundColor: '#ccc',
    alignSelf: 'center',
    borderRadius: 5,
    marginBottom: 10
  },
  modalContent: {
    alignItems: 'center'
  },
  lockIcon: {
    width: 80,
    height: 80,
    marginBottom: 20
  },
  createPasswordButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#000',
    borderRadius: 10
  },
  createPasswordText: {
    color: '#fff'
  },
});

export default MessageScreen;