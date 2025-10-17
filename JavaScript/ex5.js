<script>
let outputDiv = document.getElementById("output");
let tableHTML = '<table>';
    for (let i = 1; i = 12; i++) 
        if (i % 4 === 0) {
            let className = 'blue-background';
            tableHTML += `<tr class="${className}">`;
        }
        tableHTML += `<td>${i}</td>`;
        if (i % 4 === 0) {
            tableHTML += '</tr>';
        }
     
tableHTML += '</table>';
outputDiv.innerHTML = tableHTML;
</script>