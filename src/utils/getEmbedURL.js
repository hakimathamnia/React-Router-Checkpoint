// Converts a normal YouTube link into an embed link for the iframe.
// Returns an empty string if the link is not a YouTube video.
const getEmbedURL = (url) => {
  const regex =
    /^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/;
  const match = url.trim().match(regex);

  return match ? `https://www.youtube.com/embed/${match[1]}` : '';
};

export default getEmbedURL;
