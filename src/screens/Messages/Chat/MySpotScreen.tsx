import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';



interface Contact {
  id: string;
  name: string;
  profileImage: any;
  isOnline: boolean;
  isSelected: boolean;
}

const MySpotScreen = () => {
  const navigation = useNavigation<NavigationProp<any>>();

  const [searchQuery, setSearchQuery] = useState('');
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: '1',
      name: 'Josiah Zayner',
      profileImage: "https://img.freepik.com/free-vector/tiktok-profile-picture-template_742173-4482.jpg?t=st=1754495917~exp=1754499517~hmac=5836fb3fcec9ec3999c61a8890970730cf62cf07a8019324c3a13fa6c56b0c84&w=2000",
      isOnline: true,
      isSelected: true,
    },
    {
      id: '2',
      name: 'Jillian Jacob',
      profileImage: "https://img.freepik.com/free-vector/gradient-professional-sarah-smith-linkedin-personal-profile-picture_742173-13011.jpg?t=st=1754495784~exp=1754499384~hmac=07dd3a9e03923971d328f0bc192b3bf707afccdd5a021474da58edfb1309c750&w=2000",
      isOnline: false,
      isSelected: true,
    },
    {
      id: '3',
      name: 'Victoria Hanson',
      profileImage: "https://img.freepik.com/premium-photo/beautiful-female-engineer-isolated-white-background_1239886-2909.jpg",
      isOnline: true,
      isSelected: false,
    },
    {
      id: '4',
      name: 'Victoria Hanson',
      profileImage: "https://img.freepik.com/free-vector/minimalist-geometric-judith-s-tiktok-profile-picture_742173-12131.jpg?t=st=1754496046~exp=1754499646~hmac=90e8bab2ebe2f329c74ea88bca37485777b982b6b18e9a6f6bbdc1ba2ca2149f&w=2000",
      isOnline: false,
      isSelected: true,
    },
    // {
    //   id: '5',
    //   name: 'Peter Landt',
    //   profileImage: require('../../assests/images/Profile/gamer.png'),
    //   isOnline: false,
    //   isSelected: false,
    // },
    // {
    //   id: '6',
    //   name: 'Janice Nelson',
    //   profileImage: require('../../assests/images/Profile/female.jpg'),
    //   isOnline: false,
    //   isSelected: false,
    // },
    // {
    //   id: '7',
    //   name: 'James Norris',
    //   profileImage: require('../../assests/images/Profile/gamer.png'),
    //   isOnline: true,
    //   isSelected: false,
    // },
  ]);

  const selectedContacts = contacts.filter(contact => contact.isSelected);

  const toggleContactSelection = (contactId: string) => {
    setContacts(prevContacts =>
      prevContacts.map(contact =>
        contact.id === contactId
          ? { ...contact, isSelected: !contact.isSelected }
          : contact
      )
    );
  };

  const removeSelectedContact = (contactId: string) => {
    setContacts(prevContacts =>
      prevContacts.map(contact =>
        contact.id === contactId
          ? { ...contact, isSelected: false }
          : contact
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        {/* <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity> */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <TextInput
          style={styles.searchInput}
          placeholder="Find Special One"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Selected Contacts */}
      {selectedContacts.length > 0 && (
        <View style={styles.selectedContactsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.selectedContactsRow}>
              {selectedContacts.map(contact => (
                <View key={contact.id} style={styles.selectedContactTag}>
                  <Text style={styles.selectedContactName}>{contact.name}</Text>
                  <TouchableOpacity
                    onPress={() => removeSelectedContact(contact.id)}
                    style={styles.removeButton}
                  >
                    <Text style={styles.removeButtonText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      )}

      {/* Contact List */}
      <ScrollView style={styles.contactList} showsVerticalScrollIndicator={false}>
        {contacts.map(contact => (
          <TouchableOpacity
            key={contact.id}
            style={styles.contactItem}
            onPress={() => toggleContactSelection(contact.id)}
          >
            <View style={styles.contactInfo}>
              <View style={styles.profileImageContainer}>
                <Image source={{uri : contact.profileImage}} style={styles.profileImage} />
                {contact.isOnline && <View style={styles.onlineIndicator} />}
              </View>
              <Text style={styles.contactName}>{contact.name}</Text>
            </View>
            <View style={[styles.checkbox, contact.isSelected && styles.checkboxSelected]}>
              {contact.isSelected && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        {/* <TouchableOpacity style={styles.createSpotButton}>
          <Text style={styles.createSpotButtonText}>Create Spot</Text>
        </TouchableOpacity> */}
        <TouchableOpacity activeOpacity={0.8} style={styles.sendMessageButton}>
          <LinearGradient
            colors={['#A4508B', '#5F0A87']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.nextButtonText}>Create Spot</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.8} style={styles.sendMessageButton}>
          <LinearGradient
            colors={['#A4508B', '#5F0A87']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.nextButtonText}>Send Message</Text>
          </LinearGradient>
        </TouchableOpacity>
        {/* <TouchableOpacity style={styles.sendMessageButton}>
          <Text style={styles.sendMessageButtonText}>Send Message</Text>
        </TouchableOpacity> */}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    marginRight: 12,
    padding: 4,
  },
  backButtonText: {
    fontSize: 20,
    color: '#333',
    fontWeight: 'bold',
  },
  searchInput: {
    flex: 1,
    height: 40,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
  },
  selectedContactsContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  selectedContactsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  selectedContactTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  selectedContactName: {
    fontSize: 14,
    color: '#333',
    marginRight: 4,
  },
  removeButton: {
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    fontSize: 14,
    color: '#000',
    fontWeight: 'bold',
  },
  contactList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileImageContainer: {
    position: 'relative',
    marginRight: 12,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    left: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#fff',
  },
  contactName: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#6200EE',
    borderColor: '#6200EE',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  createSpotButton: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#6200EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  createSpotButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  sendMessageButton: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    marginBottom: 30,
    // backgroundColor: '#6200EE',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  sendMessageButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonGradient: {
    // width: 130,
    flex: 1,
    height: 45,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default MySpotScreen;