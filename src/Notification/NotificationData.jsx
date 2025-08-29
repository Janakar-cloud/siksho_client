import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  TouchableWithoutFeedback,
} from "react-native";
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Removed: import { MaterialIcons } from '@expo/vector-icons';

const TABS = ["All", "Follows", "Like", "Commend", "Requests"];

const mockNotifications = [
  {
    id: "1",
    user: {
      name: "Stephan Louis",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    type: "like",
    message: "Liked your post.",
    time: "10:04 AM",
    postImage: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
  },
  {
    id: "2",
    user: {
      name: "Hannah Flores",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    type: "follow",
    message: "Started following you.",
    time: "10:00 AM",
    showFollow: true,
  },
  {
    id: "3",
    user: {
      name: "Hannah Flores",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    type: "comment",
    message: "commented on your post: Good luck",
    time: "9:56 AM",
    postImage: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
  },
  {
    id: "4",
    user: {
      name: "Ashley Bean",
      avatar: "https://randomuser.me/api/portraits/women/3.jpg",
    },
    type: "like",
    message: "Liked your post.",
    time: "09:55 AM",
    postImage: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
  },
  {
    id: "5",
    user: {
      name: "Hannah Flores",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    type: "like",
    message: "Liked your post.",
    time: "09:55 AM",
    postImage: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
  },
  {
    id: "6",
    user: {
      name: "Tim Marshall",
      avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    },
    type: "follow",
    message: "Started following you.",
    time: "8:02 PM",
    showFollow: true,
  },
  {
    id: "7",
    user: {
      name: "Tim Marshall",
      avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    },
    type: "like",
    message: "Liked your post.",
    time: "08:00 AM",
    postImage: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
  },
];

const REQUESTS_MOCK = [
  {
    id: 'r1',
    user: {
      name: 'Hannah Flores',
      avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    },
    time: '10:04 AM',
    message: 'Started following you.',
    status: 'pending', // 'pending', 'accepted', 'declined'
  },
  {
    id: 'r2',
    user: {
      name: 'Hannah Flores',
      avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    },
    time: '10:04 AM',
    message: 'Started following you.',
    status: 'pending',
  },
  {
    id: 'r3',
    user: {
      name: 'Hannah Flores',
      avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    },
    time: '10:04 AM',
    message: 'Started following you.',
    status: 'pending',
  },
];

export const NotificationData = () => {
  const navigation = useNavigation();
  const dropdownRef = useRef(null);
  const [selectedTab, setSelectedTab] = useState("All");
  const [followed, setFollowed] = useState({});
  const [requests, setRequests] = useState(REQUESTS_MOCK);
  const [showDropdown, setShowDropdown] = useState(false);
  // Removed: const [allProcessed, setAllProcessed] = useState(false);

  const goBack = () => {
    navigation.goBack();
  };

  const handlePressOutside = () => {
    if (showDropdown) {
      setShowDropdown(false);
    }
  };

  const handleAcceptAll = () => {
    setRequests((prev) =>
      prev.map((req) => ({ ...req, status: 'accepted' }))
    );
    setShowDropdown(false);
  };

  const handleDeclineAll = () => {
    setRequests((prev) =>
      prev.map((req) => ({ ...req, status: 'declined' }))
    );
    setShowDropdown(false);
  };

  const filterNotifications = () => {
    if (selectedTab === "All") return mockNotifications;
    if (selectedTab === "Follows") return mockNotifications.filter(n => n.type === "follow");
    if (selectedTab === "Like") return mockNotifications.filter(n => n.type === "like");
    if (selectedTab === "Commend") return mockNotifications.filter(n => n.type === "comment");
    return [];
  };

  const handleFollow = (id) => {
    setFollowed((prev) => ({ ...prev, [id]: true }));
  };

  const handleRequestAction = (id, action) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: action } : req
      )
    );
  };

  // Removed: const handleAllRequests = (action) => { ... };

  const renderTab = (tab) => (
    <TouchableOpacity
      key={tab}
      onPress={() => setSelectedTab(tab)}
      style={styles.tabBtn}
      activeOpacity={0.7}
    >
      <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>{tab}</Text>
      {selectedTab === tab && <View style={styles.tabUnderline} />}
    </TouchableOpacity>
  );

  const renderItem = ({ item }) => (
    <View style={styles.notificationItem}>
      <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
      <View style={{ flex: 1, marginRight: 8 }}>
        <Text style={styles.userName}>{item.user.name}</Text>
        <Text style={styles.message}>
          {item.message} <Text style={styles.time}>{item.time}</Text>
        </Text>
      </View>
      {item.showFollow && !followed[item.id] && (
        <TouchableOpacity
          style={styles.followBtn}
          onPress={() => handleFollow(item.id)}
          activeOpacity={0.8}
        >
          <Text style={styles.followBtnText}>Follow</Text>
        </TouchableOpacity>
      )}
      {item.postImage && (
        <Image source={{ uri: item.postImage }} style={styles.postImage} />
      )}
    </View>
  );

  const renderRequestItem = ({ item }) => {
    return (
      <View style={styles.requestItem}> 
        <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
        <View style={{ flex: 1, marginRight: 8 }}>
          <Text style={styles.userName}>{item.user.name}</Text>
          <Text style={styles.time}>{item.time}</Text>
          <Text style={styles.message}>{item.message}</Text>
        </View>
        {item.status === 'pending' ? (
          <>
            <TouchableOpacity
              style={styles.acceptBtn}
              onPress={() => handleRequestAction(item.id, 'accepted')}
              activeOpacity={0.8}
            >
              <Text style={styles.acceptBtnText}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.declineBtn}
              onPress={() => handleRequestAction(item.id, 'declined')}
              activeOpacity={0.8}
            >
              <Text style={styles.declineBtnText}>Decline</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.statusIconWrap}>
            <Text style={{ fontSize: 28 }}>
              {item.status === 'accepted' ? '✅' : '❌'}
            </Text>
          </View>
        )}
      </View>
    );
  };

  const renderRequestsTab = () => (
    <View style={{ flex: 1 }}>
      {/* Request Count & Title */}
      <View style={styles.requestTitleRow}>
        <Text style={styles.requestCount}>{requests.length}</Text>
        <Text style={styles.requestTitle}> Requests</Text>
      </View>
      {/* Requests List */}
      <FlatList
        data={requests}
        keyExtractor={(item) => item.id}
        renderItem={renderRequestItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );

  return (
    <TouchableWithoutFeedback onPress={handlePressOutside}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={goBack} style={styles.backBtn} activeOpacity={0.7}>
            <Text style={styles.backArrow}>{"\u2039"}</Text>
          </TouchableOpacity>
          <View style={styles.headerRight}>
            {selectedTab === 'Requests' && (
              <>
                {/* <TouchableOpacity style={styles.headerIcon} activeOpacity={0.7}>
                  <Text style={styles.iconText}>🔍</Text>
                </TouchableOpacity> */}
                <TouchableOpacity style={styles.iconContainer} onPress={()=>navigation.navigate('SearchAll')}>
                  <Image source={require('../assests/images/Search.png')} style={styles.headerIcon} />
                </TouchableOpacity>
                <Ionicons name="chevron-down-outline" size={22} color="#000" style={{ marginLeft: 25 }} onPress={() => setShowDropdown(!showDropdown)}/>
                {/* <TouchableOpacity 
                  style={styles.headerIcon} 
                  activeOpacity={0.7}
                  onPress={() => setShowDropdown(!showDropdown)}
                >
                  <Text style={styles.iconText}>⌄</Text>
                </TouchableOpacity> */}
              </>
            )}
          </View>
        </View>
      {/* Dropdown Menu */}
      {showDropdown && selectedTab === 'Requests' && (
        <View style={styles.dropdownContainer} ref={dropdownRef}>
          <LinearGradient
            colors={['#7B3FA0', '#E91E63']}
            style={styles.dropdownMenu}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          >
            <TouchableOpacity 
              style={styles.dropdownItem} 
              onPress={handleAcceptAll}
              activeOpacity={0.8}
            >
              <Text style={styles.dropdownIcon}>✓</Text>
              <Text style={styles.dropdownText}>Accept All Request</Text>
            </TouchableOpacity>
            <View style={styles.dropdownSeparator} />
            <TouchableOpacity 
              style={styles.dropdownItem} 
              onPress={handleDeclineAll}
              activeOpacity={0.8}
            >
              <Text style={styles.dropdownIcon}>✕</Text>
              <Text style={styles.dropdownText}>Decline All Request</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      )}
      {/* Tabs */}
      <View style={styles.tabsRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
          {TABS.map(renderTab)}
        </ScrollView>
      </View>
      {/* Main Content */}
      {selectedTab === 'Requests' ? (
        renderRequestsTab()
      ) : (
        <FlatList
          data={filterNotifications()}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 18,
    paddingHorizontal: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    // marginBottom: 4,
    height: 56,
  },
  backBtn: {
    padding: 6,
    marginRight: 8,
  },
  backArrow: {
    fontSize: 32,
    // color: '#7B3FA0',
    fontWeight: 'bold',
    marginTop: 2,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
    marginLeft: 4,
  },
  headerRight: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  headerIcon: {
    padding: 8,
    marginLeft: 30,
  },
  iconContainer: {
    position: 'relative',
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
    color: '#333',
  },
  dropdownContainer: {
    position: 'absolute',
    top: 60,
    right: 16,
    zIndex: 1000,
  },
  dropdownMenu: {
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    minWidth: 200,
    paddingVertical: 8,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  dropdownIcon: {
    fontSize: 18,
    marginRight: 12,
    width: 20,
    textAlign: 'center',
  },
  dropdownText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  dropdownSeparator: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 16,
  },
  tabsRow: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
    height: 48,
    justifyContent: 'center',
  },
  tabsScroll: {
    paddingLeft: 16,
    paddingRight: 16,
    alignItems: 'center',
    height: 48,
  },
  tabBtn: {
    marginRight: 28,
    alignItems: 'center',
    paddingBottom: 6,
    minWidth: 60,
  },
  tabText: {
    fontSize: 18,
    color: '#bbb',
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  tabTextActive: {
    color: '#7B3FA0',
    fontWeight: '700',
  },
  tabUnderline: {
    height: 3,
    width: 28,
    backgroundColor: '#7B3FA0',
    borderRadius: 2,
    marginTop: 2,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 14,
    borderWidth: 1,
    borderColor: '#eee',
  },
  userName: {
    fontWeight: '700',
    fontSize: 16.5,
    color: '#222',
    marginBottom: 2,
  },
  message: {
    color: '#444',
    fontSize: 15.5,
    marginTop: 0,
    fontWeight: '400',
  },
  time: {
    color: '#bbb',
    fontSize: 13.5,
    fontWeight: '400',
  },
  followBtn: {
    backgroundColor: '#7B3FA0',
    borderRadius: 12,
    paddingVertical: 7,
    paddingHorizontal: 22,
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#7B3FA0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  followBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.2,
  },
  postImage: {
    width: 48,
    height: 48,
    borderRadius: 10,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  separator: {
    height: 1,
    backgroundColor: '#f3f3f3',
    marginLeft: 78,
  },
  bulkActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
    paddingHorizontal: 16,
    gap: 10,
  },
  bulkBtnWrap: {
    marginLeft: 8,
  },
  bulkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 18,
    marginBottom: 2,
  },
  bulkBtnEmoji: {
    fontSize: 20,
    marginRight: 8,
  },
  bulkBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15.5,
    letterSpacing: 0.2,
  },
  requestTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 8,
    marginTop: 4,
    paddingHorizontal: 24,
  },
  requestCount: {
    color: '#7B3FA0',
    fontWeight: '700',
    fontSize: 20,
  },
  requestTitle: {
    color: '#222',
    fontWeight: '600',
    fontSize: 18,
  },
  requestItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  acceptBtn: {
    backgroundColor: '#1DB954',
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 18,
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  acceptBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15.5,
  },
  declineBtn: {
    backgroundColor: '#F44336',
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 18,
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  declineBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15.5,
  },
  statusIconWrap: {
    marginLeft: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});