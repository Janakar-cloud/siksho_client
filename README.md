# skisho_client_v1
npx react-native start
npx react-native run-android
npx react-native run-ios
# To see console logs
adb logcat *:S ReactNative:V ReactNativeJS:V
alternate : 
adb logcat \*:S ReactNative:V ReactNativeJS:V
adb -s 8e4b82b2 logcat -c && adb -s 8e4b82b2 logcat '*:S' ReactNative:V ReactNativeJS:V

#get mac ip
ipconfig getifaddr en0


# Build the Debug APK
cd android
./gradlew assembleDebug
result : android/app/build/outputs/apk/debug/app-debug.apk


# Build the Release APK
cd android
./gradlew assembleRelease   
result : android/app/build/outputs/apk/release/app-release.apk

# clear build chache
cd android
./gradlew clean build

# check versions 
cd android
./gradlew --version

# To Generate a Keystore
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000







