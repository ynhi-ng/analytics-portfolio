---
permalink: /posts/
title: "Posts"
---
Notes on data science concepts, model explorations, and analytical takeaways: a dedicated blog for evidence-based technical writing and reflection.

<ul class="posts">
{% for post in site.posts %}
  <li><a href="{{ post.url | relative_url }}">{{ post.title }}</a><p>{{ post.excerpt | strip_html | truncate: 180 }}</p></li>
{% endfor %}
</ul>
