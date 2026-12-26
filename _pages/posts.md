---
permalink: /posts/
title: "Posts"
layout: default
---
<header class="title"><h1>Posts</h1><p>Notes on data science concepts, model explorations, and analytical takeaways: a dedicated blog for evidence-based technical writing and reflection.</p><p class="cue">Scroll to read more</p></header>

<ul class="posts">
{% for post in site.posts %}
  <li class="reveal"><a href="{{ post.url | relative_url }}">{{ post.title }}</a><p>{{ post.excerpt | strip_html | truncate: 180 }}</p></li>
{% endfor %}
</ul>
