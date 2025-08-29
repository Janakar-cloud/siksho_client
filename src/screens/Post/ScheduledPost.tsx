import { View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView, ScrollView, Dimensions } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'

const ScheduledPost = () => {
  const navigation = useNavigation();

  // Sample data array
  const scheduledPosts = [
    {
      id: 1,
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      title: 'Park Adventure',
      scheduledTime: '2:00 PM'
    },
    {
      id: 2,
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      title: 'City Views',
      scheduledTime: '4:30 PM'
    },
    {
      id: 3,
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      title: 'Nature Walk',
      scheduledTime: '6:00 PM'
    },
    {
      id: 4,
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      title: 'Sunset Moments',
      scheduledTime: '7:15 PM'
    },
    {
      id: 5,
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      title: 'Urban Life',
      scheduledTime: '8:45 PM'
    },
    {
      id: 6,
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      title: 'Night City',
      scheduledTime: '9:30 PM'
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-back" size={24} color="#2D1B69" />
          <Text style={styles.headerTitle}>Schedule Post</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.calendarButton}>
          <Icon name="calendar-outline" size={24} color="#2D1B69" />
        </TouchableOpacity>
      </View>

      {/* Today Section */}
      <View style={styles.todaySection}>
        <Text style={styles.todayText}>Today</Text>
      </View>

      {/* Scrollable Images */}
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          {scheduledPosts.map((post, index) => {
            // Create rows of 2 images
            if (index % 2 === 0) {
              const nextPost = scheduledPosts[index + 1];
              return (
                <View key={post.id} style={styles.imageRow}>
                  <View style={styles.imageCard}>
                    <Image 
                      source={{ uri: post.imageUrl }}
                      style={styles.postImage}
                      resizeMode="cover"
                    />
                    <Text style={styles.imageTitle}>{post.title}</Text>
                    <Text style={styles.imageTime}>{post.scheduledTime}</Text>
                  </View>
                  {nextPost && (
                    <View style={styles.imageCard}>
                      <Image 
                        source={{ uri: nextPost.imageUrl }}
                        style={styles.postImage}
                        resizeMode="cover"
                      />
                      <Text style={styles.imageTitle}>{nextPost.title}</Text>
                      <Text style={styles.imageTime}>{nextPost.scheduledTime}</Text>
                    </View>
                  )}
                </View>
              );
            }
            return null;
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginLeft: 8,
  },
  calendarButton: {
    padding: 8,
  },
  todaySection: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
  },
  todayText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
  },
  scrollContainer: {
    flex: 1,
  },
  imageContainer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },
  imageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  postImage: {
    width: (Dimensions.get('window').width - 48) / 2, // Screen width minus padding and gap
    height: 200,
    borderRadius: 12,
  },
  imageCard: {
    width: (Dimensions.get('window').width - 48) / 2,
    alignItems: 'center',
  },
  imageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginTop: 8,
    textAlign: 'center',
  },
  imageTime: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
    textAlign: 'center',
  },
});

export default ScheduledPost