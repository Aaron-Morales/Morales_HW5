const displayText400 = () => {
    const courses = document.getElementsByClassName('400level');
    for (let i = 0; i < courses.length; i++) {
        console.log(courses[i].textContent.trim());
    };
}
displayText400();