import { context, setupShell } from "./state.mjs";
import { setupInstall } from "./installable.mjs";
import { setupExperienceNav } from "./experience-nav.mjs";
import { setupMobileMenu } from "./mobile-menu.mjs";
import { setupEffects } from "./effects.mjs";
import { setupMagicSky } from "./magic-sky.mjs";
import { setupCollectionMotion } from "./collection-motion.mjs";

setupShell();
setupMobileMenu();
setupExperienceNav();
setupInstall();
setupEffects();
setupMagicSky();
setupCollectionMotion();
document.addEventListener("reading:completed", (event) => context.record(event.detail));

for (const photo of document.querySelectorAll(".card-artwork")) {
  function showArtwork() {
    if (photo.naturalWidth) photo.closest(".card-side").classList.add("has-card-artwork");
  }

  if (photo.complete) showArtwork();
  else photo.addEventListener("load", showArtwork, { once: true });
}
