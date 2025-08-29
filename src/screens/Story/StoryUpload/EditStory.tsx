import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
// You can replace these with your icon library or SVGs
// import Icon from 'react-native-vector-icons/MaterialIcons';


const EditStory = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { imageUri, fileName, fileType } = route.params as { imageUri: string, fileName: string, fileType: string };
  // const { imageUri, fileName, fileType } = route.params;
  const move_next = () =>{
    // console.log("test : ", imageUri, fileName, fileType);
    navigation.navigate('PostStory', {imageUri, fileName, fileType})
  }
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        {/* <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.icon}>{'<'}</Text>
        </TouchableOpacity> */}
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <Icon name="chevron-left" size={32} color="#333" />
        </TouchableOpacity>
        <View style={styles.topBarRight}>
          <TouchableOpacity>
            <Icon name="share-variant" size={24} color="#222" style={{marginHorizontal: 8}} />
          </TouchableOpacity>
          <LinearGradient
            colors={["#A259C9", "#FF6F91"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.nextButton}
          >
            <TouchableOpacity onPress={move_next}>
              <Text style={styles.nextText}>Next</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>

      {/* Main Image */}
      <View style={styles.imageContainer}>
        {imageUri ? 
        <Image
          source={{uri : imageUri}}
          style={styles.image}
          resizeMode="cover"
        />
        :
        <Image
          source={require('../../../assests/images/story/Story.png')}
          style={styles.image}
          resizeMode="cover"
        />
      }
      </View>

      {/* Bottom Icon Row */}
      <View style={styles.iconRow}>
        <TouchableOpacity><Text style={styles.icon}>T</Text></TouchableOpacity>
        <Icon name="map-marker-outline" size={25} color="#000"/>
        <TouchableOpacity><Text style={styles.icon}>🔗</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.icon}>😊</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.icon}>@</Text></TouchableOpacity>
      </View>

      {/* Bottom Buttons */}
      <View style={styles.buttonRow}>
        {/* <TouchableOpacity style={styles.enhanceButton}>
          <Text style={styles.buttonText}>Enhance</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cropButton}>
          <Text style={styles.buttonText}>Crop</Text>
        </TouchableOpacity> */}
        <TouchableOpacity style={styles.enhanceButton}>
          <LinearGradient
            colors={['#A4508B', '#5F0A87']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.actionButtonGradient}
          >
            <Icon name="star" size={22} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.actionText}>Enhance</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={styles.enhanceButton}>
          <LinearGradient
            colors={['#A4508B', '#5F0A87']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.actionButtonGradient}
          >
            <Icon name="crop" size={22} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.actionText}>Crop</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    height: 50,
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    fontSize: 22,
    marginHorizontal: 8,
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '75%',
    height: '90%',
    borderRadius: 12,
    backgroundColor: '#eee',
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 12,
    marginHorizontal: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
    marginHorizontal: 16,
  },
  enhanceButton: {
    flex: 1,
    marginRight: 8,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cropButton: {
    flex: 1,
    marginLeft: 8,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  nextButton: {
    borderRadius: 8,
    overflow: 'hidden',
    paddingVertical: 8,
    paddingHorizontal: 24,
    marginLeft: 8,
  },
  nextText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  actionButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
    marginHorizontal: 8,
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  
});

export default EditStory;
