import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Image, Dimensions, Platform, PermissionsAndroid, Alert, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary } from 'react-native-image-picker';
import { extractFileInfo } from '../../../utils/handle_media';


const { width } = Dimensions.get('window');





const StoryScreen = () => {

  const navigation = useNavigation<any>();

  const [photos, setPhotos] = useState<any>(null)
  const [selectedimage, setselectedimage] = useState<any>(null)
  const openGallery = async () => {
    try {
      console.log('Opening gallerry...');
      launchImageLibrary(
        {
          mediaType: 'photo',
          selectionLimit: 1,
        },
        (response) => {
          console.log('Image Picker callback triggered');
          if (response.didCancel) {
            console.log('User cancelled image picker');
          } else if (response.errorCode) {
            console.log('ImagePicker Error: ', response.errorMessage);
          } else if (response.assets && response.assets.length > 0) {
            const selectedPhotos = response.assets.map(asset => ({
              uri: asset.uri ?? '',
            }));
            console.log("selectedPhotos :", selectedPhotos);
            
            setPhotos(selectedPhotos);
  
            // Auto-select first image
            const firstAsset = response.assets[0];
            if (firstAsset.uri) {
              const fileInfo = extractFileInfo(firstAsset.uri);
              console.log("fileInfo :", fileInfo);
              
              setselectedimage({
                imageUri: firstAsset.uri,
                fileName: fileInfo.fileName,
                fileType: fileInfo.fileType,
              });
            }
          } else {
            console.log('Unknown error or no image selected');
          }
        }
      );
    } catch (error) {
      console.log(error)
    }
  };

  

  useEffect(() => {
    requestPermission();
  }, []);


  
  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const permission =
        Platform.Version >= 33
          ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
          : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;

      const granted = await PermissionsAndroid.request(permission, {
        title: 'Photo Permission',
        message: 'App needs access to your photos',
        buttonPositive: 'OK',
      });

      console.log('Permission result:', granted);

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        openGallery();
      } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        Alert.alert(
          'Permission Denied',
          'Please enable photo access in app settings.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ],
        );
      }
    } else {
      openGallery();
    }
  };
  

  return (
    <SafeAreaView style={styles.container}>
      {/* Camera Preview Placeholder - make it full screen and behind everything */}
      <Image
        // source={require('../../../assests/images/story/Story.png')}
        source={photos ? photos : require("../../../assests/images/story/Story.png")}
        style={styles.fullScreenImage}
        resizeMode="cover"
      />
      {/* Header */}
      <View style={styles.header}>
        {/* <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backArrow}>{'<'}</Text>
        </TouchableOpacity> */}
        <TouchableOpacity 
          // style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        {selectedimage &&
        <LinearGradient
          colors={["#A259C9", "#FF6F91"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.nextButton}
        >
          <TouchableOpacity onPress={() => navigation.navigate('EditStory', selectedimage)}>
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
          {/* <TouchableOpacity onPress={() => navigation.navigate('EditStory', { imageUri:photos?.[0].uri, fileName:"", fileType:"" })}> */}
        </LinearGradient>
        }
      </View>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        {/* Gallery Icon */}
        <TouchableOpacity style={styles.iconButton} 
        onPress = {openGallery}
        // onPress={()=>navigation.navigate("StoryUploadScreen")}
        >
          <Image source={require('../../../assests/images/story/icon.png')} style={styles.bottomIcon} />
        </TouchableOpacity>
        {/* Camera Icon */}
        <TouchableOpacity style={styles.iconButton}>
          <Image source={require('../../../assests/images/story/Camera.png')} style={styles.bottomIcon} />
        </TouchableOpacity>
        {/* Video Icon */}
        <TouchableOpacity style={styles.iconButton}>
          <Image source={require('../../../assests/images/story/Video.png')} style={styles.bottomIcon} />
        </TouchableOpacity>
        {/* Flip Camera Icon */}
        <TouchableOpacity style={styles.iconButton}>
          <Image source={require('../../../assests/images/story/cameraswitch.png')} style={styles.bottomIcon} />
        </TouchableOpacity>
        {/* Floating Camera Button */}
        <View style={styles.floatingCameraButtonContainer} pointerEvents="box-none">
          <LinearGradient
            colors={["#A259C9", "#FF6F91"]}
            style={styles.cameraButtonGradient}
          >
            <TouchableOpacity style={styles.cameraButtonInner}>
              <Text style={styles.clickText}>Click</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  fullScreenImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    height: 60,
    zIndex: 2,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backArrow: {
    fontSize: 28,
    color: '#6C63FF',
  },
  nextButton: {
    borderRadius: 8,
    overflow: 'hidden',
    paddingVertical: 8,
    paddingHorizontal: 24,
  },
  nextText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    height: 80,
    zIndex: 2,
  },
  iconButton: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomIcon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  floatingCameraButtonContainer: {
    position: 'absolute',
    top: -60,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 3,
    pointerEvents: 'box-none',
  },
  cameraButtonGradient: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  cameraButtonInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clickText: {
    color: '#A259C9',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default StoryScreen;
