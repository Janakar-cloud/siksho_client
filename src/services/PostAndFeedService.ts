import axios from 'axios';
import config from '../config/apiConfig';
import { getUser } from '../utils/storage';

export const memories: string[] = [];



export const getMediaPosts = async (userId?: string) => {
  const access_token = await getUser('access_token');
  const refresh_token = await getUser('refresh_token');
  const URL = userId ? `${config.BASE_URL}/media/posts?user_id=${userId}` : `${config.BASE_URL}/media/posts`;
  const response = await axios.get(URL, {
    headers: {
      'Authorization': `Bearer ${access_token}`,
      'Refresh-Token': refresh_token,
      'Content-Type': 'application/json',
    },
  });
  return response;
  // try {
  // } catch (error) {
  //   console.error('Error fetching media posts:', error);
  //   throw error;
  // }
};

export const getUserDetails = async () => {
  const access_token = await getUser('access_token');
  const refresh_token = await getUser('refresh_token');
  console.log("config.BASE_URL:", config.BASE_URL);
  
  const response = await axios.get(`${config.BASE_URL}/api/user/details`, {
    headers: {
      'Authorization': `Bearer ${access_token}`,
      'Refresh-Token': refresh_token,
    },
  });
  return response;
  // try {
  // } catch (error) {
  //   console.error('Error fetching user details:', error);
  //   throw error;
  // }
};

export const updateUserDetails = async (payload: any) => {
  try {
    const access_token = await getUser('access_token');
    const refresh_token = await getUser('refresh_token');
    const response = await axios.put(`${config.BASE_URL}/api/user/profile`, payload, {
      headers: {
        'Authorization': `Bearer ${access_token}`,
        'Refresh-Token': refresh_token,
        'Content-Type': 'application/json',
      }
    });
    if (response.status == 200){
      return response.data;
    }else{
      return null
    }
  } catch (error: any) {
    // return null
    throw error;
  }
};

export const getOtherUserProfile = async (userId: string) => {
  const access_token = await getUser('access_token');
  const refresh_token = await getUser('refresh_token');
  const response = await axios.get(`${config.BASE_URL}/api/user/details?user_id=${userId}`, {
    headers: {
      'Authorization': `Bearer ${access_token}`,
      'Refresh-Token': refresh_token,
    },
  });
  return response;
  // try {
  // } catch (error) {
  //   console.error('Error fetching user details:', error);
  //   throw error;
  // }
};

// Test function that mimics the exact curl command
// export const testFollowUnfollowWithCurl = async (userId: string, follow_status: string) => {
//   try {
//     const access_token = await getUser('access_token');
//     const refresh_token = await getUser('refresh_token');
    
//     console.log("=== Testing with fetch (curl-like) ===");
//     console.log("URL:", `${config.BASE_URL}/user_profile/${userId}/actions`);
//     console.log("Body:", JSON.stringify({ action: follow_status }));
    
//     const response = await fetch(`${config.BASE_URL}/user_profile/${userId}/actions`, {
//       method: 'POST',
//       headers: {
//         'Authorization': `Bearer ${access_token}`,
//         'Refresh-Token': refresh_token,
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({ action: follow_status }),
//     });
    
//     console.log("Fetch response status:", response.status);
//     const responseData = await response.json();
//     console.log("Fetch response data:", responseData);
    
//     if (!response.ok) {
//       throw new Error(`HTTP ${response.status}: ${JSON.stringify(responseData)}`);
//     }
    
//     return responseData;
//   } catch (error: any) {
//     console.error('Fetch test error:', error);
//     throw error;
//   }
// };

export const followUnfollowUser = async (userId: string, follow_status: string) => {
  const access_token = await getUser('access_token');
  const refresh_token = await getUser('refresh_token');
  
  // Decode the JWT token to get the current user's ID
  const tokenPayload = JSON.parse(atob(access_token.split('.')[1]));
  const currentUserId = tokenPayload.user_id;
  
  // Prevent following yourself
  if (userId === currentUserId) {
    throw new Error('You cannot follow yourself');
  }
  
  const requestConfig = {
    headers: {
      'Authorization': `Bearer ${access_token}`,
      'Refresh-Token': refresh_token,
      'Content-Type': 'application/json',
    },
  };
  
  
  const response = await axios.post(`${config.BASE_URL}/user_profile/${userId}/actions`, {
    "action": follow_status,
  }, requestConfig);
  
  return response;
  // try {
  // } catch (error: any) {
  //   throw error;
  // }
};

export const getMediaFeed = async () => {
  const access_token = await getUser('access_token');
  const refresh_token = await getUser('refresh_token');
  const response = await axios.get(`${config.BASE_URL}/media/feed`, {
    headers: {
      'Authorization': `Bearer ${access_token}`,
      'Refresh-Token': refresh_token,
    },
  });
  return response;
  // try {
  // } catch (error) {
  //   console.error('Error fetching media feed:', error);
  //   throw error;
  // }
};

export const getFriendsStory = async () => {
  const access_token = await getUser('access_token');
  const refresh_token = await getUser('refresh_token');
  const response = await axios.get(
    `${config.BASE_URL}/story/friends_story`,
    {
      headers: {
        'Authorization': `Bearer ${access_token}`,
        'Refresh-Token': `${refresh_token}`,
      },
    }
  );
  return response;
  // try {
  // } catch (error) {
  //   console.error('Error fetching friends story:', error);
  //   throw error;
  // }
};

export const getOwnStory = async () => {
  const access_token = await getUser('access_token');
  const refresh_token = await getUser('refresh_token');
  const response = await axios.get(
    `${config.BASE_URL}/story/stories`,
    {
      headers: {
        'Authorization': `Bearer ${access_token}`,
        'Refresh-Token': `${refresh_token}`,
      },
    }
  );
  return response;
  // try {
  // } catch (error: any) {
    // if (error.response?.status === 404) {
    //   console.log('No stories found, returning empty array');
    //   return { data: [] };
    // }
  //   console.error('Error fetching own story:', error);
  //   throw error;
  // }
};

export const uploadMediaPost = async (imagePath: string, post_information : any) => {
  try {
    const access_token = await getUser('access_token');
    const refresh_token = await getUser('refresh_token');
    
    const formData = new FormData();
    
    // Handle different types of image paths
    let imageUri, imageType, imageName;

    Object.keys(post_information).forEach((key) => {
      const value = post_information[key];
      formData.append(key, value);
    })
    
    if (typeof imagePath === 'string') {
      // If it's a string path (like from route params)
      const getFileExtension = (path: string) => {
        // Handle content:// URIs and regular file paths
        if (path.includes('content://')) {
          // For content:// URIs, default to jpg
          return 'jpg';
        }
        return path.split('.').pop()?.toLowerCase() || 'jpg';
      };
      
      const getMimeType = (extension: string) => {
        const mimeTypes: { [key: string]: string } = {
          'png': 'image/png',
          'jpg': 'image/jpeg',
          'jpeg': 'image/jpeg',
          'gif': 'image/gif',
          'webp': 'image/webp'
        };
        return mimeTypes[extension] || 'image/jpeg';
      };
      
      const fileExtension = getFileExtension(imagePath);
      imageUri = imagePath;
      imageType = getMimeType(fileExtension);
      imageName = `image.${fileExtension}`;
    } else {
      // If it's a bundled asset object
      imageUri = imagePath;
      imageType = 'image/jpeg';
      imageName = 'image.jpg';
    }
    
    console.log('File details:', { imageUri, imageType, imageName });
    
    // Create the image object exactly like the reference code
    const imageFile = {
      uri: imageUri,
      type: imageType,
      name: imageName,
    };
    
    // Append the file to FormData using 'img' as the field name
    formData.append('img', imageFile as any);
    
    console.log("FormData created with image:", imageFile);
    
    // Use fetch instead of axios for better FormData handling
    const response = await fetch(`${config.BASE_URL}/media/posts`, {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': `Bearer ${access_token}`,
        'Refresh-Token': refresh_token,
        'Content-Type': 'multipart/form-data',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const json = await response.json();
    console.log("Upload successful, response:", json);
    
    return json;
  } catch (error: any) {
    console.error('Error uploading media post:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      response: error.response?.data,
      status: error.response?.status
    });
    throw error;
  }
};


// Test function using bundled asset
export const testUploadWithBundledAsset = async (imageUri : any, post_information : any) => {
  // console.log('Testing with bundled asset -- >:', imageUri);
  // console.log('TfileType-- >:', fileType);
  
  // Use the actual imageUri passed from route params
  return await uploadMediaPost(imageUri, post_information);
};

export const uploadMediaStory = async (imagePath: string, post_information : any) => {
  try {
    const access_token = await getUser('access_token');
    const refresh_token = await getUser('refresh_token');
    
    const formData = new FormData();
    
    // Handle different types of image paths
    let imageUri, imageType, imageName;

    Object.keys(post_information).forEach((key) => {
      const value = post_information[key];
      formData.append(key, value);
    })
    
    if (typeof imagePath === 'string') {
      // If it's a string path (like from route params)
      const getFileExtension = (path: string) => {
        // Handle content:// URIs and regular file paths
        if (path.includes('content://')) {
          // For content:// URIs, default to jpg
          return 'jpg';
        }
        return path.split('.').pop()?.toLowerCase() || 'jpg';
      };
      
      const getMimeType = (extension: string) => {
        const mimeTypes: { [key: string]: string } = {
          'png': 'image/png',
          'jpg': 'image/jpeg',
          'jpeg': 'image/jpeg',
          'gif': 'image/gif',
          'webp': 'image/webp'
        };
        return mimeTypes[extension] || 'image/jpeg';
      };
      
      const fileExtension = getFileExtension(imagePath);
      imageUri = imagePath;
      imageType = getMimeType(fileExtension);
      imageName = `image.${fileExtension}`;
    } else {
      // If it's a bundled asset object
      imageUri = imagePath;
      imageType = 'image/jpeg';
      imageName = 'image.jpg';
    }
    
    console.log('File details:', { imageUri, imageType, imageName });
    
    // Create the image object exactly like the reference code
    const imageFile = {
      uri: imageUri,
      type: imageType,
      name: imageName,
    };
    
    // Append the file to FormData using 'img' as the field name
    formData.append('media', imageFile as any);
    
    console.log("FormData created with image:", imageFile);
    
    // Use fetch instead of axios for better FormData handling
    const response = await fetch(`${config.BASE_URL}/story/stories`, {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': `Bearer ${access_token}`,
        'Refresh-Token': refresh_token,
        'Content-Type': 'multipart/form-data',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const json = await response.json();
    console.log("Upload successful, response:", json);
    
    return json;
  } catch (error: any) {
    console.error('Error uploading media post:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      response: error.response?.data,
      status: error.response?.status
    });
    throw error;
  }
};



// curl --location 'http://localhost:5000/like/post' \
// --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiYzIxM2MzZjEtOGYwZS00NWVlLTlmOGItOTEwZjhjNzFjMGQwIiwiZXhwIjoxNzUyNDgzNDMzfQ.tawT_LUj6ZwQhPUD72EsXaaUUw2USU27iqa_jBEDzh4' \
// --header 'Refresh-Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiYzIxM2MzZjEtOGYwZS00NWVlLTlmOGItOTEwZjhjNzFjMGQwIiwiZXhwIjoxNzY3OTQ5MDMzfQ.ild5V8YO1nnjgJw_x1tz3y8XTfF-KuTQiWnP1g1Iitg' \
// --header 'Content-Type: application/json' \
// --data '{
//     "post_id":"239ce5e9-0b6a-4b4e-be48-fbc232ceecb8",
//     "action": "like"
// }'

// Like or unlike a post
export const likeOrUnlikePost = async (post_id: string, action: 'like' | 'unlike') => {
  const access_token = await getUser('access_token');
  const refresh_token = await getUser('refresh_token');
  const response = await axios.post(
    `${config.BASE_URL}/like/post`,
    {
      post_id,
      action,
    },
    {
      headers: {
        'Authorization': `Bearer ${access_token}`,
        'Refresh-Token': refresh_token,
        'Content-Type': 'application/json',
      },
    }
  );
  return response.data;
  // try {
  // } catch (error: any) {
  //   console.error('Error liking/unliking post:', error);
  //   throw error;
  // }
};