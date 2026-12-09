export const getImageSrc = (input) => {
  return new URL(`../assets/img/${input}`, import.meta.url).href;
}

export const checkIfExistingImage = (url) => {
  return new Promise((resolve) => {
    // Handle empty or non-string inputs immediately
    if (!url || typeof url !== 'string') {
      resolve(false);
      return;
    }

    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}