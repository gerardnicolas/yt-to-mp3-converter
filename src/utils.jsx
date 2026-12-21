// export function youtube_parser(url) {
//     const regExp = /(?:youtu\.be\/|v\/|\/u\/\w\/|embed\/|watch\?v=|watch\?.+&v=)([^#&?]{11})/;
//     const match = url.match(regExp);
//     return match ? match[1] : false;
// }

// export function youtube_parser(url) {
//   var regExp =
//     /((http|https)\:\/\/)?(?:[0-9A-Z-]+\.)?(?:youtu\.be\/|youtube(?:-nocookie)?\.com\S*[^\w\s-])([\w-]{11})(?=[^\w-]|$)(?![?=&+%\w.-]*(?:['"][^<>]*>|<\/a>))[?=&+%\w.-]*/gi;
//   return url.match(regExp) ? RegExp.$3 : false;
// }

export function youtube_parser(url) {
  if (typeof url !== 'string') return false;

  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch {
    return false;
  }

  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    return false;
  }

  const hostname = parsedUrl.hostname.toLowerCase();
  const isYouTubeHost =
    hostname === 'youtube.com' ||
    hostname.endsWith('.youtube.com') ||
    hostname === 'youtube-nocookie.com' ||
    hostname.endsWith('.youtube-nocookie.com');

  let videoId = '';
  if (hostname === 'youtu.be') {
    videoId = parsedUrl.pathname.split('/')[1] || '';
  } else if (isYouTubeHost && parsedUrl.pathname === '/watch') {
    videoId = parsedUrl.searchParams.get('v') || '';
  } else if (isYouTubeHost) {
    const pathMatch = parsedUrl.pathname.match(/^\/(?:shorts|embed|live|v)\/([^/]+)/);
    videoId = pathMatch ? pathMatch[1] : '';
  }

  return /^[\w-]{11}$/.test(videoId) ? videoId : false;
}

// // Supports ALL Youtube URLs including "shorts"
// export function youtube_parser(url) {
//   const regExp = /(?:v=|\/)([0-9A-Za-z_-]{11})(?:\?|&|$)/;
//   const match = url.match(regExp);
//   return match ? match[1] : false;
// }