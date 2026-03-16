const SUPABASE_URL = 'https://eizvvylfnullufzatzri.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpenZ2eWxmbnVsbHVmemF0enJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1MjMwNDcsImV4cCI6MjA4NjA5OTA0N30.l8YXYLmQMoWvGNV-2EC2_eInNJMjHL1dLGMHcpHUNUg'
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY)

async function submitReport() {
    const reportData = {
        student_name: document.getElementById('studentName').value,
        grade_section: document.getElementById('gradeSection').value,
        incident_type: document.getElementById('incidentType').value,
        description: document.getElementById('description').value,
        incident_date: document.getElementById('incidentDate').value
    }

    const { data, error } = await _supabase
        .from('incidents')
        .insert([reportData])

    if (error) {
        alert("Error submitting report: " + error.message)
    } else {
        alert("Report submitted successfully and anonymously.")
        window.location.reload() 
    }
}