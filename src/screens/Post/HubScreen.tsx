import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

const img1 = require('../../assests/images/Profile/female.jpg'); // Replace with your own images
const img2 = require('../../assests/images/Profile/gamer.png');
const img3 = require('../../assests/images/Profile/nature.jpg');

const IMAGE_DATA = [img1, img2, img3];

const SECTIONS = [
  { title: 'Shorts', images: IMAGE_DATA },
  { title: 'Reels', images: IMAGE_DATA },
  { title: 'Videos', images: IMAGE_DATA },
  { title: 'Live', images: IMAGE_DATA },
  { title: 'Categories', images: IMAGE_DATA },
];

const HubScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Main', { screen: 'Home_feed' })}>
          <Text style={styles.backArrow}>{'\u2039'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Skisho Hub</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {SECTIONS.map((section, idx) => (
          <View key={section.title} style={styles.sectionBlock}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <TouchableOpacity style={styles.viewMoreBtn}>
                <Text style={styles.viewMoreText}>View more <Text style={styles.arrow}>{'\u203A'}</Text></Text>
              </TouchableOpacity>
            </View>
            <View style={styles.imageRow}>
              {section.images.map((img, i) => (
                <View key={i} style={styles.imageCard}>
                  <Image source={img} style={styles.image} />
                </View>
              ))}
            </View>
          </View>
        ))}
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
  sectionBlock: {
    marginBottom: 16,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
  },
  viewMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewMoreText: {
    fontSize: 16,
    color: '#2D2057',
    fontWeight: '500',
  },
  arrow: {
    fontSize: 18,
    color: '#2D2057',
    fontWeight: '700',
  },
  imageRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 2,
  },
  imageCard: {
    backgroundColor: '#F6F3FB',
    borderRadius: 18,
    width: 124,
    height: 134,
    marginRight: 6,
    marginLeft: 0,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    width: 104,
    height: 104,
    borderRadius: 16,
    resizeMode: 'cover',
  },
});

export default HubScreen;