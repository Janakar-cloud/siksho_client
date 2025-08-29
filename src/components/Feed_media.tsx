import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions,
    Modal,
    TextInput,
  } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';



type FeedMediaProps = {
    isModalVisible: boolean;
    setIsModalVisible: (visible: boolean) => void;
    // handleStoryUpload: () => void;
    // handlePostUpload: () => void;
    // handleSchedulePost: () => void;
  };
  
const Feed_media = ({isModalVisible, setIsModalVisible}:FeedMediaProps) =>{
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
    
    const handlePostUpload = () => {
        setIsModalVisible(false);
        setTimeout(() => {
          navigation.navigate('PostUploadScreen');
        }, 300);
      };
    
      const handleStoryUpload = () => {
        setIsModalVisible(false);
        setTimeout(() => {
          navigation.navigate('StoryScreen');
        }, 300);
      };
    
    const handleSchedulePost = () => {
        setIsModalVisible(false);
        setTimeout(() => {
          navigation.navigate('ScheduledPost');
        }, 300);
      };
return(
    <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalVisible(false)}
    >
        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        {/* Touchable area to close modal when tapping outside */}
        <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() => setIsModalVisible(false)}
        />
        <View style={styles.modalContainer}>
            <LinearGradient
            colors={['#7B2FF2', '#F357A8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientContainer}
            >
                <View style={styles.buttonGrid}>
                    {/* Story */}
                    <TouchableOpacity 
                    style={styles.sliderButton}
                    onPress={handleStoryUpload}
                    >
                    <Ionicons name="add-circle-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
                    <Text style={styles.sliderButtonText}>Story</Text>
                    </TouchableOpacity>
                    {/* Post */}
                    <TouchableOpacity 
                    style={styles.sliderButton}  
                    onPress={handlePostUpload}
                    >
                    <Ionicons name="document-text-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
                    <Text style={styles.sliderButtonText}>Post</Text>
                    </TouchableOpacity>
                    {/* Live */}
                    <TouchableOpacity style={styles.sliderButton}>
                    <Ionicons name="tv-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
                    <Text style={styles.sliderButtonText}>Live</Text>
                    </TouchableOpacity>
                    {/* Drafts */}
                    <TouchableOpacity style={styles.sliderButton}>
                        <Ionicons name="image-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
                        <Text style={styles.sliderButtonText}>Drafts</Text>
                    </TouchableOpacity>
                </View>
                
                {/* Schedule Post - wider button spanning two columns */}
                <TouchableOpacity style={styles.scheduleButton} onPress={handleSchedulePost}>
                    <Ionicons name="time-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
                    <Text style={styles.sliderButtonText}>Schedule Post</Text>
                </TouchableOpacity>
                {/* <TouchableOpacity onPress={() => setIsModalVisible(false)} style={{ alignSelf: 'center', marginTop: 16 }}>
                    <Text style={{ color: '#fff', fontSize: 18 }}>Close</Text>
                </TouchableOpacity> */}
            </LinearGradient>
        </View>
        </View>
    </Modal>
)
}


const styles = StyleSheet.create({
    modalContainer: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        overflow: 'hidden',
        backgroundColor: 'white',
        padding: 0,
        height: 380, // Fixed height instead of minHeight
    },
    gradientContainer: {
        flex: 1,
        padding: 24,
        justifyContent: 'flex-start', // Changed from center to flex-start
        paddingTop: 32,
    },
    buttonGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 14,
    },
    sliderButton: {
        width: '47%',
        height: 100, // Fixed height instead of aspectRatio
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderRadius: 16,
        marginBottom: 16,
        justifyContent: 'center',
        alignItems: 'center',
      },
      scheduleButton: {
        width: '100%',
        height: 70,
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderRadius: 16,
        marginBottom: 16,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
      },
      sliderButtonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '500',
      },
      storyCountBadge: {
        position: 'absolute',
        top: -5,
        right: -5,
        backgroundColor: '#9223A9',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#fff',
      },
      storyCountText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
      }
})

export default Feed_media;