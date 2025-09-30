function addRow() {
    const table = document.getElementById('scheduleTable').getElementsByTagName('tbody')[0];
    const newRow = table.rows[0].cloneNode(true);
    const inputs = newRow.querySelectorAll('input');
    inputs.forEach(input => input.value = '');
    table.appendChild(newRow);
}

function saveSchedule() {
    const classes = document.querySelectorAll('.class-input');
    const teachers = document.querySelectorAll('.teacher-input');
    const times = document.querySelectorAll('.time-input');

    let schedule = [];
    let clashFound = false;

    for (let i = 0; i < classes.length; i++) {
        let cls = classes[i].value.trim();
        let teacher = teachers[i].value.trim();
        let time = times[i].value.trim();

        if(cls === '' || teacher === '' || time === '') {
            alert('Please fill all fields');
            return;
        }

        // Clash check
        for (let j = 0; j < schedule.length; j++) {
            if(schedule[j].time === time) {
                clashFound = true;
            }
        }

        schedule.push({class: cls, teacher: teacher, time: time});
    }

    const resultDiv = document.getElementById('result');
    if (clashFound) {
        resultDiv.textContent = 'Schedule has clashes! Please fix.';
    } else {
        resultDiv.style.color = 'green';
        resultDiv.textContent = 'Schedule saved successfully with no clashes!';
    }
}