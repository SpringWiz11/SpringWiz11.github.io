const query = document.querySelector('#paper-search');
if (query) {
  const papers = [...document.querySelectorAll('.bib-paper')];
  const empty = document.querySelector('#search-empty');
  query.addEventListener('input', () => {
    const term = query.value.trim().toLowerCase();
    let matches = 0;
    papers.forEach(paper => {
      const visible = paper.textContent.toLowerCase().includes(term);
      paper.hidden = !visible;
      if (visible) matches++;
    });
    document.querySelectorAll('.publications ol').forEach(list => {
      const visible = !!list.querySelector('.bib-paper:not([hidden])');
      list.hidden = !visible;
      if (/^H[2-4]$/.test(list.previousElementSibling?.tagName || '')) list.previousElementSibling.hidden = !visible;
    });
    empty.hidden = matches > 0;
  });
}
