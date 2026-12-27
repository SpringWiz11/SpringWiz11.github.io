---
layout: academic
permalink: /publications/
title: Publications
nav: true
nav_order: 2
---

<section class="page-intro">
  <h1>Publications<span>.</span></h1>
  <p>Research in machine learning, mathematical modeling, and certified computation.</p>
  <label for="paper-search">Find a publication</label>
  <input id="paper-search" type="search" placeholder="Search title, author, year or venue…" autocomplete="off">
</section>

<div class="publications" id="publications-list">

{% bibliography %}

</div>
<p id="search-empty" hidden>No matching publications.</p>
<script src="/assets/js/publications.js" defer></script>
