const SUPABASE_URL = 'https://eizvvylfnullufzatzri.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpenZ2eWxmbnVsbHVmemF0enJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1MjMwNDcsImV4cCI6MjA4NjA5OTA0N30.l8YXYLmQMoWvGNV-2EC2_eInNJMjHL1dLGMHcpHUNUg'

const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY)


async function loginUser() {
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    const loginBtn = document.getElementById('loginBtn')

    if (!email || !password) {
        alert("Please enter both email and password")
        return
    }

    
    loginBtn.disabled = true
    loginBtn.innerText = "Logging in..."


    const { data, error } = await _supabase.auth.signInWithPassword({
        email: email,
        password: password,
    })

    if (error) {
        alert("Login failed: " + error.message)
        loginBtn.disabled = false
        loginBtn.innerText = "Login"
    } else {
        alert("Login successful!")
        window.location.href = "dashboard.html";
        console.log("User Data:", data)
    }
}