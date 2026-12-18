(() => {
  const links = JSON.parse(document.getElementById('legacy-links').textContent);
  const slug = new URLSearchParams(location.search).get('slug');
  if (Object.hasOwn(links, slug)) location.replace(links[slug]);
})();
