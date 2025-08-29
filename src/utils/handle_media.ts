export const extractFileInfo = (uri: string): { fileName: string; fileType: string } => {
    const uriParts = uri.split('/');
    const fileName = uriParts[uriParts.length - 1];
    const fileExtension = fileName.split('.').pop()?.toLowerCase() || '';
    const mimeTypeMap: { [key: string]: string } = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      gif: 'image/gif',
      webp: 'image/webp',
      bmp: 'image/bmp',
      heic: 'image/heic',
      heif: 'image/heif',
    };
    const fileType = mimeTypeMap[fileExtension] || 'image/jpeg';
    return { fileName, fileType };
  };