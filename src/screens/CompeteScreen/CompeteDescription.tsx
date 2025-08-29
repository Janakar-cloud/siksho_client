import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView, ScrollView, Modal } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

const zoneData = [
  {
    label: 'Heart Zone',
    icon: require('../../assests/images/compete/yellow_heart.png'),
    desc: 'The first three Zone entries are Limited as per\nthe zone category.\n\nClick on each to know about its description.\n\nThe Time validity of each slab is just 1 month.'
  },
  {
    label: 'View Zone',
    icon: require('../../assests/images/compete/view_zone.png'),
    desc: 'View Zone allows you to participate based on viewership.\n\nClick to know more about this zone.\n\nThe Time validity of each slab is just 1 month.'
  },
  {
    label: 'Time Zone',
    icon: require('../../assests/images/compete/time_zone.png'),
    desc: 'Time Zone is based on time-limited competitions.\n\nClick to know more about this zone.\n\nThe Time validity of each slab is just 1 month.'
  },
  {
    label: 'Star Of Skisho',
    icon: require('../../assests/images/compete/royal_batch.png'), // Use star icon if available
    desc: 'Star Of Skisho is a special recognition zone.\n\nClick to know more about this zone.\n\nThe Time validity of each slab is just 1 month.'
  },
  {
    label: 'Royal Badge',
    icon: require('../../assests/images/compete/royal_batch.png'),
    desc: 'Royal Badge is awarded for outstanding performance.\n\nClick to know more about this zone.\n\nThe Time validity of each slab is just 1 month.'
  },
];

const CompeteDescription = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  const [checked, setChecked] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedZoneIndex, setSelectedZoneIndex] = useState<number | null>(null);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>{'\u2039'}</Text>
        </TouchableOpacity>
      </View>
      {/* Zone Modal for all zones */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={styles.modalContent}
            onPress={e => e.stopPropagation()}
          >
            <TouchableOpacity style={styles.modalClose} onPress={() => setModalVisible(false)}>
              <Text style={styles.modalCloseText}>×</Text>
            </TouchableOpacity>
            {selectedZoneIndex !== null && (
              <>
                <Image source={zoneData[selectedZoneIndex].icon} style={styles.modalHeart} resizeMode="contain" />
                <Text style={styles.modalTitle}>{zoneData[selectedZoneIndex].label.toUpperCase()}</Text>
                <Text style={styles.modalDesc}>{zoneData[selectedZoneIndex].desc}</Text>
              </>
            )}
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Compete Zone</Text>
        <View style={styles.zoneGrid}>
          <View style={styles.zoneRow}>
            {zoneData.slice(0, 3).map((zone, idx) => (
              <TouchableOpacity
                key={zone.label}
                style={styles.zoneCard}
                activeOpacity={0.8}
                onPress={() => {
                  setSelectedZoneIndex(idx);
                  setModalVisible(true);
                }}
              >
                <Image source={zone.icon} style={styles.zoneIcon} resizeMode="contain" />
                <Text style={styles.zoneLabel}>{zone.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.zoneRow}>
            {zoneData.slice(3).map((zone, idx) => (
              <TouchableOpacity
                key={zone.label}
                style={[styles.zoneCard, styles.zoneCardWide]}
                activeOpacity={0.8}
                onPress={() => {
                  setSelectedZoneIndex(idx + 3);
                  setModalVisible(true);
                }}
              >
                <Image source={zone.icon} style={styles.zoneIcon} resizeMode="contain" />
                <Text style={styles.zoneLabel}>{zone.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.instructionsContainer}>
          <Text style={styles.bullet}>{'\u2022'}  The first three Zone entries are Limited as {'\n'}     per the zone category.</Text>
          <Text style={styles.bullet}>{'\u2022'}  Click on each to know about its description.</Text>
          <Text style={styles.bullet}>{'\u2022'}  The Time validity of each slab is just 1 month.</Text>
          <Text style={styles.bullet}>{'\u2022'}  Company will not force anyone to join the Zone.</Text>
          <Text style={styles.bullet}>{'\u2022'}  The Subscription amount will not be refunded.</Text>
          <Text style={styles.bullet}>{'\u2022'}  The user can participate all the Zones.</Text>
        </View>
        <Text style={styles.boldSection}>
          THE "ZONE TITLE WINNER" WILL GET A{"\n"}REWARD & THE ZONE TITLE !!!
        </Text>
        <View style={styles.checkboxRow}>
          <TouchableOpacity style={styles.checkbox} onPress={() => setChecked(!checked)}>
            {checked && <Text style={styles.checkboxTick}>✓</Text>}
          </TouchableOpacity>
          <Text style={styles.checkboxLabel}>I HAVE READ ALL THE INSTRUCTIONS</Text>
        </View>
        <View style={styles.buttonContainer}>
          <LinearGradient
            colors={["#A259C9", "#6A82FB"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientButton}
          >
            <TouchableOpacity
              style={styles.buttonTouchable}
              disabled={!checked}
              activeOpacity={checked ? 0.7 : 1}
              onPress={() => navigation.navigate('ZoneDetailsScreen')}
            >
              <Text style={styles.buttonText}>Next</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    marginLeft: 8,
  },
  backButton: {
    marginTop: 4,
    marginLeft: 4,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backArrow: {
    fontSize: 32,
    color: '#4B4B4B',
    marginLeft: 2,
    marginTop: -2,
  },
  scrollContent: {
    paddingBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    fontFamily: 'SpaceMono-Regular',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 24,
    color: '#000',
    lineHeight: 44,
  },
  zoneGrid: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 24,
  },
  zoneRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 18,
  },
  zoneCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#eee',
    width: 110,
    height: 110,
    marginHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  zoneCardWide: {
    width: 160,
  },
  zoneIcon: {
    width: 38,
    height: 38,
    marginBottom: 8,
  },
  zoneLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
    textAlign: 'center',
  },
  instructionsContainer: {
    width: '92%',
    marginTop: 10,
    marginBottom: 18,
    alignSelf: 'center',
  },
  bullet: {
    fontSize: 16,
    color: '#222',
    marginBottom: 8,
    lineHeight: 22,
  },
  boldSection: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
    textAlign: 'center',
    marginVertical: 16,
    textTransform: 'uppercase',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    alignSelf: 'flex-start',
    marginLeft: 24,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderWidth: 2,
    borderColor: '#222',
    borderRadius: 4,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxTick: {
    color: '#6A82FB',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 22,
  },
  checkboxLabel: {
    fontSize: 15,
    color: '#222',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.2,
  },
  buttonContainer: {
    width: '92%',
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  gradientButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  buttonTouchable: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 20,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: 320,
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 32,
    paddingHorizontal: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.13,
    shadowRadius: 16,
    elevation: 8,
    position: 'relative',
  },
  modalClose: {
    position: 'absolute',
    top: 12,
    right: 16,
    zIndex: 2,
    padding: 4,
  },
  modalCloseText: {
    fontSize: 28,
    color: '#888',
    fontWeight: 'bold',
  },
  modalHeart: {
    width: 64,
    height: 64,
    marginBottom: 18,
    marginTop: 8,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 18,
    letterSpacing: 1,
  },
  modalDesc: {
    fontSize: 16,
    color: '#222',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 4,
  },
});

export default CompeteDescription;