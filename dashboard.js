const SUPABASE_URL = 'https://eizvvylfnullufzatzri.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpenZ2eWxmbnVsbHVmemF0enJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1MjMwNDcsImV4cCI6MjA4NjA5OTA0N30.l8YXYLmQMoWvGNV-2EC2_eInNJMjHL1dLGMHcpHUNUg'
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY)

async function loadDashboardStats() {

    const { data, error } = await _supabase
        .from('incidents')
        .select('*')

    if (error) {
        console.error("Error fetching stats:", error.message)
        return
    }


    document.getElementById('totalCount').innerText = data.length

    
    const bullying = data.filter(i => i.incident_type === 'Bullying').length
    const language = data.filter(i => i.incident_type === 'Language').length
    const digital = data.filter(i => i.incident_type === 'Digital Misuse').length


    document.getElementById('countBullying').innerText = bullying
    document.getElementById('countLanguage').innerText = language
    document.getElementById('countDigital').innerText = digital
}

async function logout() {
    await _supabase.auth.signOut()
    window.location.href = "index.html"
}


loadDashboardStats()