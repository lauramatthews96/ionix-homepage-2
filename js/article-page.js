(function () {
  'use strict';

  if (!window.IonixArticles) return;

  var slug = document.body.getAttribute('data-article-slug');
  if (!slug) {
    var parts = location.pathname.replace(/\/+$/, '').split('/');
    slug = parts[parts.length - 1];
  }

  var article = IonixArticles.bySlug(slug);
  var root = document.getElementById('article-root');
  if (!article || !root) {
    if (root) {
      root.innerHTML = '<div class="container article-missing"><p>This story could not be found.</p><p><a href="../" class="btn btn--primary">Back to news</a></p></div>';
    }
    return;
  }

  document.title = article.title + ' | Ionix Systems';
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', article.excerpt || article.title);

  var related = IonixArticles.related(article, 3);
  var relatedHTML = related.length
    ? (
      '<section class="article-related section--grid-texture" aria-label="More news">' +
        '<div class="container">' +
          '<header class="article-related__intro">' +
            '<span class="eyebrow">More news</span>' +
            '<h2 class="section-title">Other stories from Ionix. <em>Approvals, awards and events.</em></h2>' +
          '</header>' +
          '<div class="blog-grid">' +
            related.map(function (a) { return IonixArticles.cardHTML(a, 'article'); }).join('') +
          '</div>' +
          '<p class="article-related__all"><a href="../" class="btn btn--primary">View all news</a></p>' +
        '</div>' +
      '</section>'
    )
    : '';

  var fit = article.imageFit || (article.image ? 'photo' : 'none');
  var media = article.image
    ? (
      '<figure class="news-story__media">' +
        '<img src="' + IonixArticles.imageSrc(article, 'article') + '" alt="' + (article.imageAlt || '') + '">' +
      '</figure>'
    )
    : '';
  var gallery = article.gallery || [];
  var galleryHTML = gallery.length
    ? (
      '<div class="news-story__gallery">' +
        gallery.map(function (item) {
          return '<figure><img src="../../' + item.image + '" alt="' + (item.alt || '') + '" loading="lazy" decoding="async"></figure>';
        }).join('') +
      '</div>'
    )
    : '';

  root.innerHTML =
    '<article class="article-page news-article section--grid-texture">' +
      '<div class="container">' +
        '<a href="../" class="article-header__back">Back to news</a>' +
        '<div class="news-story news-story--' + fit + '">' +
          media +
          '<div class="news-story__copy">' +
            '<span class="insight-card__category">' + article.category + '</span>' +
            '<h1 class="article-header__title">' + article.title + '</h1>' +
            '<time datetime="' + article.date + '">' + article.dateLabel + '</time>' +
            '<div class="article-body__inner">' +
              article.body +
            '</div>' +
          '</div>' +
        '</div>' +
        galleryHTML +
      '</div>' +
    '</article>' +
    relatedHTML;
})();
