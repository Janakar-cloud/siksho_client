import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Alert,
  Linking,
} from 'react-native';
// import { CameraRoll, PhotoIdentifier } from '@react-native-camera-roll/camera-roll';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary } from 'react-native-image-picker';
import { extractFileInfo } from '../../../utils/handle_media';


type RootStackParamList = {
    EditStory: {
    imageUri: string;
    fileName: string;
    fileType: string;
  };
};

interface SelectedImageInfo {
  uri: string;
  fileName: string;
  fileType: string;
}

const openGallery = async () => {
  try {
    console.log('Opening gallerry...');
    launchImageLibrary(
      {
        mediaType: 'photo',
        selectionLimit: 10,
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
          
          // setPhotos(selectedPhotos);

          // Auto-select first image
          const firstAsset = response.assets[0];
          if (firstAsset.uri) {
            const fileInfo = extractFileInfo(firstAsset.uri);
            console.log("fileInfo :", fileInfo);
            
            // setSelectedImage({
            //   uri: firstAsset.uri,
            //   fileName: fileInfo.fileName,
            //   fileType: fileInfo.fileType,
            // });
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


const StoryUploadScreen = () => {
  const [photos, setPhotos] = useState<{ uri: string }[]>([]);
  const [selectedImage, setSelectedImage] = useState<SelectedImageInfo | null>(null);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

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

  // const loadPhotos = async () => {
  //   try {
  //     console.log('Loading photos...');
  //     const result = await CameraRoll.getPhotos({
  //       first: 30,
  //       assetType: 'Photos',
  //     });
  //     setPhotos(result.edges.map((edge: PhotoIdentifier) => ({ uri: edge.node.image.uri })));
  //     console.log('Photos loaded:', result.edges.length);
  //   } catch (error) {
  //     console.log('Error loading images:', error);
  //   }
  // };

  // const extractFileInfo = (uri: string): { fileName: string; fileType: string } => {
  //   // Extract filename from URI
  //   const uriParts = uri.split('/');
  //   const fileName = uriParts[uriParts.length - 1];
    
  //   // Extract file extension/type
  //   const fileExtension = fileName.split('.').pop()?.toLowerCase() || '';
    
  //   // Map common image extensions to MIME types
  //   const mimeTypeMap: { [key: string]: string } = {
  //     'jpg': 'image/jpeg',
  //     'jpeg': 'image/jpeg',
  //     'png': 'image/png',
  //     'gif': 'image/gif',
  //     'webp': 'image/webp',
  //     'bmp': 'image/bmp',
  //     'heic': 'image/heic',
  //     'heif': 'image/heif'
  //   };
    
  //   const fileType = mimeTypeMap[fileExtension] || 'image/jpeg';
    
  //   return { fileName, fileType };
  // };

  const handleImageSelection = (uri: string) => {
    const fileInfo = extractFileInfo(uri);
    setSelectedImage({
      uri,
      fileName: fileInfo.fileName,
      fileType: fileInfo.fileType
    });
  };

  const renderItem = ({ item }: { item: { uri: string } }) => (
    <TouchableOpacity onPress={() => handleImageSelection(item.uri)}>
      <Image source={{ uri: item.uri }} style={styles.imageThumb} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          // style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity
          disabled={!selectedImage}
          onPress={() => {
            if (selectedImage) {
              navigation.navigate('EditStory', { 
                imageUri: selectedImage.uri,
                fileName: selectedImage.fileName,
                fileType: selectedImage.fileType
              });
            }
          }}
        >
          <LinearGradient
            colors={['#A4508B', '#5F0A87']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.nextButtonText}>Next</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Selected Image Preview */}
      <View style={styles.previewContainer}>
        {selectedImage ? (
          <Image source={{ uri: selectedImage.uri }} style={styles.selectedImage} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={{ color: '#aaa' }}>No image selected</Text>
          </View>
        )}
        {selectedImage && (
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editText}>EDIT</Text>
            <Icon name="square-edit-outline" size={16} color="#000" style={{ marginLeft: 5 }} />
          </TouchableOpacity>
        )}
      </View>

      {/* Toolbar */}
      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.dropdown}>
          <Text>Recent</Text>
          <Icon name="chevron-down" size={18} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Icon name="camera-outline" size={24} />
        </TouchableOpacity>
      </View>

      {/* Photo Grid */}
      <FlatList
        data={photos}
        renderItem={renderItem}
        keyExtractor={(item) => item.uri}
        numColumns={3}
        contentContainerStyle={{ paddingHorizontal: 4 }}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  header: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  buttonGradient: {
    marginBottom: 32,
    width: 100,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  previewContainer: {
    width: '100%',
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  selectedImage: {
    width: '95%',
    height: '100%',
    borderRadius: 12,
  },
  placeholder: {
    width: '95%',
    height: '100%',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButton: {
    position: 'absolute',
    bottom: 10,
    left: 25,
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  editText: {
    fontWeight: '600',
  },
  toolbar: {
    marginTop: 10,
    marginBottom: 5,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  imageThumb: {
    width: 120,
    aspectRatio: 0.5,
    marginVertical: 4,
    borderRadius: 8,
  },
});

export default StoryUploadScreen;