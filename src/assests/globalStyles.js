// globalStyles.js
import { StyleSheet, Dimensions } from 'react-native';
import colors from './colors';
const { width } = Dimensions.get("window");
const { height } = Dimensions.get('window');
const globalStyles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    textAlign: 'center',
    backgroundColor: colors.white,
  },
  // Text inside the input field
  inputText: {
    flex: 1,
    padding: 10,
    fontSize: 14,
    color: "#333",
  },
  label:{
    fontSize: 12,
  },
  buttonContainer: {
    width: '100%',
    marginTop: 30
  },
  ButtonDesign: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  ButtonText: {
    color: colors.white,
    fontWeight: "bold",
  },
  Buttonoutline: {
    borderWidth: 1,
    borderColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20
  },
  ButtonOutlineText: {
    color: colors.primary,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    width: width - 40,
    alignSelf: "center",
  },
  linkText: {
    textAlign: "center",
    color: colors.primary,
    marginBottom: 20,
    margin: 20
  },
  DisabledButton: {
    backgroundColor: colors.grey, // Light gray background when disabled
    opacity: 1,
  },
  // form error msg
  errorText: {
    color: 'red',
    marginTop: -10,
    fontSize: 12,

  },
  // Back iocn 
  backIconContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 1,
    backgroundColor: "#d3d3d3", // Light grey background
    borderRadius: 50, // Makes it rounded
    padding: 10, // Adjust padding for size
    justifyContent: "center",
    alignItems: "center",
    height: 40,
    width: 40
  },
  setting_backIcon: {
    position: "absolute",
    top: 20,
    left: 20,
    zIndex: 1,
  },
  setting_title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  common_row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 5
  },
  //   Login Styles
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: colors.primary,
    textAlign: "center",
    marginBottom: 10,
    // width:"80%"
  },
  //   Get Mobile Number 
  NumberContainer: {
    flex: 1,
    // justifyContent: "center",
    // alignItems: "center",
    backgroundColor: "#fff",
    justifyContent: 'left',
    padding: 20,
    height: height * 0.5,

  },
  inputWithCountryCode: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingLeft: 10,
    paddingVertical: 12,
    fontSize: 16,
    width: '25%',
  },
  countryCodeDropdown: {
    width: '20%',
    paddingRight: 10,
  },
  numberScreeninput: {
    fontSize: 36,
    textAlign: 'center'
  },
  Number_section1: {
    flex: 1,
    alignItems: "center",
  },
  Number_title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#6c1c8c",
    marginBottom: 20,
  },
  Number_title2: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#6c1c8c",
    marginBottom: 20,
  },
  Number_subtitle: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
    marginBottom: 30,
  },
  Number_subtitle2: {
    fontSize: 11,
    color: "#999",
    textAlign: "center",
    marginBottom: 30,
  },
  getOtpBtn: {
    padding: 15,
    borderRadius: 10,
    width: width - 40,
  },
  getOtpBtnDisabled: {
    backgroundColor: '#D3D3D3', // Light gray background when disabled
    opacity: 1,
  },
  textInbtn: { color: colors.white, fontSize: 16, textAlign: 'center' },
  backButtonText: {
    color: colors.white,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    color: "#999",
    marginBottom: 30,
    textAlign: "center",
    fontWeight: "normal",
    flexWrap: "wrap",
  },

  //  Modal Styles
  modalcontainer: {
    flex: 1,
    justifyContent: 'flex-end',
    // backgroundColor: 'rgba(0,0,0,0.5)',
    backgroundColor: 'transparent',
  },




});



export default globalStyles;