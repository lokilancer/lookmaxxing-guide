export function initShare() {
  const button = document.querySelector('#share-button');
  if (!button) return;
  button.addEventListener('click', async () => {
    const shareData = { title: document.title, text: 'A practical, healthy guide to everyday confidence.', url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareData.url);
        button.setAttribute('aria-label', 'Link copied');
        button.title = 'Link copied';
        window.setTimeout(() => {
          button.setAttribute('aria-label', 'Share this guide');
          button.title = 'Share';
        }, 1800);
      } else {
        window.prompt('Copy this link:', shareData.url);
      }
    } catch (error) {
      if (error.name !== 'AbortError') console.error('Could not share this guide.', error);
    }
  });
}
