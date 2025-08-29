#!/bin/bash

# Create directories and copy files for all packages
PACKAGES=(
    "@react-native-async-storage/async-storage"
    "@react-native-camera-roll/camera-roll"
    "react-native-gesture-handler"
    "react-native-permissions"
    "react-native-reanimated"
    "react-native-vector-icons"
)

for package in "${PACKAGES[@]}"; do
    echo "Processing $package..."
    
    # Create directory
    mkdir -p "node_modules/$package/android/build/generated/source/codegen/jni"
    
    # Copy CMakeLists.txt
    cp android/app/build/generated/source/codegen/jni/CMakeLists.txt "node_modules/$package/android/build/generated/source/codegen/jni/"
    
    # Copy specific files for each package
    case $package in
        "@react-native-async-storage/async-storage")
            cp android/app/build/generated/source/codegen/jni/rnasyncstorage* "node_modules/$package/android/build/generated/source/codegen/jni/"
            ;;
        "@react-native-camera-roll/camera-roll")
            cp android/app/build/generated/source/codegen/jni/rncameraroll* "node_modules/$package/android/build/generated/source/codegen/jni/"
            ;;
        "react-native-gesture-handler")
            cp android/app/build/generated/source/codegen/jni/rngesturehandler_codegen* "node_modules/$package/android/build/generated/source/codegen/jni/"
            ;;
        "react-native-permissions")
            cp android/app/build/generated/source/codegen/jni/RNPermissionsSpec* "node_modules/$package/android/build/generated/source/codegen/jni/"
            ;;
        "react-native-reanimated")
            cp android/app/build/generated/source/codegen/jni/rnreanimated* "node_modules/$package/android/build/generated/source/codegen/jni/"
            ;;
        "react-native-vector-icons")
            cp android/app/build/generated/source/codegen/jni/RNVectorIconsSpec* "node_modules/$package/android/build/generated/source/codegen/jni/"
            ;;
    esac
done

echo "Codegen files copied successfully!" 