// question 9
function countWords(paragraph) {
    return paragraph.trim().split(/\s+/).length;
}

console.log(countWords("This is a paragraph with multiple words."));
