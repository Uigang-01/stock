(function () {
  const STORAGE_BASE_URL = 'https://hwiyygwtgptlhnojftwe.supabase.co/storage/v1/object/public/site-assets';

  const assets = {
    background: `${STORAGE_BASE_URL}/background.jpg`,
    profile1: `${STORAGE_BASE_URL}/profile1.jpg`,
    profile2: `${STORAGE_BASE_URL}/profile2.jpg`,
  };

  document.documentElement.style.setProperty('--site-background-image', `url("${assets.background}")`);

  const imageMap = {
    'profile1.jpg': assets.profile1,
    'profile2.jpg': assets.profile2,
  };

  document.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src');
    if (imageMap[src]) {
      img.src = imageMap[src];
    }
  });
})();
