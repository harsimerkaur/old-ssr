function getFilterByName(allFilters, toSelectTag) {
  let userSpecialtyArray = [];
  let parentTab = '';

  allFilters.forEach(filters => {
    const specialtyFilter = filters.tags.filter(
      tag => tag.name === toSelectTag
    );
    // this is the user specialty
    if (specialtyFilter.length > 0) {
      parentTab = filters.list_name;
      userSpecialtyArray = specialtyFilter;
    }
  });
  return {
    userSpecialtyArray,
    parentTab,
  };
}

export function getSelectedFilter(allFilters, profile) {
  let userSpecialtyArray = [];
  let parentTab = '';

  allFilters.forEach(filters => {
    const specialtyFilter = filters.tags.filter(tag => tag.is_selected);
    // this is the user specialty
    if (specialtyFilter.length > 0) {
      parentTab = filters.list_name;
      userSpecialtyArray = specialtyFilter;
    }
  });
  if (parentTab === '') {
    return getFilterByName(allFilters, profile.user._specialty.specialty_name);
  }
  return {
    userSpecialtyArray,
    parentTab,
  };
}

export function getSuggestionsAsPerFilter(filters, listName) {
  const filteredFilters = filters.filter(
    eachFilter => eachFilter.list_name === listName
  );
  if (filteredFilters && filteredFilters.length) {
    return filteredFilters[0].tags;
  }
  return [];
}

export function onPaste(event) {
  event.preventDefault();
  // event.clipboardData is undefined in IE
  if (event.clipboardData) {
    const text = event.clipboardData.getData('text');
    document.execCommand('insertText', false, text);
  } else if (window.clipboardData) {
    const text = window.clipboardData.getData('Text');
    window
      .getSelection()
      .getRangeAt(0)
      .insertNode(document.createTextNode(text));
  }
}

function getTextForFirefox(el) {
  // Taken from http://stackoverflow.com/a/3908094
  let text = '';
  if (typeof window.getSelection !== 'undefined') {
    const sel = window.getSelection();
    const tempRange = sel.getRangeAt(0);
    sel.removeAllRanges();
    const range = document.createRange();
    range.selectNodeContents(el);
    sel.addRange(range);
    text = sel.toString();
    sel.removeAllRanges();
    sel.addRange(tempRange);
  }
  return text;
}

export function getText(element) {
  return element.innerText || getTextForFirefox(element);
}
