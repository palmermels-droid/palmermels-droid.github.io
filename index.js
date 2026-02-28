const greeting = document.getElementById("greeting");
greeting.style.textAlign = "center";
greeting.style.marginTop = "50px";
const username = window.prompt("What is your name?", "Your name here");
greeting.innerHTML = "Welcome to my website" + username;

function generateYearCalendar(year) {
    const calendarDiv = document.getElementById("calendar");
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    for (let month = 0; month < 12; month++) {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        let monthDiv = document.createElement("div");
        monthDiv.className = "month";

        let title = document.createElement("h3");
        title.textContent = `${monthNames[month]} ${year}`;
        monthDiv.appendChild(title);

        let table = document.createElement("table");
        let headerRow = document.createElement("tr");
        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        days.forEach(d => {
            let th = document.createElement("th");
            th.textContent = d;
            headerRow.appendChild(th);
        });

        table.appendChild(headerRow);

        let row = document.createElement("tr");

        // Empty cells before the first day
        for (let i = 0; i < firstDay; i++) {
            row.appendChild(document.createElement("td"));
        }

        // Fill in the days
        for (let day = 1; day <= daysInMonth; day++) {
            let cell = document.createElement("td");
            cell.textContent = day;
            row.appendChild(cell);

            if ((firstDay + day) % 7 === 0) {
                table.appendChild(row);
                row = document.createElement("tr");
            }
        }

        table.appendChild(row);
        monthDiv.appendChild(table);
        calendarDiv.appendChild(monthDiv);

        generateYearCalendar(new Date().getFullYear());
    }
}


