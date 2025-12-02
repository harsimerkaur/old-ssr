import { SUPER_SCRIPT_REGEX, BOLD_REGEX } from '../constants/AppConstants';

export function makeSuperScriptJSX(inputJSX) {
  let outputJSX = inputJSX;
  const matchedSuperScriptRegex = outputJSX.match(SUPER_SCRIPT_REGEX);
  if (matchedSuperScriptRegex) {
    matchedSuperScriptRegex.forEach(matcher => {
      const searchedArray = /\^([a-zA-Z0-9]+)\^/.exec(matcher);
      if (searchedArray) {
        const baseString = matcher.slice(0, searchedArray.index);
        const exponentStringWithRegex = matcher.slice(searchedArray.index);
        const exponentString = exponentStringWithRegex.replace(/(\^)/g, '');
        const replacedHtml = `${baseString}<sup>${exponentString}</sup>`;
        outputJSX = outputJSX.replace(matcher, replacedHtml);
      }
    });
  }
  return outputJSX;
}

export function makeBoldJSX(inputJSX) {
  let outputJSX = inputJSX;
  const matchedBoldRegex = outputJSX.match(BOLD_REGEX);
  if (matchedBoldRegex) {
    matchedBoldRegex.forEach(matcher => {
      const stringForBoldText = matcher.replace(/(\*)/g, '');
      const replacedHtml = `<b>${stringForBoldText}</b>`;
      outputJSX = outputJSX.replace(matcher, replacedHtml);
    });
  }
  return outputJSX;
}
