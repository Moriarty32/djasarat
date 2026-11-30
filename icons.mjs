const paths = {
  diagonal: 'M5 19 19 5M5 5h14v14',
  right: 'M4 12h16m-7-7 7 7-7 7',
  left: 'M20 12H4m7-7-7 7 7 7',
  up: 'M12 20V4m-7 7 7-7 7 7'
};
export function arrowMarkup(direction = 'diagonal') {
  const path = paths[direction] || paths.diagonal;
  return `<svg class="arrow-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
}
export function replaceTextArrows(html) {
  const directions = {'↗':'diagonal','→':'right','←':'left','↑':'up','↟':'up'};
  return html.replace(/>([^<]+)</g, (match, text) => `>${text.replace(/[↗→←↑↟][\uFE0E\uFE0F]?/g, symbol => arrowMarkup(directions[symbol[0]]))}<`);
}
export function setArrowLabel(element, label, direction = 'diagonal') {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  for (const [key,value] of Object.entries({class:'arrow-icon',width:'20',height:'20',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.4','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'})) svg.setAttribute(key,value);
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', paths[direction] || paths.diagonal);svg.append(path);
  element.replaceChildren(document.createTextNode(label+' '),svg);
}
