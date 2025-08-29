import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Switch,
  Dimensions,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
  Button,
  ActivityIndicator,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import EIcon from 'react-native-vector-icons/Feather';
import colors from '../../../assests/colors';
// import GradientButton from '@/app/screens/commonScreens/GradientButton';
import globalStyles from '../../../assests/globalStyles';
import { useRoute, useNavigation } from '@react-navigation/native';
import { updateUserDetails } from '../../../services/PostAndFeedService';

const { width } = Dimensions.get("window");

const EditProfileStatic = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { user_data } = route.params;
  // console.log("hiiii",!user_data1);
  const [user, setUser] = useState({});

  useEffect(() => {
    if (!user_data){
      console.log("api call");
    }else{
      setUser(user_data)
    }
  }, [user_data]);

  const handle_save = async() =>{
    try {
      const result =  await updateUserDetails(user);
      if (result) {
        navigation.goBack()
      }else{
        Alert.alert("Try Again after some time")
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  }
  

  const handleChange = (field, value) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : null}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={[{ flexGrow: 1 }, styles.scrollContent]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <TouchableOpacity style={globalStyles.common_row} onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={23} style={styles.icon} />
            <Text style={globalStyles.setting_title}>&nbsp;&nbsp;Edit Profile</Text>
          </TouchableOpacity>

          <Icon name="settings-outline" size={24} color="#000" onPress={() => navigation.navigate('OverAllOptions')}/>
        </View>

        <TextInput
          style={[styles.textInput, styles.textArea]}
          placeholder="Good times, great friends, and making memories"
          multiline
          numberOfLines={4}
          placeholderTextColor="#aaa"
          value={user.bio || ''}
          onChangeText={text => handleChange('bio', text)}
        />

        {/* User ID Field */}
        <View style={styles.horizontalFieldContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            <Text style={styles.userIdText}>
              @{user.username ? user.username : 'Not set'}
            </Text>
          </ScrollView>
          <Text style={styles.rightLabel}>User ID</Text>
        </View>
        <View style={styles.underline} />

        {/* User Name Field */}
        <View style={styles.inputRow}>
          <Text style={styles.input_label}>User Name</Text>
          <TextInput
            style={[styles.textInput, styles.inputField]}
            value={user.full_name || ''}
            onChangeText={text => handleChange('full_name', text)}
            placeholder="User Name"
          />
        </View>

        <View style={styles.togglerow}>
          <Text style={styles.label}>Profile Mode</Text>
          <Switch value={user.profile_mode} onValueChange={val => handleChange('profile_mode', val)} />
        </View>

        <TouchableOpacity style={styles.dropdownRow}>
          <Text style={styles.label}>Who can message</Text>
          <View style={globalStyles.common_row}>
            <TextInput
              style={styles.dropdownText}
              value={user.can_message || ''}
              onChangeText={text => handleChange('can_message', text)}
              placeholder="Not set"
              underlineColorAndroid="transparent"
              multiline={false}
            />
            <Icon name="caret-down" size={20} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.dropdownRow}>
          <Text style={styles.label}>Profile Category</Text>
          <View style={globalStyles.common_row}>
            <TextInput
              style={styles.dropdownText}
              value={user.profile_category || ''}
              onChangeText={text => handleChange('profile_category', text)}
              placeholder="Not set"
              underlineColorAndroid="transparent"
              multiline={false}
            />
            <Icon name="caret-down" size={20} />
          </View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>CONTACT INFORMATION</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Phone Number"
            placeholderTextColor="#aaa"
            value={user.mobile_number || ''}
            onChangeText={text => handleChange('mobile_number', text)}
          />
          <View style={[globalStyles.common_row, styles.plusIcon]}>
            <EIcon name="phone" size={18} />
            <Icon name="caret-down" size={18} />
          </View>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Email Address"
            placeholderTextColor="#aaa"
            value={user.email || ''}
            onChangeText={text => handleChange('email', text)}
          />
          <View style={[globalStyles.common_row, styles.plusIcon]}>
            <EIcon name="users" size={18} />
            <Icon name="caret-down" size={18} />
          </View>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="WhatsApp"
            placeholderTextColor="#aaa"
            value={user.alternate_contact || ''}
            onChangeText={text => handleChange('alternate_contact', text)}
          />
          <View style={[globalStyles.common_row, styles.plusIcon]}>
            <EIcon name="lock" size={18} />
            <Icon name="caret-down" size={18} />
          </View>
        </View>

        <View style={styles.togglerow}>
          <Text style={styles.sectionTitle}>LINKS</Text>
          <Icon name="add-outline" size={24} color="#8A2BE2" />
        </View>

        <View>
          <Text style={{ color: '#aaa' }}>Sample Link Title</Text>
          <TextInput style={styles.input} placeholder="https://example.com" readOnly />
          <TouchableOpacity style={styles.editIcon}>
            <EIcon name="edit" size={21} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={globalStyles.Buttonoutline} onPress={handle_save}>
          <Text style={globalStyles.ButtonOutlineText}>Save</Text>
        </TouchableOpacity>

        <Modal animationType="slide" transparent={true} visible={false}>
          <TouchableWithoutFeedback>
            <View style={globalStyles.modalcontainer}>
              <View style={styles.modal}>
                <View style={styles.modaltopBar} />
                <Text style={styles.modalheader}>Add Link</Text>
                <TextInput style={styles.modalinput} placeholder="Link Title" placeholderTextColor="#C0C0C0" />
                <TextInput style={styles.modalinput} placeholder="Website URL" placeholderTextColor="#C0C0C0" />
                <TouchableOpacity style={styles.modalbutton}>
                  <Button text="Save" colors={[colors.gradientcolor1, colors.gradientcolor2]} style={globalStyles.ButtonText} />
                  {/* <GradientButton text="Save" colors={[colors.gradientcolor1, colors.gradientcolor2]} style={globalStyles.ButtonText} /> */}
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  textInput: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 10 },
  textArea: { height: 80 },
  inputRow: { marginBottom: 10 },
  input_label: { fontSize: 12, color: '#666', marginBottom: 5 },
  togglerow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 15 },
  dropdownRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 10 },
  dropdownText: { marginRight: 10 },
  label: { fontSize: 16, color: '#333' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  inputContainer: { position: 'relative', marginBottom: 10 },
  plusIcon: { position: 'absolute', right: 10, top: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 10 },
  editIcon: { position: 'absolute', right: 10, top: 35 },
  modal: { backgroundColor: '#fff', borderRadius: 8, padding: 20, alignItems: 'center' },
  modaltopBar: { width: 50, height: 5, backgroundColor: '#ccc', borderRadius: 5, marginBottom: 10 },
  modalheader: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  modalinput: { width: '100%', borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 10 },
  modalbutton: { width: '100%', marginTop: 10 },
  horizontalFieldContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 0,
    marginTop: 10,
    justifyContent: 'space-between',
  },
  horizontalScroll: {
    flex: 1,
    minHeight: 30,
  },
  userIdText: {
    fontSize: 16,
    color: '#222',
    fontWeight: '500',
    paddingVertical: 2,
  },
  userNameText: {
    fontSize: 16,
    color: '#222',
    fontWeight: '400',
    paddingVertical: 2,
  },
  rightLabel: {
    fontSize: 13,
    color: '#bbb',
    marginLeft: 10,
    alignSelf: 'flex-end',
  },
  underline: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginBottom: 10,
    marginTop: 0,
  },
  inputField: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  scrollContent: {
    paddingBottom: 50, // Adjust this value for more/less gap
  },
});

export default EditProfileStatic;