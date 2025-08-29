import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

const avatar = require('../../assests/images/Profile/female.jpg');
const goldHeart = require('../../assests/images/compete/yellow_heart.png');
const playIcon = require('../../assests/images/compete/compete.png'); // placeholder for play icon
const heartIcon = require('../../assests/images/compete/yellow_heart.png'); // placeholder for heart icon
const calendarIcon = require('../../assests/images/compete/time_zone.png'); // placeholder for calendar icon
const videoThumb = require('../../assests/images/compete/compete.png'); // placeholder for video thumbnail

const DATA = [
  {
    month: 'December-2024',
    achievements: [
      {
        title: 'SKISHO KING OF HEARTS',
        user: 'Nitheshwaran',
        username: '@user',
        avatar,
        heartCount: 70000,
        date: 'Nov 24',
        videoThumb,
      },
      {
        title: 'SKISHO KING OF HEARTS',
        user: 'Nitheshwaran',
        username: '@user',
        avatar,
        heartCount: 70000,
        date: 'Nov 24',
        videoThumb,
      },
      {
        title: 'SKISHO KING OF HEARTS',
        user: 'Nitheshwaran',
        username: '@user',
        avatar,
        heartCount: 70000,
        date: 'Nov 24',
        videoThumb,
      },
    ],
  },
];

const ZoneWinnersScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>{'\u2039'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Zone Winners</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {DATA.map(section => (
          <View key={section.month} style={{ marginBottom: 18 }}>
            <Text style={styles.monthTitle}>{section.month}</Text>
            {section.achievements.map((item, idx) => (
              <LinearGradient
                key={idx}
                colors={["#A259C9", "#6A82FB"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.achievementCard}
              >
                <Text style={styles.achievementTitle}>
                  {item.title} <Image source={goldHeart} style={styles.achievementHeart} />
                </Text>
                <View style={styles.achievementRow}>
                  {/* Avatar and name */}
                  <View style={styles.achievementColLeft}>
                    <View style={styles.avatarWrap}>
                      <Image source={item.avatar} style={styles.avatar} />
                    </View>
                    <View style={{ alignItems: 'center', marginTop: 6 }}>
                      <Text style={styles.userName}>{item.user}</Text>
                      <Text style={styles.userHandle}>{item.username}</Text>
                    </View>
                  </View>
                  {/* Divider */}
                  <View style={styles.vertDivider} />
                  {/* Video and stats */}
                  <View style={styles.achievementColCenter}>
                    <View style={styles.videoThumbWrap}>
                      <Image source={item.videoThumb} style={styles.videoThumb} />
                      <Image source={playIcon} style={styles.playIcon} />
                    </View>
                    <View style={styles.statsRow}>
                      <Image source={heartIcon} style={styles.statsIcon} />
                      <Text style={styles.statsText}>{item.heartCount}</Text>
                    </View>
                    <View style={styles.statsRow}>
                      <Image source={calendarIcon} style={styles.statsIcon} />
                      <Text style={styles.statsText}>{item.date}</Text>
                    </View>
                  </View>
                  {/* Divider */}
                  <View style={styles.vertDivider} />
                  {/* Second video */}
                  <View style={styles.achievementColRight}>
                    <View style={styles.videoThumbWrap}>
                      <Image source={item.videoThumb} style={styles.videoThumb} />
                      <Image source={playIcon} style={styles.playIcon} />
                    </View>
                  </View>
                </View>
              </LinearGradient>
            ))}
          </View>
        ))}
        <View style={styles.exploreAllRow}>
          <Text style={styles.exploreAllText}>Explore All</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 2,
    paddingBottom: 10,
    marginBottom: 2,
  },
  backButton: { marginRight: 8 },
  backArrow: { fontSize: 32, color: '#4B4B4B' },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#222',
    marginLeft: 8,
  },
  scrollContent: {
    paddingBottom: 32,
    paddingHorizontal: 10,
  },
  monthTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#222',
    marginBottom: 10,
    marginLeft: 6,
    textAlign: 'center',
  },
  achievementCard: {
    borderRadius: 22,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  achievementTitle: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 17,
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 1,
  },
  achievementHeart: {
    width: 20,
    height: 20,
    marginLeft: 4,
    marginBottom: -2,
  },
  achievementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  achievementColLeft: {
    alignItems: 'center',
    width: 90,
  },
  avatarWrap: {
    borderWidth: 3,
    borderColor: '#FFD600',
    borderRadius: 40,
    padding: 2,
    marginBottom: 2,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  userName: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    marginTop: 2,
  },
  userHandle: {
    color: '#fff',
    fontSize: 13,
    opacity: 0.8,
    marginTop: 1,
  },
  vertDivider: {
    width: 1.5,
    height: 80,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginHorizontal: 10,
    borderRadius: 1,
  },
  achievementColCenter: {
    alignItems: 'center',
    width: 90,
  },
  videoThumbWrap: {
    width: 54,
    height: 54,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 6,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoThumb: {
    width: 54,
    height: 54,
    borderRadius: 12,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  playIcon: {
    width: 24,
    height: 24,
    zIndex: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statsIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  },
  statsText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  achievementColRight: {
    alignItems: 'center',
    width: 90,
  },
  exploreAllRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
    marginRight: 8,
  },
  exploreAllText: {
    fontSize: 17,
    color: '#222',
    fontWeight: '500',
    textAlign: 'right',
  },
});

export default ZoneWinnersScreen; 