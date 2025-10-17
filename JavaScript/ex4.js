// 4. Create and run a function to add a link to the College of Business between the CSULB link and the IS link.
// Link: https://www.csulb.edu/college-of-business

const addCollegeOfBusinessLink = () => {
    const ul = document.getElementById('links');
    const li = document.createElement('li');
    li.innerHTML = '<a href="https://www.csulb.edu/college-of-business">College of Business</a>';
    ul.insertBefore(li, document.getElementById('is'));
};
addCollegeOfBusinessLink();
