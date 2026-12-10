---
title: Learning Program Management | Mike Mayer
layout: layout.njk
permalink: "/portfolio/learning-program-management/"
---

<div class="portfolio-page learning-program-management-page">
  <h1>Learning Program Management</h1>
  <div class="portfolio-banner">
    <img src="/LearningProgramManagementSectionThumbnail.png" alt="Learning Program Management banner">
  </div>
  <a class="portfolio-back-link" href="/portfolio/">Back to Portfolio</a>
  <section class="portfolio-shelf" aria-labelledby="planning-documents-heading">
    <h2 id="planning-documents-heading">Planning and Analysis Documents</h2>
    <div class="portfolio-rail portfolio-detail-grid">
      <figure class="portfolio-item">
        <button type="button" class="portfolio-thumbnail portfolio-thumbnail--program portfolio-thumbnail--image portfolio-thumbnail--zoom" aria-label="Enlarge Upskill Program Planning image" aria-expanded="false">
          <img src="/UpskillProgramsPlanning.png" alt="Upskill Program Planning">
        </button>
        <h3 class="portfolio-item__title">Upskill Program Planning</h3>
        <figcaption>Planning and needs analysis document for three post new-hire upskill programs completed by learners as they progress in their career. For each topic it was determined within which program the topic should be covered, along with what level of proficiency (<strong><u>I</u></strong>ntroduce, <strong><u>D</u></strong>evelop, <strong><u>P</u></strong>roficient, <strong><u>M</u></strong>astery) the learner should demonstrate upon completion of the topic.</figcaption>
      </figure>
      <figure class="portfolio-item">
        <div class="portfolio-thumbnail portfolio-thumbnail--program">Program management sample thumbnail</div>
        <h3 class="portfolio-item__title">Learning Program Management Sample 2</h3>
        <figcaption>Sample coming soon</figcaption>
      </figure>
      <figure class="portfolio-item">
        <div class="portfolio-thumbnail portfolio-thumbnail--program">Program management sample thumbnail</div>
        <h3 class="portfolio-item__title">Learning Program Management Sample 3</h3>
        <figcaption>Sample coming soon</figcaption>
      </figure>
    </div>
  </section>
  <section class="portfolio-shelf" aria-labelledby="support-documents-heading">
    <h2 id="support-documents-heading">Support Documents</h2>
  </section>
</div>
<script>
  const planningImage = document.querySelector(".portfolio-thumbnail--zoom");
  planningImage.addEventListener("click", () => {
    const isEnlarged = planningImage.classList.toggle("is-enlarged");
    planningImage.setAttribute("aria-expanded", String(isEnlarged));
    planningImage.setAttribute("aria-label", isEnlarged
      ? "Restore Upskill Program Planning image"
      : "Enlarge Upskill Program Planning image");
  });
</script>