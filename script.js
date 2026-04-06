/**
 * Simple Authentication logic
 */
function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("portfolio").style.display = "block";
    } else {
        document.getElementById("error").innerText = "Invalid Username or Password";
    }
}

/**
 * Handles dynamic content generation for portfolio sections
 */
function openSection(name) {
    const popup = document.createElement('div');
    popup.className = 'popup';

    let content = "";

    if (name === "Home") {
        content = `
        <div class="popup-box">
            <h1>Hi, I'm Goyal Raj</h1>
            <p>Frontend Developer</p>
        </div>`;
    } 
    else if (name === "About") {
        content = `
        <div class="popup-box">
            <h2>About Me</h2>
            <p style="margin-top:15px;">Frontend Developer passionate about building interactive and modern web applications.</p>
        </div>`;
    } 
    else if (name === "Projects") {
        content = `
        <div class="popup-box">
            <h2>My Projects</h2>
            <div style="text-align:left; margin-top:20px">
                <h3>1. Federated Deep Learning for XSS Detection</h3>
                <p>• Developed a real-time system using Federated Learning to ensure privacy while maintaining high detection accuracy.</p>
                <p>• Stack: Python, TensorFlow, Flask, JS.</p>
                
                <h3 style="margin-top:15px;">2. Weather Prediction System</h3>
                <p>• Built an ML model using historical data to forecast trends with Scikit-learn and Pandas.</p>
            </div>
        </div>`;
    } 
    else if (name === "Contact") {
        content = `
        <div class="popup-box">
            <h2>Connect with Me</h2>
            <div style="font-size: 30px; margin-top: 20px; display: flex; justify-content: center; gap: 20px;">
                <a href="mailto:goyalraj104@gmail.com" style="color:#fff;"><i class="fas fa-envelope"></i></a>
                <a href="https://www.instagram.com/goyal_raj_1607" target="_blank" style="color:#fff;"><i class="fab fa-instagram"></i></a>
                <a href="https://www.facebook.com/goyal.raj.1232" target="_blank" style="color:#fff;"><i class="fab fa-facebook"></i></a>
            </div>
        </div>`;
    }

    popup.innerHTML = content;
    document.body.appendChild(popup);

    // Close popup when clicking outside the box
    popup.onclick = (e) => {
        if (e.target === popup) {
            popup.remove();
        }
    };
}