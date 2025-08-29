import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, SafeAreaView, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

// Placeholder images (replace with your own assets)
const avatar1 = require('../../assests/images/Profile/female.jpg');
const avatar2 = require('../../assests/images/Profile/gamer.png');
const avatar3 = require('../../assests/images/Profile/nature.jpg');
const avatar4 = require('../../assests/images/Profile/heartAfterName.png');
const goldHeart = require('../../assests/images/compete/yellow_heart.png');

const badgeIcon = require('../../assests/images/notify/no_notify.png'); // placeholder
const trophyIcon = require('../../assests/images/compete/royal_batch.png'); // placeholder
const clockIcon = require('../../assests/images/compete/time_zone.png'); // placeholder
const crownIcon = require('../../assests/images/compete/royal_batch.png'); // placeholder

const ZONES = [
  {
    key: 'heart',
    label: 'Heart Zone',
    title: 'Skisho King of Hearts',
    heart: goldHeart,
    timer: '06d 23h 00m',
    podium: [
      { name: 'Nithesh', avatar: avatar2, borderColor: '#B16CEA' },
      { name: 'Prem', avatar: avatar1, borderColor: '#FF61A6', crown: true },
      { name: 'Mathan', avatar: avatar3, borderColor: '#6A82FB' },
    ],
    leaderboard: [
      { rank: 4, name: 'Madelyn Dias', avatar: avatar4 },
      { rank: 5, name: 'Zain Vaccaro', avatar: avatar1 },
      { rank: 6, name: 'Ava Smith', avatar: avatar2 },
      { rank: 7, name: 'Liam Johnson', avatar: avatar3 },
      { rank: 8, name: 'Sophia Lee', avatar: avatar4 },
      { rank: 9, name: 'Noah Brown', avatar: avatar1 },
      { rank: 10, name: 'Olivia Garcia', avatar: avatar2 },
    ],
  },
  {
    key: 'time',
    label: 'Time Zone',
    title: 'Skisho King of Time',
    heart: clockIcon,
    timer: '03d 12h 45m',
    podium: [
      { name: 'Alex', avatar: avatar3, borderColor: '#B16CEA' },
      { name: 'Sam', avatar: avatar2, borderColor: '#FF61A6', crown: true },
      { name: 'Chris', avatar: avatar1, borderColor: '#6A82FB' },
    ],
    leaderboard: [
      { rank: 4, name: 'Jordan Lee', avatar: avatar4 },
      { rank: 5, name: 'Taylor Swift', avatar: avatar1 },
      { rank: 6, name: 'Morgan Yu', avatar: avatar2 },
      { rank: 7, name: 'Jamie Fox', avatar: avatar3 },
      { rank: 8, name: 'Casey Neistat', avatar: avatar4 },
      { rank: 9, name: 'Robin Hood', avatar: avatar1 },
      { rank: 10, name: 'Pat Smith', avatar: avatar2 },
    ],
  },
  {
    key: 'view',
    label: 'View Zone',
    title: 'Skisho King of Views',
    heart: badgeIcon,
    timer: '12d 00h 00m',
    podium: [
      { name: 'Riya', avatar: avatar1, borderColor: '#B16CEA' },
      { name: 'Priya', avatar: avatar4, borderColor: '#FF61A6', crown: true },
      { name: 'Kiran', avatar: avatar2, borderColor: '#6A82FB' },
    ],
    leaderboard: [
      { rank: 4, name: 'Saanvi', avatar: avatar3 },
      { rank: 5, name: 'Aarav', avatar: avatar1 },
      { rank: 6, name: 'Vivaan', avatar: avatar2 },
      { rank: 7, name: 'Diya', avatar: avatar3 },
      { rank: 8, name: 'Anaya', avatar: avatar4 },
      { rank: 9, name: 'Kabir', avatar: avatar1 },
      { rank: 10, name: 'Ishaan', avatar: avatar2 },
    ],
  },
];

const ZoneDetailsScreen = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  const [selectedZone, setSelectedZone] = useState(0); // 0: Heart, 1: Time, 2: View
  const zone = ZONES[selectedZone];

  const renderLeader = ({ item }: any) => (
    <View style={styles.leaderCard}>
      <View style={styles.leaderRow}>
        <Text style={styles.leaderRank}>{item.rank}</Text>
        <Image source={item.avatar} style={styles.leaderAvatar} />
        <Text style={styles.leaderName}>{item.name}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>{'\u2039'}</Text>
        </TouchableOpacity>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => navigation.navigate('ZoneWinnersScreen')}>
            <Image source={badgeIcon} style={styles.headerIcon} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('MyAchievementsScreen')}>
            <Image source={trophyIcon} style={styles.headerIcon} />
          </TouchableOpacity>
        </View>
      </View>
      {/* Tabs */}
      <View style={styles.tabsRow}>
        {ZONES.map((z, idx) =>
          idx === selectedZone ? (
            <LinearGradient
              key={z.key}
              colors={["#A259C9", "#6A82FB"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.tabActive}
            >
              <Text style={styles.tabActiveText}>{z.label}</Text>
            </LinearGradient>
          ) : (
            <TouchableOpacity
              key={z.key}
              style={styles.tabInactive}
              onPress={() => setSelectedZone(idx)}
            >
              <Text style={styles.tabInactiveText}>{z.label}</Text>
            </TouchableOpacity>
          )
        )}
      </View>
      {/* Timer */}
      <View style={styles.timerBox}>
        <Image source={clockIcon} style={styles.timerIcon} />
        <Text style={styles.timerText}>{zone.timer}</Text>
      </View>
      {/* Title */}
      <View style={styles.titleRow}>
        <Text style={styles.title}>{zone.title} </Text>
        <Image source={zone.heart} style={styles.heartIcon} />
      </View>
      {/* Podium */}
      <View style={styles.podiumContainer}>
        {/* Avatars above podium */}
        <View style={styles.podiumAvatarsRow}>
          <View style={styles.podiumAvatarCol}>
            <Image source={zone.podium[0].avatar} style={[styles.podiumAvatar, {borderColor: zone.podium[0].borderColor}]} />
            <Text style={styles.podiumName}>{zone.podium[0].name}</Text>
          </View>
          <View style={styles.podiumAvatarCol}>
            {zone.podium[1].crown && (
              <View style={styles.crownWrap}>
                <Image source={crownIcon} style={styles.crownIcon} />
              </View>
            )}
            <Image source={zone.podium[1].avatar} style={[styles.podiumAvatar, {borderColor: zone.podium[1].borderColor}]} />
            <Text style={styles.podiumName}>{zone.podium[1].name}</Text>
          </View>
          <View style={styles.podiumAvatarCol}>
            <Image source={zone.podium[2].avatar} style={[styles.podiumAvatar, {borderColor: zone.podium[2].borderColor}]} />
            <Text style={styles.podiumName}>{zone.podium[2].name}</Text>
          </View>
        </View>
        {/* Podium blocks */}
        <View style={styles.podiumBlocksRow}>
          <View style={[styles.podiumBlock, styles.podiumBlock2]}><Text style={styles.podiumBlockText}>2</Text></View>
          <View style={[styles.podiumBlock, styles.podiumBlock1]}><Text style={styles.podiumBlockText}>1</Text></View>
          <View style={[styles.podiumBlock, styles.podiumBlock3]}><Text style={styles.podiumBlockText}>3</Text></View>
        </View>
      </View>
      {/* Leaderboard List */}
      <FlatList
        data={zone.leaderboard}
        renderItem={renderLeader}
        keyExtractor={item => item.rank.toString()}
        style={styles.leaderList}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      />
      {/* Subscribe Button at Bottom */}
      <View style={styles.subscribeBtnContainer}>
        <LinearGradient
          colors={["#A259C9", "#6A82FB"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.subscribeBtn}
        >
          <TouchableOpacity style={styles.subscribeTouchable}>
            <Text style={styles.subscribeText}>Subscribe</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    marginTop: 2,
    marginBottom: 8,
  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'flex-start' },
  backArrow: { fontSize: 32, color: '#4B4B4B', marginLeft: 2, marginTop: -2 },
  headerIcons: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerIcon: { width: 28, height: 28, marginLeft: 12 },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 2,
    gap: 12,
  },
  tabActive: {
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 8,
    marginHorizontal: 4,
  },
  tabActiveText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  tabInactive: {
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 8,
    marginHorizontal: 4,
    backgroundColor: 'transparent',
  },
  tabInactiveText: {
    color: '#222',
    fontWeight: '700',
    fontSize: 16,
  },
  timerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginRight: 18,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#222',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 4,
    backgroundColor: '#fff',
  },
  timerIcon: { width: 18, height: 18, marginRight: 6 },
  timerText: { fontSize: 15, fontWeight: '600', color: '#222' },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    marginTop: 8,
  },
  title: {
    fontSize: 28,
    fontFamily: 'SpaceMono-Regular',
    fontWeight: '700',
    color: '#222',
    letterSpacing: 2,
  },
  heartIcon: { width: 32, height: 32, marginLeft: 8 },
  podiumContainer: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  podiumAvatarsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: 2,
    gap: 32,
  },
  podiumAvatarCol: { alignItems: 'center', justifyContent: 'flex-end' },
  podiumAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    marginBottom: 2,
  },
  crownWrap: { alignItems: 'center', marginBottom: -10 },
  crownIcon: { width: 32, height: 32, marginBottom: -18 },
  podiumName: { fontWeight: '700', fontSize: 15, color: '#222', marginTop: 2 },
  podiumBlocksRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 32,
    marginTop: 2,
  },
  podiumBlock: {
    width: 64,
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderRadius: 12,
    backgroundColor: '#A259C9',
    marginHorizontal: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  podiumBlock1: { height: 90, backgroundColor: 'linear-gradient(180deg, #A259C9 0%, #6A82FB 100%)' },
  podiumBlock2: { height: 70, backgroundColor: '#B16CEA' },
  podiumBlock3: { height: 60, backgroundColor: '#6A82FB' },
  podiumBlockText: { color: '#fff', fontWeight: '700', fontSize: 32, marginBottom: 4 },
  leaderList: {
    flex: 1,
    marginHorizontal: 18,
    marginTop: 8,
    marginBottom: 0,
  },
  leaderCard: {
    backgroundColor: '#F7F7FB',
    borderRadius: 24,
    marginBottom: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  leaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  leaderRank: {
    fontSize: 20,
    fontWeight: '700',
    color: '#A259C9',
    marginRight: 10,
  },
  leaderAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 10,
  },
  leaderName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#222',
  },
  subscribeBtnContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 18,
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  subscribeBtn: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  subscribeTouchable: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subscribeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
});

export default ZoneDetailsScreen; 