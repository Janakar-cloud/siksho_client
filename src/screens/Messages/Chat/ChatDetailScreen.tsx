import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  TouchableWithoutFeedback
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { fetchMessageHistory, sendMessage } from '../../../services/chatService';
import { getUser } from '../../../utils/storage';

// Mock chat messages data - Static messages only
const MOCK_MESSAGES = [
  {
    "media_type": null,
    "media_url": null,
    "message": "hello there",
    "message_id": "6868050d2a8843ac27205de8",
    "receiver_id": "c213c3f1-8f0e-45ee-9f8b-910f8c71c0d0",
    "secret": false,
    "seen": false,
    "sender_id": "fe926f37-01ce-484d-accd-18f9ffaa8805",
    "timestamp": "2025-07-04T16:45:01.342000"
},
{
    "media_type": null,
    "media_url": null,
    "message": "I am here",
    "message_id": "686805167cc0f0f7ce588c5b",
    "receiver_id": "fe926f37-01ce-484d-accd-18f9ffaa8805",
    "secret": false,
    "seen": false,
    "sender_id": "c213c3f1-8f0e-45ee-9f8b-910f8c71c0d0",
    "timestamp": "2025-07-04T16:45:10.975000"
}
];
// {
//   id: '1',
//   text: 'Hi there! How are you doing?',
//   timestamp: '9:56 AM',
//   isOwn: false,
// },
// {
//   id: '2',
//   text: 'I\'m doing great! Thanks for asking. How about you?',
//   timestamp: '9:57 AM',
//   isOwn: true,
// },
// {
//   id: '3',
//   text: 'Pretty good! Just working on some new projects.',
//   timestamp: '9:58 AM',
//   isOwn: false,
// },
// {
//   id: '4',
//   text: 'That sounds exciting! What kind of projects?',
//   timestamp: '9:59 AM',
//   isOwn: true,
// },
// {
//   id: '5',
//   text: 'Mostly mobile app development. I\'m learning React Native.',
//   timestamp: '10:00 AM',
//   isOwn: false,
// },

interface ChatDetailScreenProps {
  route: {
    params?: {
      user: {
        user_id: string;
        username: string;
        profile_picture: string;
        online: boolean;
      };
    };
  };
  navigation: any;
}

const ChatDetailScreen: React.FC<ChatDetailScreenProps> = ({ route, navigation }) => {
  const { user } = route.params || {
    user: {
      user_id: 'c213c3f1-8f0e-45ee-9f8b-910f8c71c0d0',
      username: 'Unknown User',
      profile_picture: 'https://images.unsplash.com/photo-1750712406219-549c4ba27210?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      online: false,
    }
  };

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(MOCK_MESSAGES); // Start with static mock data
  const [sending, setSending] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  // Function to fetch message history
  // const fetchMessageHistory = async (userId: string) => {
  //   try {
  //     console.log('📥 Fetching message history for user:', userId);
  //     // TODO: Implement actual API call to fetch message history
  //     // For now, we're using mock data
  //     // const response = await api.get(`/messages/${userId}`);
  //     // setMessages(response.data);
  //   } catch (error) {
  //     console.error('❌ Error fetching message history:', error);
  //   }
  // };

  const loadCurrentUser = async () => {
    try {
      const userId = await getUser('user_id');
      setCurrentUser({ user_id: userId });
      console.log('👤 Current user loaded:', userId);
    } catch (error) {
      console.error('❌ Error loading current user:', error);
    }
  };

  const handleMenuAction = (action: string) => {
    setShowDropdown(false);
    switch (action) {
      // case 'block':
      //   Alert.alert('Block User', 'Are you sure you want to block this user?');
      //   break;
      // case 'share':
      //   Alert.alert('Share Profile', 'Sharing profile...');
      //   break;
      case 'clear_history':
        Alert.alert(
          'Clear Chat History',
          'Are you sure you want to clear all chat messages? This action cannot be undone.',
          [
            {
              text: 'Cancel',
              style: 'cancel',
            },
            {
              text: 'Clear',
              style: 'destructive',
              onPress: () => setMessages([]),
            },
          ]
        );
        break;
      // case 'mute':
      //   Alert.alert('Mute Chats', 'Chat notifications will be muted for this user.');
      //   break;
      // case 'themes':
      //   Alert.alert('Themes', 'Themes...');
      //   break;
      // case 'block':
      //   Alert.alert('Block User', 'Are you sure you want to block this user?');
      //   break;
    }
  };


  // Fetch message history using the imported service
  const loadMessageHistory = async () => {
    try {
      // console.log('📥 Fetching message history for user:', user.id);
      // const response = await fetchMessageHistory(user.id, 20, 0);
      const response = await fetchMessageHistory(user.user_id, 20, 0);
      const res = response?.data
      // console.log("res -- > ", res);
      
      if (res) {
        setMessages([...messages, ...res.data]);
      }else{
        throw new Error('Failed to fetch message history');
      }
    } catch (error) {
      console.log('🔄 Falling back to mock data');
    }
  };

  // Log when entering the page
  useEffect(() => {
    loadCurrentUser();
    loadMessageHistory();
  }, [user.user_id]);

  const handleSendMessage = async() => {
    if (!message.trim() || sending) return;

    const messageText = message.trim();
    setMessage('');
    setSending(true);
    
    try {
      const response = await sendMessage(user.user_id, messageText);
      
      const dummy_msg = {
        "media_type": null,
        "media_url": null,
        "message": messageText,
        "message_id": Date.now().toString(),
        "receiver_id": user.user_id,
        "secret": false,
        "seen": false,
        "sender_id": currentUser?.user_id, // Use actual user ID from storage
        "timestamp": new Date().toISOString()
      };
      
      setMessages(prev => [...prev, dummy_msg]);
      
      // Scroll to bottom
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
      
    } catch (error) {
      console.error('❌ Error sending message:', error);
      // Optionally show an error message to the user
    } finally {
      setSending(false);
    }


    // Simulate sending delay
    // setTimeout(() => {
    //   const newMessage = {
    //     media_type: null,
    //     media_url: null,
    //     message: messageText,
    //     message_id: Date.now().toString(),
    //     receiver_id: "c213c3f1-8f0e-45ee-9f8b-910f8c71c0d0", // Send to the other person
    //     secret: false,
    //     seen: false,
    //     sender_id: "our-user-id", // Our user ID
    //     timestamp: new Date().toISOString(),
    //   };
      
    //   setMessages(prev => [...prev, newMessage]);
      
    //   // Scroll to bottom
    //   setTimeout(() => {
    //     flatListRef.current?.scrollToEnd({ animated: true });
    //   }, 100);
      
    //   setSending(false);
    // }, 500); // Simulate network delay
  };

  const renderMessage = ({ item }: { item: any }) => {
    // Determine if message is from current user based on receiver_id
    // If receiver_id matches the other user's ID, it's our own message (we sent it to them)
    // If receiver_id matches our ID, it's from the other person (they sent it to us)
    const currentUserId = currentUser?.user_id; // Use actual user ID from storage
    const isOwn = item.sender_id === currentUserId;
    // const isOwn = item.receiver_id !== currentUserId;
    // console.log("item.message", item.message);
    // console.log("currentUserId", currentUserId);
    
    // Format timestamp safely
    let messageTime = "12:00";
    try {
      messageTime = new Date(item.timestamp).toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } catch (error) {
      console.error('Error formatting timestamp:', error);
    }
    
    return (
      <View style={[styles.messageContainer, isOwn ? styles.ownMessage : styles.otherMessage]}>
        <View style={[styles.messageBubble, isOwn ? styles.ownBubble : styles.otherBubble]}>
          <Text style={[styles.messageText, isOwn ? styles.ownMessageText : styles.otherMessageText]}>
            {item.message || 'No message content'}
          </Text>
          <Text style={[styles.timestamp, isOwn ? styles.ownTimestamp : styles.otherTimestamp]}>
            {messageTime}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={() => setShowDropdown(false)}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        
        <View style={styles.userInfo}>
          <TouchableOpacity 
            style={styles.avatarContainer}
            // onPress={() => {
            //   if (!currentUser || currentUser.user_id !== user.user_id) {
            //     navigation.navigate('ViewProfile', { user });
            //   }
            // }}
            activeOpacity={0.7}
          >
            <Image source={{ uri: user.profile_picture }} style={styles.avatar} />
            {user.online && <View style={styles.onlineDot} />}
          </TouchableOpacity>
          <View style={styles.userDetails} >
            <Text style={styles.userName}>{user.username}</Text>
            <Text style={styles.userStatus}>
              {user.online ? 'Online' : 'Offline'}
            </Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.headerButton} 
          onPress={(e) => {
            e.stopPropagation();
            setShowDropdown(!showDropdown);
          }}
        >
          <Ionicons name="chevron-down" size={24} color="#000" />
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
              onPress={() => handleMenuAction('report')}
            >
              <Ionicons name="chatbubble-ellipses-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Report User</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleMenuAction('mute')}
            >
              <Ionicons name="volume-mute-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Mute Chats</Text>
            </TouchableOpacity>
            
            <View style={styles.menuDivider} />
            
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleMenuAction('clear_history')}
            >
              <Ionicons name="trash-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Clear History</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleMenuAction('themes')}
            >
              <Ionicons name="color-palette-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Themes</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => handleMenuAction('block')}
            >
              <Ionicons name="person-remove-outline" size={20} color="#fff" />
              <Text style={styles.menuText}>Block User</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      )}

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages || []}
        renderItem={renderMessage}
        keyExtractor={(item: any) => item.message_id || item.id || Math.random().toString()}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={false}
      />

      {/* Message Input */}
      </View>
      </TouchableWithoutFeedback>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}
      >
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            placeholderTextColor="#BDBDBD"
            value={message}
            onChangeText={setMessage}
            multiline
            editable={!sending}
          />
          <TouchableOpacity
            style={[
              styles.sendButton, 
              message.trim() && !sending ? styles.sendButtonActive : styles.sendButtonInactive
            ]}
            onPress={handleSendMessage}
            disabled={!message.trim() || sending}
          >
            {sending ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Ionicons 
                name="send" 
                size={20} 
                color={message.trim() && !sending ? "#fff" : "#BDBDBD"} 
              />
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    backgroundColor: '#fff',
  },
  backButton: {
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#7C3AED',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4ADE80',
    borderWidth: 2,
    borderColor: '#fff',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  userStatus: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  headerButton: {
    marginLeft: 12,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  messageContainer: {
    marginVertical: 4,
  },
  ownMessage: {
    alignItems: 'flex-end',
  },
  otherMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
  },
  ownBubble: {
    backgroundColor: '#7C3AED',
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: '#F0F0F0',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  ownMessageText: {
    color: '#fff',
  },
  otherMessageText: {
    color: '#222',
  },
  timestamp: {
    fontSize: 11,
    marginTop: 4,
  },
  ownTimestamp: {
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'right',
  },
  otherTimestamp: {
    color: '#999',
    textAlign: 'left',
  },
  inputContainer: {
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
    fontSize: 16,
    marginRight: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonActive: {
    backgroundColor: '#7C3AED',
  },
  sendButtonInactive: {
    backgroundColor: '#F0F0F0',
  },
  dropdownWrapper: {
    position: 'absolute',
    top: 60,
    right: 8,
    zIndex: 1000,
  },
  dropdownContainer: {
    borderRadius: 12,
    padding: 8,
    minWidth: 180,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  menuText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 12,
  },
  menuDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginVertical: 4,
  },
});

export default ChatDetailScreen; 