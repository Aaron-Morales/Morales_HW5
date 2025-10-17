//Create and run a function to change all paragraph elements to bold with a yellow
//background. 
//Hint: Google what style to use for bold font.
function makeParagraphsBold() {
    const paragraphs = document.querySelectorAll('p');
    for (let i = 0; i < paragraphs.length; i++) {
        paragraphs[i].style.fontWeight = 'bold';
        paragraphs[i].style.backgroundColor = 'yellow';
    }
}
makeParagraphsBold();