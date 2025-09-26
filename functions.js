function clamp(n, a, b){
    n = Number(n);
    if (Number.isNaN(n)) return null;
    return Math.max(a, Math.min(b, n));
}

function alert_paragraph_color(){
    const bR = clamp(document.getElementById('border_R').value, 0, 255);
    const bG = clamp(document.getElementById('border_G').value, 0, 255);
    const bB = clamp(document.getElementById('border_B').value, 0, 255);
    const width = Number(document.getElementById('border_width').value);
    const bgR = clamp(document.getElementById('bg_R').value, 0, 255);
    const bgG = clamp(document.getElementById('bg_G').value, 0, 255);
    const bgB = clamp(document.getElementById('bg_B').value, 0, 255);

    const p = document.getElementById('paragraph');
    if(!p){ alert('Paragraph element not found'); return; }

    // Validate that numeric fields were entered
    if (bR===null || bG===null || bB===null || bgR===null || bgG===null || bgB===null){
        alert('Please enter numbers 0-255 for all RGB fields');
        return;
    }

    // apply border color and width
    if (!Number.isFinite(width) || width < 0){
        alert('Please enter a valid border width (non-negative number)');
        return;
    }

    p.style.borderColor = `rgb(${bR}, ${bG}, ${bB})`;
    p.style.borderWidth = `${width}px`;
    p.style.backgroundColor = `rgb(${bgR}, ${bgG}, ${bgB})`;
}


function validate() {
    var pass1 = document.getElementById("pass1").value;
    var pass2 = document.getElementById("pass2").value;


    if (pass1.length < 8) {
        alert("The length of the first password is less than 8 letters!")
    } else if (pass2.length < 8) {
        alert("The length of the second password is less than 8 letters!")
    } else if (pass1 != pass2) {
        alert("No good bud not the same password")
    } else {
        alert("Yippee they are the same")
    }
}

// Client-side multiplication table generator
function generateTableFromForm(e){
    if(e && e.preventDefault) e.preventDefault();
    const sizeInput = document.getElementById('size');
    if(!sizeInput){ alert('Size input not found'); return; }
    const n = Number(sizeInput.value);
    if(!Number.isInteger(n) || n <= 0 || n > 100){
        alert('Please enter an integer between 1 and 100');
        return;
    }
    const container = document.getElementById('multContainer');
    renderMultiplicationTable(n, container);
}

function renderMultiplicationTable(n, container){
    if(!container) return;
    container.innerHTML = '';
    const table = document.createElement('table');
    table.style.borderCollapse = 'collapse';
    // header row
    const header = document.createElement('tr');
    header.appendChild(document.createElement('th'));
    for(let j=1;j<=n;j++){
        const th = document.createElement('th');
        th.textContent = j;
        th.style.border = '1px solid #ccc';
        th.style.padding = '4px 8px';
        header.appendChild(th);
    }
    table.appendChild(header);
    for(let i=1;i<=n;i++){
        const tr = document.createElement('tr');
        const th = document.createElement('th');
        th.textContent = i;
        th.style.border = '1px solid #ccc';
        th.style.padding = '4px 8px';
        tr.appendChild(th);
        for(let j=1;j<=n;j++){
            const td = document.createElement('td');
            td.textContent = i*j;
            td.style.border = '1px solid #eee';
            td.style.padding = '4px 8px';
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    container.appendChild(table);
}