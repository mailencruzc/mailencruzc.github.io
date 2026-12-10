"use strict";

const { profile, demoReel, projects, videos, archive } = window.portfolio;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function link(label, url, className, arrow = "↗") {
  const anchor = element("a", className, label);
  anchor.href = url;
  const icon = element("span", "", arrow);
  icon.setAttribute("aria-hidden", "true");
  anchor.append(icon);
  return anchor;
}

for (const node of document.querySelectorAll("[data-profile]")) {
  node.textContent = profile[node.dataset.profile];
}
document.title = `${profile.name} — ${profile.role}`;
document.querySelector(".brand").setAttribute("aria-label", `${profile.name}, home`);
const email = document.getElementById("email-link");
email.textContent = profile.email;
email.href = `mailto:${profile.email}`;
for (const social of profile.socials) {
  const item = element("li");
  item.append(link(social.name, social.url, "external-link"));
  document.getElementById("social-links").append(item);
}

const resumeLink = document.getElementById("resume-link");
const resumeNote = document.getElementById("resume-note");
resumeLink.href = profile.resume.file;
resumeNote.hidden = !profile.resume.placeholder;
if (resumeNote.hidden) resumeLink.removeAttribute("aria-describedby");

const dialog = document.getElementById("lightbox");
const dialogTitle = document.getElementById("lightbox-title");
const dialogImage = document.getElementById("lightbox-image");
const dialogCaption = document.getElementById("lightbox-caption");
const previous = dialog.querySelector(".lightbox-prev");
const next = dialog.querySelector(".lightbox-next");
const close = dialog.querySelector(".lightbox-close");
let activeProject;
let activeIndex = 0;
let opener;
let swipeStart;

function updateLightbox() {
  const images = activeProject.images;
  const image = images[activeIndex];
  dialogImage.src = image.full || image.src;
  dialogImage.alt = image.alt;
  dialogCaption.textContent = [
    images.length > 1 ? `${activeIndex + 1} / ${images.length}` : "",
    image.caption,
    image.placeholder ? "Placeholder artwork" : "",
  ].filter(Boolean).join(" · ");
  previous.hidden = images.length < 2;
  next.hidden = previous.hidden;
}

function openImage(project, index, button) {
  activeProject = project;
  activeIndex = index;
  opener = button;
  dialogTitle.textContent = project.title;
  updateLightbox();
  dialog.showModal();
}

function stepImage(offset) {
  const count = activeProject.images.length;
  activeIndex = (activeIndex + offset + count) % count;
  updateLightbox();
}

previous.addEventListener("click", () => stepImage(-1));
next.addEventListener("click", () => stepImage(1));
close.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  opener?.focus();
  swipeStart = undefined;
});
dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    stepImage(event.key === "ArrowLeft" ? -1 : 1);
  }
});
dialogImage.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch") return;
  swipeStart = { x: event.clientX, y: event.clientY };
});
dialogImage.addEventListener("pointercancel", () => { swipeStart = undefined; });
dialogImage.addEventListener("pointerup", (event) => {
  if (!swipeStart) return;
  const dx = event.clientX - swipeStart.x;
  const dy = event.clientY - swipeStart.y;
  swipeStart = undefined;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) stepImage(dx < 0 ? 1 : -1);
});

function artwork(image, eager = false) {
  const img = element("img");
  img.src = image.src;
  img.alt = image.alt;
  if (eager) img.fetchPriority = "high";
  else img.loading = "lazy";
  return img;
}

function artworkButton(project, index) {
  const image = project.images[index];
  const button = element("button", "image-tile");
  button.type = "button";
  const label = image.placeholder ? `Placeholder art: ${image.alt}` : image.alt;
  button.setAttribute("aria-label", `Enlarge ${label}`);
  button.append(artwork(image));
  if (image.placeholder) {
    const badge = element("span", "image-label", "Placeholder art");
    badge.setAttribute("aria-hidden", "true");
    button.append(badge);
  }
  const zoom = element("span", "tile-zoom");
  zoom.setAttribute("aria-hidden", "true");
  button.append(zoom);
  button.addEventListener("click", () => openImage(project, index, button));
  return button;
}

function projectCopy(project, className) {
  const copy = element("div", className);
  if (project.category) copy.append(element("p", "category", project.category));
  copy.append(element("h3", "", project.title));
  if (project.description) copy.append(element("p", "project-description", project.description));
  if (project.tools?.length) {
    const tools = element("ul", "tools");
    tools.setAttribute("aria-label", "Tools used");
    for (const tool of project.tools) tools.append(element("li", "", tool));
    copy.append(tools);
  }
  if (project.link) copy.append(link(project.link.label, project.link.url, "external-link"));
  return copy;
}

function renderProject(project) {
  const card = element("article", "project-card");
  card.append(projectCopy(project, "project-copy"));
  const gallery = element("div", "image-grid");
  project.images.forEach((_, index) => gallery.append(artworkButton(project, index)));
  card.append(gallery);
  return card;
}

function renderArchive(project) {
  const card = element("article", "archive-card");
  if (project.images.length) card.append(artworkButton(project, 0));
  card.append(projectCopy(project, "archive-copy"));
  if (project.images.length > 1) {
    const gallery = element("div", "extra-images");
    for (let index = 1; index < project.images.length; index++) {
      gallery.append(artworkButton(project, index));
    }
    card.append(gallery);
  }
  return card;
}

document.getElementById("projects").append(...projects.map(renderProject));
document.getElementById("archive-items").append(...archive.map(renderArchive));

function getVideoSource(value) {
  try {
    const url = new URL(value, document.baseURI);
    if (!["https:", "http:"].includes(url.protocol)) return {};
    if (/\.(mp4|webm)$/i.test(url.pathname)) return { file: url.href };

    const segments = url.pathname.split("/").filter(Boolean);
    const host = url.hostname.replace(/^www\./, "");
    let youtubeId;
    if (host === "youtu.be") youtubeId = segments[0];
    if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
      youtubeId = segments[0] === "watch" ? url.searchParams.get("v") : segments[1];
    }
    if (youtubeId && /^[\w-]{11}$/.test(youtubeId)) {
      return { embed: `https://www.youtube-nocookie.com/embed/${youtubeId}` };
    }

    if (["vimeo.com", "player.vimeo.com"].includes(host)) {
      const idIndex = segments.findIndex((part) => /^\d+$/.test(part));
      if (idIndex !== -1) {
        const embed = new URL(`https://player.vimeo.com/video/${segments[idIndex]}`);
        const hash = url.searchParams.get("h") || segments[idIndex + 1];
        if (hash && /^[\w-]+$/.test(hash)) embed.searchParams.set("h", hash);
        return { embed: embed.href };
      }
    }
    return { link: url.href };
  } catch {
    return {};
  }
}

function renderVideoMedia(entry, fallbackLabel = "Watch video") {
  if (!entry.url) return null;
  const source = getVideoSource(entry.url);
  if (source.file || source.embed) {
    const frame = element("div", "video-frame");
    if (source.file) {
      const video = element("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.src = source.file;
      video.setAttribute("aria-label", entry.title);
      if (entry.poster) video.poster = entry.poster;
      if (entry.captions) {
        const track = element("track");
        track.kind = "captions";
        track.src = entry.captions;
        track.srclang = "en";
        track.label = "English";
        video.append(track);
      }
      frame.append(video);
    } else {
      const iframe = element("iframe");
      iframe.src = source.embed;
      iframe.title = entry.title;
      iframe.loading = "lazy";
      iframe.allow = "encrypted-media; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      frame.append(iframe);
    }
    return frame;
  }
  return source.link ? link(fallbackLabel, source.link, "external-link") : null;
}

function renderVideo(entry) {
  const card = element("article", "video-card");
  card.append(element("h3", "", entry.title));
  const media = renderVideoMedia(entry);
  if (media) card.append(media);
  if (entry.description) card.append(element("p", "", entry.description));
  return card;
}

if (demoReel.poster) {
  document.getElementById("hero-visual").append(artwork({ src: demoReel.poster, alt: "" }, true));
}
document.getElementById("reel-title").textContent = demoReel.title;
const reelPlayer = document.getElementById("reel-player");
const reelMedia = renderVideoMedia(demoReel, "Watch demo reel");
if (reelMedia?.matches(".video-frame")) {
  reelPlayer.replaceChildren(reelMedia);
} else {
  if (demoReel.poster) {
    const poster = artwork({ src: demoReel.poster, alt: "" }, true);
    poster.className = "reel-poster";
    reelPlayer.querySelector(".reel-placeholder").prepend(poster);
  }
  if (reelMedia) reelPlayer.querySelector(".placeholder-label").replaceWith(reelMedia);
}

const videoList = document.getElementById("videos");
if (videos.length) {
  videoList.append(...videos.map(renderVideo));
} else {
  const empty = element("div", "video-empty");
  const mark = element("span", "play-mark", "▶");
  mark.setAttribute("aria-hidden", "true");
  const copy = element("div");
  copy.append(element("h3", "", "Gameplay & process"));
  copy.append(element("p", "", "Video links pending."));
  const featured = projects[0];
  if (featured?.link) copy.append(link(featured.link.label, featured.link.url, "external-link"));
  empty.append(mark, copy);
  videoList.append(empty);
}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const loader = document.getElementById("loader");
  loader.hidden = false;
  loader.addEventListener("animationend", (event) => {
    if (event.target === loader) loader.hidden = true;
  });
}
