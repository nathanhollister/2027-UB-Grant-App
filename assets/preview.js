'use strict';

// Keep the original citation in each download and offer the local record in the preview.
const accessLinks = {
  "admissions.wvutech.edu/apply/type/early": "source-access.html#ref-1",
  "allk12.com/schools/west-virginia/meadow-bridge-regional-school-meadow-bridge": "source-access.html#school-540030001614",
  "apcentral.collegeboard.org/media/pdf/school-report-of-ap-exams-grades-11-and-12-2026.pdf": "source-access.html#ref-3",
  "boe.faye.k12.wv.us/o/fit/staff": "source-access.html#ref-4",
  "boe.faye.k12.wv.us/o/mbhs/staff?page_no=2": "source-access.html#staff-540030001614",
  "boe.faye.k12.wv.us/staff/": "source-access.html#ref-6",
  "boe.nich.k12.wv.us/o/nchs/staff?page_no=2": "source-access.html#staff-540102000843",
  "boe.wyom.k12.wv.us/o/whs/staff?page_no=2": "source-access.html#staff-540165001085",
  "boe.wyom.k12.wv.us/staff?page_no=2": "source-access.html#ref-11",
  "careerservices.wvutech.edu/": "source-access.html#ref-12",
  "careerservices.wvutech.edu/about-us": "source-access.html#ref-13",
  "ihs.rale.k12.wv.us/o/inh/staff": "source-access.html#staff-540123000958",
  "ihs.rale.k12.wv.us/staff/?page_no=3": "source-access.html#staff-540123000958",
  "lhs.rale.k12.wv.us/o/libh/staff": "source-access.html#staff-540123000961",
  "lhs.rale.k12.wv.us/o/libh/staff?page_no=3": "source-access.html#staff-540123000961",
  "osp.research.wvu.edu/pre-award/proposal-preparation": "source-access.html#ref-73",
  "rhs.nich.k12.wv.us/o/rhs/staff": "source-access.html#staff-540102000847",
  "schoolthatfitsme.com/schools/wv/beckley/woodrow-wilson-high-school": "source-access.html#crdc-540123000991",
  "schoolthatfitsme.com/schools/wv/clear-fork/westside-high-school": "source-access.html#crdc-540165001085",
  "schoolthatfitsme.com/schools/wv/craigsville/richwood-high-school": "source-access.html#crdc-540102000847",
  "schoolthatfitsme.com/schools/wv/glen-daniel/liberty-high-school": "source-access.html#crdc-540123000961",
  "schoolthatfitsme.com/schools/wv/hico/midland-trail-high": "source-access.html#crdc-540030000191",
  "schoolthatfitsme.com/schools/wv/new-richmond/wyoming-county-east-high-school": "source-access.html#crdc-540165001028",
  "schoolthatfitsme.com/schools/wv/oak-hill/oak-hill-high": "source-access.html#crdc-540030000200",
  "schoolthatfitsme.com/schools/wv/shady-spring/shady-spring-high": "source-access.html#crdc-540123000980",
  "schoolthatfitsme.com/schools/wv/sophia/independence-high-school": "source-access.html#crdc-540123000958",
  "schoolthatfitsme.com/schools/wv/summersville/nicholas-county-high-school": "source-access.html#crdc-540102000843",
  "sshs.rale.k12.wv.us/o/shsph/staff?page_no=2": "source-access.html#staff-540123000980",
  "sshs.rale.k12.wv.us/staff/?page_no=1": "source-access.html#staff-540123000980",
  "techupwardbound.wvutech.edu/summer-program": "source-access.html#ref-103",
  "wehs.wyom.k12.wv.us/staff/": "source-access.html#staff-540165001028",
  "wvpolicy.org/wp-content/uploads/2026/11/2026-WV-KC-Data-Book-Final.pdf": "source-access.html#ref-127",
  "wwhs.rale.k12.wv.us/o/wwh/staff": "source-access.html#staff-540123000991",
  "wwhs.rale.k12.wv.us/o/wwh/staff/?page_no=2": "source-access.html#staff-540123000991",
  "wwhs.rale.k12.wv.us/o/wwh/staff?page_no=3": "source-access.html#staff-540123000991",
  "wwhs.rale.k12.wv.us/o/wwh/staff?page_no=5": "source-access.html#staff-540123000991",
  "www.boe.faye.k12.wv.us/o/mths/staff": "source-access.html#staff-540030000191",
  "www.boe.faye.k12.wv.us/o/ohhs/staff?page_no=1": "source-access.html#staff-540030000200",
  "www.boe.faye.k12.wv.us/o/ohhs/staff?page_no=3": "source-access.html#staff-540030000200",
  "www.ed.gov/laws-and-policy/civil-rights-laws/civil-rights-data-collection-crdc/civil-rights-data/civil-rights-data-collection-crdc-2023-24-school-year": "source-access.html#crdc",
  "www.wvutech.edu/": "source-access.html#ref-195",
  "www.wvutech.edu/camps": "source-access.html#ref-196",
  "www.wvutech.edu/directory/engineering/compsci": "source-access.html#ref-197",
  "www.wvutech.edu/news/2025/10/29/wvu-tech-to-host-governor-s-computer-science-institute-for-next-three-years": "source-access.html#ref-198"
};
function sourceAccess(url) {
  const key = url.host + url.pathname + url.search;
  return accessLinks[key + url.hash] || accessLinks[key] || '';
}


// Preserve commas, doubled quotes, line breaks and empty cells, including trailing ones.
function parseCSV(text) {
  const rows = [];
  let current = [], value = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && c === ',') {
      current.push(value);
      value = '';
    } else if (!quoted && (c === '\r' || c === '\n')) {
      if (current.length || value) rows.push([...current, value]);
      current = [];
      value = '';
      if (c === '\r' && text[i + 1] === '\n') i++;
    } else value += c;
  }
  if (current.length || value) rows.push([...current, value]);
  if (quoted || rows.length < 2 || rows.some(row => row.length !== rows[0].length)) {
    throw new Error('The CSV structure is incomplete.');
  }
  return rows;
}

// Census links are citations. Open the corresponding local source table first.
// Keep the original URLs unchanged in CSV downloads.
function censusTopic(url, file, row) {
  if (url.hostname !== 'census.gov' && !url.hostname.endsWith('.census.gov')) return '';
  const path = url.pathname;
  if (path.includes('/saipe/')) return 'districts';
  if (path.includes('B17001')) return 'children';
  if (path.includes('B19113') || path.includes('S1702')) return 'family';
  if (path.includes('S1501')) return 'education';
  if (path.includes('/quickfacts/')) return file === 'source-register.csv' && row[0] === 'A(ii)' ? 'education' : 'households';
  if (path.includes('/geography/') || path.includes('/geo/')) return 'rural';
  return 'main';
}

function makeTable(title, headings, rows) {
  const table = document.createElement('table');
  const caption = table.createCaption();
  caption.className = 'sr-only';
  caption.textContent = title;
  const head = table.createTHead().insertRow();
  const body = table.createTBody();
  headings.forEach((label, i) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = label;
    if (i > 0 && (label.length > 35 || rows.some(r => r[i].length > 55 && !r[i].startsWith('https://')))) {
      th.className = 'long';
    }
    head.append(th);
  });
  for (const values of rows) {
    const tr = body.insertRow();
    values.forEach((value, i) => {
      const cell = document.createElement(i ? 'td' : 'th');
      if (!i) cell.scope = 'row';
      const urls = value.split(/\s+\|\s+/);
      if (urls.every(url => /^https?:\/\/[^\s]+$/i.test(url))) {
        urls.forEach((raw, j) => {
          if (j) cell.append(document.createTextNode(' · '));
          const url = new URL(raw);
          const link = document.createElement('a');
          const topic = censusTopic(url, select.value, values);
          link.href = topic ? 'census.html#' + topic : url.href;
          const internal = url.origin === location.origin && url.pathname.startsWith(new URL('.', location.href).pathname) && url.pathname.endsWith('.html');
          if (!internal) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.setAttribute('aria-describedby', 'new-tab-note');
          }
          const label = topic ? 'Census tables ↗' : internal ? 'Source catalog' : url.hostname.replace(/^www\./, '');
          link.textContent = label + (urls.length > 1 ? ' ' + (j + 1) : '');
          link.title = topic ? 'View the figures and original citation on this site' : raw;
          link.setAttribute('aria-label', topic ? 'Census tables and citation for ' + headings[i] : 'Source: ' + raw);
          const alternate = sourceAccess(url);
          if (alternate) {
            link.href = alternate;
            link.textContent = 'Local record ↗' + (urls.length > 1 ? ' ' + (j + 1) : '');
            link.title = 'View the local entry and original source';
            link.setAttribute('aria-label', 'Local record and source for ' + headings[i] + ' (' + url.hostname + ')');
          }
          cell.append(link);
        });
      } else {
        cell.textContent = value;
        if (/^-?\d+(\.\d+)?$/.test(value)) cell.className = 'num';
      }
      tr.append(cell);
    });
  }
  return table;
}

// Only the published dropdown values can be loaded from the local data directory.
const select = document.getElementById('file');
const controls = document.getElementById('preview-controls');
const info = document.getElementById('file-info');
const view = document.getElementById('preview');
const save = document.getElementById('save-file');
const fallback = document.getElementById('all-files');
const valid = new Map(Array.from(select.options, opt => [opt.value, opt.textContent]));
let loadVersion = 0;

async function showFile() {
  const file = select.value;
  if (!valid.has(file)) return;
  const name = valid.get(file), version = ++loadVersion;
  document.title = name + ' | WVU Tech Upward Bound';
  document.getElementById('table-title').textContent = name;
  save.href = 'data/' + file + '?v=20270101-school1';
  save.download = file;
  fallback.hidden = true;
  view.hidden = true;
  view.replaceChildren();
  info.textContent = 'Loading ' + file + '…';
  try {
    const response = await fetch(save.href, { cache: 'no-cache' });
    if (!response.ok) throw new Error('File unavailable');
    const [head, ...rows] = parseCSV(await response.text());
    if (version !== loadVersion) return;
    view.replaceChildren(makeTable(name, head, rows));
    view.scrollTop = view.scrollLeft = 0;
    view.hidden = false;
    info.textContent = file + ' · ' + rows.length + ' rows · ' + head.length + ' columns. Scroll across to see all columns.';
  } catch {
    if (version !== loadVersion) return;
    info.textContent = 'The preview could not load. Use Download CSV to open the file in Excel.';
    fallback.hidden = false;
  }
}
function selectFromURL() {
  const initial = new URLSearchParams(location.search).get('file');
  select.value = valid.has(initial) ? initial : select.options[0].value;
  showFile();
}
controls.hidden = false;
select.addEventListener('change', () => {
  const url = new URL(location.href);
  url.searchParams.set('file', select.value);
  history.replaceState(null, '', url);
  showFile();
});
window.addEventListener('popstate', selectFromURL);
selectFromURL();
