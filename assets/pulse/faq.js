const query = document.querySelector('#query');
const statusLine = document.querySelector('.results');
const reset = document.querySelector('.reset');
const topics = [...document.querySelectorAll('#topics section')].map(section => ({
  section,
  link: document.querySelector(`aside a[href="#${section.id}"]`),
  questions: [...section.querySelectorAll('details')].map(item => ({
    item,
    text: `${section.id} ${section.querySelector('h2').textContent} ${item.textContent}`.toLowerCase(),
  })),
}));

function filter() {
  const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const { section, link, questions } of topics) {
    let visible = 0;
    for (const { item, text } of questions) {
      item.hidden = !words.every(word => text.includes(word));
      if (!item.hidden) visible++;
    }
    section.hidden = link.hidden = !visible;
    matches += visible;
  }
  reset.hidden = !words.length;
  statusLine.textContent = !words.length ? '' : matches
    ? `${matches} matching question${matches === 1 ? '' : 's'}`
    : 'No matching questions. Try another search.';
}

query.addEventListener('input', () => {
  filter();
  // A desktop search can begin halfway down the page in the sticky sidebar.
  if (statusLine.getBoundingClientRect().top < 0) {
    statusLine.scrollIntoView({ behavior: 'instant' });
  }
});
reset.addEventListener('click', () => {
  query.value = '';
  filter();
  query.focus();
});
document.querySelector('[role="search"]').hidden = false;
filter();
