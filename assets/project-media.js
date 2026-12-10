if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const video of document.querySelectorAll("video[data-video][loop]")) {
    video.autoplay = false;
    video.pause();
    video.controls = true;
  }
}
