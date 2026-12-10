"use strict";

const { profile, heroBackground, demoReel, projects, videos, archive } = window.portfolio;
const disciplineLabels = { environment: "Environment Art", technical: "Tech Art" };
const projectTypeLabels = { game: "Game", film: "Film" };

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
document.querySelector(".brand").setAttribute("aria-label", `${profile.name}, home`);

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

function labeledList(items, className, label) {
  const list = element("ul", className);
  list.setAttribute("aria-label", label);
  for (const item of items) list.append(element("li", "", item));
  return list;
}

function renderAwards(awards, heading) {
  const section = element("section", "awards-section");
  section.append(element(heading, "awards-heading", "Awards & Badges"));
  const list = element("ul", "award-list");
  for (const award of awards) {
    const item = element("li", "award-item");
    if (award.image?.src) {
      item.append(artwork({ src: award.image.src, alt: award.image.alt || "" }));
    }
    const details = element("div", "award-details");
    details.append(award.url ? link(award.title, award.url, "award-title") : element("p", "award-title", award.title));
    const metadata = [award.issuer, award.year].filter(Boolean).join(" · ");
    if (metadata) details.append(element("p", "award-meta", metadata));
    item.append(details);
    list.append(item);
  }
  section.append(list);
  return section;
}

function projectCopy(project, className, heading = "h3") {
  const copy = element("div", className);
  if (project.category) copy.append(element("p", "category", project.category));
  copy.append(element(heading, "", project.title));
  const tags = Object.entries(disciplineLabels)
    .filter(([id]) => project.disciplines?.includes(id))
    .map(([, label]) => label);
  const projectType = projectTypeLabels[project.type];
  if (projectType) tags.unshift(projectType);
  if (tags.length) copy.append(labeledList(tags, "discipline-tags", projectType ? "Project tags" : "Disciplines"));
  if (project.description) copy.append(element("p", "project-description", project.description));
  if (project.tools?.length) {
    copy.append(labeledList(project.tools, "tools", "Tools used"));
  }
  if (project.link) copy.append(link(project.link.label, project.link.url, "external-link"));
  return copy;
}

function projectGallery(project, className) {
  const gallery = element("div", className);
  project.images.forEach((_, index) => gallery.append(artworkButton(project, index)));
  return gallery;
}

function renderProject(project) {
  const card = element("article", project.featured ? "project-card featured-card" : "project-card");
  const copy = projectCopy(project, "project-copy");
  const url = `./project.html?project=${encodeURIComponent(project.id)}`;
  const detailsLink = link("View project", url, "project-open", "→");
  detailsLink.setAttribute("aria-label", `View project: ${project.title}`);
  if (project.link) copy.querySelector(".external-link").before(detailsLink);
  else copy.append(detailsLink);
  card.append(copy);
  if (project.featured) {
    if (project.awards?.length) copy.append(renderAwards(project.awards, "h4"));
    const video = project.video && renderVideoMedia(project.video);
    if (video) card.prepend(video);
    else if (project.images?.length) card.prepend(artworkButton(project, 0));
  } else if (project.images?.length) {
    card.append(projectGallery(project, "image-grid"));
  }
  return card;
}

function renderWork() {
  const featured = document.getElementById("featured-projects");
  const selected = document.getElementById("projects");
  const featuredProjects = projects.filter((project) => project.featured);
  const cards = featuredProjects.map(renderProject);
  featured.append(...cards);
  selected.append(...projects.filter((project) => !project.featured).map(renderProject));
  featured.closest("section").hidden = cards.length === 0;
  selected.closest("section").hidden = selected.childElementCount === 0;
  if (cards.length) {
    bindCardFilter("project-type-filter", "project-type-status", cards,
      (index, value) => featuredProjects[index].type === value,
      (value) => value === "all" ? "No projects yet." : `No ${value} projects yet.`);
  }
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

function bindCardFilter(filterId, statusId, cards, matches, emptyMessage) {
  const filter = document.getElementById(filterId);
  const status = document.getElementById(statusId);
  filter.hidden = false;

  function applyFilter(value) {
    let count = 0;
    for (const [index, card] of cards.entries()) {
      const visible = value === "all" || matches(index, value);
      card.hidden = !visible;
      if (visible) count++;
    }
    status.classList.toggle("visually-hidden", count > 0);
    if (count) status.textContent = `${count} ${count === 1 ? "project" : "projects"} shown.`;
    else status.textContent = emptyMessage(value);
  }

  filter.addEventListener("change", (event) => applyFilter(event.target.value));
  applyFilter(filter.querySelector("input:checked").value);
}

function renderPersonalArchive() {
  const cards = archive.map(renderArchive);
  document.getElementById("archive-items").append(...cards);
  bindCardFilter("archive-filter", "archive-status", cards,
    (index, value) => archive[index].disciplines?.includes(value),
    (value) => value === "all" ? "No personal work yet." : `No ${disciplineLabels[value]} projects yet.`);
}

function appendParagraphs(container, body) {
  if (!body) return;
  for (const paragraph of body.trim().split(/\n\s*\n/)) {
    if (paragraph) container.append(element("p", "", paragraph));
  }
}

function renderProjectPage(container) {
  const id = new URLSearchParams(window.location.search).get("project");
  const project = projects.find((item) => item.id === id);
  if (!project) {
    container.append(element("h1", "", "Project not found"));
    return;
  }

  document.title = `${project.title} — ${profile.name}`;
  if (project.featured) {
    document.querySelector(".project-back").href = "./index.html#featured-work";
    document.getElementById("project-back-label").textContent = "Back to Projects";
  }
  const overview = element("section", "project-overview");
  overview.id = "overview";
  overview.append(projectCopy(project, "project-detail-header", "h1"));

  const navigation = element("nav", "project-sections");
  navigation.setAttribute("aria-label", "Project sections");
  navigation.append(link("Overview", "#overview", "", "↗"));
  const hasImages = project.images?.length > 0;
  const video = project.video && renderVideoMedia(project.video);
  if (hasImages || video) {
    const gallery = element("section", "project-detail-gallery");
    gallery.id = "gallery";
    const header = element("div", "project-gallery-header");
    const title = hasImages ? "Gallery" : "Project video";
    header.append(element("h2", "", title));
    if (hasImages && project.images[0].caption) header.append(element("p", "", project.images[0].caption));
    gallery.append(header);
    if (video) gallery.append(video);
    if (hasImages) gallery.append(projectGallery(project, "image-grid"));
    overview.append(gallery);
    navigation.append(link(title, "#gallery", "", "↗"));
  }
  navigation.append(link("Project notes", "#notes", "", "↓"));
  if (project.awards?.length) navigation.append(link("Awards & Badges", "#awards", "", "↓"));
  container.append(navigation, overview);

  const writeup = element("section", "project-writeup");
  writeup.id = "notes";
  writeup.append(element("h2", "", "Project notes"));
  if (project.writeup?.length) {
    for (const entry of project.writeup) {
      const section = element("div", "project-writeup-entry");
      section.append(element("h3", "", entry.heading));
      appendParagraphs(section, entry.body);
      writeup.append(section);
    }
  } else {
    writeup.append(element("p", "", "Project write-up coming soon."));
  }
  container.append(writeup);
  if (project.awards?.length) {
    const awards = renderAwards(project.awards, "h2");
    awards.classList.add("project-awards");
    awards.id = "awards";
    container.append(awards);
  }
}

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
      iframe.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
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

function renderHeroBackground() {
  if (!heroBackground?.src) return;
  const visual = document.getElementById("hero-visual");
  visual.style.setProperty("--hero-image-opacity", heroBackground.opacity ?? 0.52);
  if (heroBackground.position) visual.style.setProperty("--hero-image-position", heroBackground.position);
  visual.append(artwork({ src: heroBackground.src, alt: "" }, true));
}

function renderReel() {
  document.getElementById("reel-title").textContent = demoReel.title;
  const player = document.getElementById("reel-player");
  const media = renderVideoMedia(demoReel, "Watch demo reel");
  if (media?.matches(".video-frame")) {
    const iframe = media.querySelector("iframe");
    if (iframe) {
      iframe.loading = "eager";
      if (new URL(iframe.src).hostname === "player.vimeo.com") {
        document.getElementById("reel-actions").append(link("Watch on Vimeo", demoReel.url, "external-link"));
      }
    }
    player.replaceChildren(media);
    return;
  }
  if (demoReel.poster) {
    const poster = artwork({ src: demoReel.poster, alt: "" }, true);
    poster.className = "reel-poster";
    player.querySelector(".reel-placeholder").prepend(poster);
  }
  if (media) player.querySelector(".placeholder-label").replaceWith(media);
}

function renderFootage() {
  const videoList = document.getElementById("videos");
  if (videos.length) {
    videoList.append(...videos.map(renderVideo));
    return;
  }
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

function bindDialog(button, overlay) {
  button.hidden = false;
  button.addEventListener("click", () => overlay.showModal());
  overlay.querySelector("button").addEventListener("click", () => overlay.close());
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.close();
  });
  overlay.addEventListener("close", () => button.focus({ preventScroll: true }));
}

function renderBreakdown() {
  const button = document.getElementById("open-reel-breakdown");
  const overlay = document.getElementById("reel-breakdown");
  const content = document.getElementById("breakdown-entries");
  if (demoReel.breakdown.length) {
    const entries = element("ol", "breakdown-list");
    for (const shot of demoReel.breakdown) {
      const entry = element("li", "breakdown-entry");
      if (shot.time) entry.append(element("p", "category", shot.time));
      entry.append(element("h3", "", shot.title));
      if (shot.contributions?.length) {
        entry.append(labeledList(shot.contributions, "breakdown-contributions", "Contributions"));
      }
      appendParagraphs(entry, shot.description);
      if (shot.tools?.length) entry.append(labeledList(shot.tools, "tools", "Tools used"));
      entries.append(entry);
    }
    content.append(entries);
  } else {
    content.append(element("p", "", "Shot breakdown coming soon."));
  }
  bindDialog(button, overlay);
}

function renderAbout() {
  const { bio, games = [], images = [], awards = [] } = profile.about ?? {};
  appendParagraphs(document.getElementById("about-bio"), bio?.trim() || profile.intro);
  if (images.length) {
    const photos = document.getElementById("about-photos");
    for (const image of images) {
      const figure = element("figure");
      figure.append(artwork(image));
      if (image.caption) figure.append(element("figcaption", "", image.caption));
      photos.append(figure);
    }
    photos.hidden = false;
  }
  if (awards.length) {
    const recognition = document.getElementById("about-awards");
    recognition.append(renderAwards(awards, "h3"));
    recognition.hidden = false;
  }
  const list = games.length
    ? labeledList(games, "tools", "Favorite games")
    : element("p", "", "Coming soon.");
  document.getElementById("about-games").append(list);
  bindDialog(document.getElementById("open-about"), document.getElementById("about-me"));
}

function renderResumeText(container, text, links) {
  const matches = links.filter((entry) => entry.text)
    .map((entry) => ({ ...entry, start: text.indexOf(entry.text) }))
    .filter((entry) => entry.start >= 0)
    .sort((a, b) => a.start - b.start);
  container.replaceChildren();
  let cursor = 0;
  for (const entry of matches) {
    if (entry.start < cursor) continue;
    const anchor = element("a", "", entry.text);
    anchor.href = entry.url;
    container.append(text.slice(cursor, entry.start), anchor);
    cursor = entry.start + entry.text.length;
  }
  container.append(text.slice(cursor));
}

function renderResumePage(src, pageNumber, totalPages, links) {
  const page = element("div", "resume-preview-page");
  page.append(artwork({ src, alt: `Résumé page ${pageNumber} of ${totalPages}` }));
  for (const entry of links) {
    if (entry.page !== pageNumber) continue;
    const [left, top, width, height] = entry.bounds;
    const anchor = element("a", "resume-preview-link");
    anchor.href = entry.url;
    anchor.setAttribute("aria-label", entry.label);
    Object.assign(anchor.style, { left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` });
    page.append(anchor);
  }
  return page;
}

function renderResume() {
  const { file, placeholder, previewPages, previewText, previewLinks = [] } = profile.resume;
  const download = document.getElementById("resume-link");
  const note = document.getElementById("resume-note");
  download.href = file;
  note.hidden = !placeholder;
  if (placeholder) download.setAttribute("aria-describedby", note.id);
  if (!previewPages?.length) return;

  const button = document.getElementById("open-resume-preview");
  const preview = document.getElementById("resume-preview");
  const pages = document.getElementById("resume-preview-pages");
  const transcript = document.getElementById("resume-preview-text");
  if (previewText) {
    transcript.hidden = false;
    transcript.querySelector("summary").addEventListener("click", async () => {
      const text = transcript.querySelector("pre");
      try {
        const response = await fetch(previewText);
        if (!response.ok) throw new Error("Résumé text could not be loaded");
        renderResumeText(text, await response.text(), previewLinks);
      } catch {
        text.textContent = "Résumé text is unavailable.";
      }
    }, { once: true });
  }
  button.addEventListener("click", () => {
    if (!pages.childElementCount) {
      previewPages.forEach((src, index) => {
        pages.append(renderResumePage(src, index + 1, previewPages.length, previewLinks));
      });
    }
  });
  bindDialog(button, preview);
}

function renderHome() {
  document.title = `${profile.name} — ${profile.role}`;
  const email = document.getElementById("email-link");
  email.textContent = profile.email;
  email.href = `mailto:${profile.email}`;
  for (const social of profile.socials) {
    const item = element("li");
    item.append(link(social.name, social.url, "external-link"));
    document.getElementById("social-links").append(item);
  }

  renderResume();
  renderWork();
  renderPersonalArchive();
  renderHeroBackground();
  renderReel();
  renderBreakdown();
  renderAbout();
  if (!document.getElementById("footage").hidden) renderFootage();

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const loader = document.getElementById("loader");
    loader.hidden = false;
    loader.addEventListener("animationend", (event) => {
      if (event.target === loader) loader.hidden = true;
    });
  }
}

const projectPage = document.getElementById("project-detail");
if (projectPage) renderProjectPage(projectPage);
else renderHome();
