---
layout: academic
title: News
permalink: /news/
---

<section class="page-intro"><h1>News<span>.</span></h1></section>
<div class="news-list">
  {% assign recent_news = site.news | sort: 'date' | reverse %}
  {% for item in recent_news %}
  <article class="news-item"><time datetime="{{ item.date | date: '%Y-%m-%d' }}">{{ item.date | date: '%b %Y' }}</time><div>{{ item.content | markdownify }}</div></article>
  {% endfor %}
</div>
