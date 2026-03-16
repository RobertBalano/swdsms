const SUPABASE_URL = 'https://eizvvylfnullufzatzri.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpenZ2eWxmbnVsbHVmemF0enJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1MjMwNDcsImV4cCI6MjA4NjA5OTA0N30.l8YXYLmQMoWvGNV-2EC2_eInNJMjHL1dLGMHcpHUNUg'
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY)

let allIncidents = []; 

async function fetchReports() {
    const { data, error } = await _supabase
        .from('incidents')
        .select('*')
        .order('incident_date', { ascending: false });

    if (error) {
        console.error("Error:", error.message);
        return;
    }

    allIncidents = data;
    renderTable(allIncidents);
}

function renderTable(list) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = ""; 

    list.forEach(incident => {
        const row = `
            <tr>
                <td>${incident.student_name || 'Anonymous'}</td>
                <td>${incident.grade_section}</td>
                <td>${incident.incident_type}</td>
                <td>${incident.description}</td>
                <td>${incident.incident_date}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}


function filterTable() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = allIncidents.filter(incident => 
        (incident.student_name || "").toLowerCase().includes(searchTerm)
    );
    renderTable(filtered);
}


async function checkUser() {
    const { data: { user } } = await _supabase.auth.getUser();
    if (!user) {
        alert("Access Denied.");
        window.location.href = "index.html";
    } else {
        fetchReports();
    }
}

checkUser();