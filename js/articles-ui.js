/**
 * Shared news-card rendering for the news listing and related stories.
 */
(function (global) {
  'use strict';

  var PAGE_SIZE = 9;

  function articles() {
    return (global.IONIX_ARTICLES || []).slice().sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    });
  }

  function bySlug(slug) {
    return articles().find(function (a) { return a.slug === slug; }) || null;
  }

  function articleHref(slug, from) {
    if (from === 'blog') return slug + '/';
    if (from === 'article') return '../' + slug + '/';
    return 'blog/' + slug + '/';
  }

  function imageSrc(article, from) {
    if (!article.image) return '';
    if (from === 'blog') return '../' + article.image;
    if (from === 'article') return '../../' + article.image;
    return article.image;
  }

  function mediaHTML(article, from) {
    var fit = article.imageFit || (article.image ? 'photo' : 'none');
    if (!article.image || fit === 'none') {
      return (
        '<div class="insight-card__media insight-card__media--plain">' +
          '<span class="insight-card__plain-label">' + escapeHTML(article.category) + '</span>' +
          '<strong>' + escapeHTML(article.dateLabel) + '</strong>' +
        '</div>'
      );
    }
    return (
      '<div class="insight-card__media insight-card__media--' + escapeAttr(fit) + '">' +
        '<img src="' + escapeAttr(imageSrc(article, from)) + '" alt="' + escapeAttr(article.imageAlt || '') + '" loading="lazy" decoding="async">' +
      '</div>'
    );
  }

  function cardHTML(article, from) {
    return (
      '<article class="insight-card" data-category="' + escapeAttr(article.category) + '">' +
        '<a class="insight-card__link" href="' + escapeAttr(articleHref(article.slug, from)) + '">' +
          mediaHTML(article, from) +
          '<div class="insight-card__body">' +
            '<span class="insight-card__category">' + escapeHTML(article.category) + '</span>' +
            '<h3>' + escapeHTML(article.title) + '</h3>' +
            '<time datetime="' + escapeAttr(article.date) + '">' + escapeHTML(article.dateLabel) + '</time>' +
            '<p class="insight-card__excerpt">' + escapeHTML(article.excerpt || '') + '</p>' +
            '<span class="insight-card__btn">Read story</span>' +
          '</div>' +
        '</a>' +
      '</article>'
    );
  }

  function featuredHTML(article, from) {
    var fit = article.imageFit || 'photo';
    var media = article.image
      ? '<figure class="news-featured__media news-featured__media--' + escapeAttr(fit) + '"><img src="' + escapeAttr(imageSrc(article, from)) + '" alt="' + escapeAttr(article.imageAlt || '') + '"></figure>'
      : '';
    return (
      '<article class="news-featured">' +
        media +
        '<div class="news-featured__copy">' +
          '<span class="eyebrow">Latest news</span>' +
          '<span class="insight-card__category">' + escapeHTML(article.category) + '</span>' +
          '<h2>' + escapeHTML(article.title) + '</h2>' +
          '<time datetime="' + escapeAttr(article.date) + '">' + escapeHTML(article.dateLabel) + '</time>' +
          '<p>' + escapeHTML(article.excerpt || '') + '</p>' +
          '<a href="' + escapeAttr(articleHref(article.slug, from)) + '" class="btn btn--primary">Read the story</a>' +
        '</div>' +
      '</article>'
    );
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(str) {
    return escapeHTML(str).replace(/'/g, '&#39;');
  }

  function related(article, limit) {
    limit = limit || 3;
    var all = articles().filter(function (a) { return a.slug !== article.slug; });
    var same = all.filter(function (a) { return a.category === article.category; });
    var rest = all.filter(function (a) { return a.category !== article.category; });
    return same.concat(rest).slice(0, limit);
  }

  global.IonixArticles = {
    PAGE_SIZE: PAGE_SIZE,
    all: articles,
    bySlug: bySlug,
    cardHTML: cardHTML,
    featuredHTML: featuredHTML,
    articleHref: articleHref,
    imageSrc: imageSrc,
    related: related,
    categories: function () { return (global.IONIX_ARTICLE_CATEGORIES || []).slice(); }
  };
})(window);
