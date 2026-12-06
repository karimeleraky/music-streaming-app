import * as ImagePicker from 'expo-image-picker';

// The only file that talks to the phone's camera and photo gallery (device feature).
// Both functions return the picked photo's uri, or null if the user cancelled.
// They throw an Error with a friendly message if permission is denied.

const OPTIONS = {
  mediaTypes: ['images'],
  allowsEditing: true, // let the user crop the photo
  aspect: [1, 1],      // square, like a playlist cover
  quality: 0.7,        // smaller file, still looks good
};

export async function takePhoto() {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    throw new Error('Camera permission is needed to take a cover photo.');
  }
  const result = await ImagePicker.launchCameraAsync(OPTIONS);
  return result.canceled ? null : result.assets[0].uri;
}

export async function pickFromGallery() {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    throw new Error('Gallery permission is needed to choose a cover photo.');
  }
  const result = await ImagePicker.launchImageLibraryAsync(OPTIONS);
  return result.canceled ? null : result.assets[0].uri;
}
