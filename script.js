document.getElementById('nameForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const day = parseInt(document.getElementById('day').value);
    const month = parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);
    const gender = document.getElementById('gender').value;

    if (isNaN(day) || isNaN(month) || isNaN(year) || day < 1 || day > 31 || month < 1 || month > 12 || !gender) {
        alert('Please enter valid inputs!');
        return;
    }

    const CC = Math.floor(year / 100);
    const YY = year % 100;
    const MM = month;
    const DD = day;

    const d = (4 * CC - 2 * CC - 1 + 45 * YY + 1026 * (MM + 1) + DD) % 7;

    const names = {
        0: { male: 'Kwasi', female: 'Akosua' },
        1: { male: 'Kwadwo', female: 'Adwoa' },
        2: { male: 'Kwabena', female: 'Abenaa' },
        3: { male: 'Kwaku', female: 'Akua' },
        4: { male: 'Yaw', female: 'Yaa' },
        5: { male: 'Kofi', female: 'Afua' },
        6: { male: 'Kwame', female: 'Ama' }
    };

    const akanName = names[d][gender];
    document.getElementById('result').innerText = `Your Akan name is: ${akanName}`;
});