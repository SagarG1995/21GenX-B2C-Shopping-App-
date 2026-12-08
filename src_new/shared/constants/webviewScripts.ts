export const DEFAULT_INJECTED_JAVASCRIPT = `
  window.ReactNativeWebView.postMessage(document.body.scrollHeight);
  const style = document.createElement('style');
  style.innerHTML = \`     
    p {
        color: black; font-size: 12px;
    }
    li {
        color: black; font-size: 12px;
    }
  \`;
  document.head.appendChild(style);
  true;
`;

export const A_PLUS_INJECTED_JAVASCRIPT = `
  window.ReactNativeWebView.postMessage(document.body.scrollHeight.toString());  
  true;
`;

export const INJECTED_JAVASCRIPT_FOR_DOWNLOAD = `
(function() {

    // --- NEW: detect content height ---
    function sendHeight() {
      const height = document.body.scrollHeight || document.documentElement.scrollHeight;
      window.ReactNativeWebView.postMessage("HEIGHT:" + height);
    }

    // Try multiple times because DOM loads dynamically
    setTimeout(sendHeight, 300);
    setTimeout(sendHeight, 800);
    setTimeout(sendHeight, 1500);
  
})();
true;
`;

export const INJECTED_JAVASCRIPT_FOR_BRAND_CMS = `
(function () {

  function prepareVideos() {
    document.querySelectorAll('video').forEach(function(video) {

      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      video.setAttribute('x5-playsinline', 'true');

      video.playsInline = true;

      video.removeAttribute('autoplay');
    });
  }

  function sendHeight() {
    const height = document.body.scrollHeight;
    window.ReactNativeWebView.postMessage("HEIGHT:" + height);
  }

  prepareVideos();

  setTimeout(function () {
    prepareVideos();
    sendHeight();
  }, 500);

})();
true;
`;
