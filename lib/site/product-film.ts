import { $, prefersReducedMotion } from "@/lib/dom";

/** Slide 03 film: plays only while its slide is showing. */
export function initProductFilm() {
  const video = $<HTMLVideoElement>(".s3 video");
  if (prefersReducedMotion()) {
    video.remove();
    return;
  }
  video.muted = true;
  const scene = $(".scene.s3");
  const sync = () => {
    if (scene.classList.contains("cur")) {
      video
        .play()
        .then(() => video.classList.add("go"))
        .catch(() => {});
    } else video.pause();
  };
  new MutationObserver(sync).observe(scene, { attributes: true, attributeFilter: ["class"] });
  setTimeout(sync, 300);
}
