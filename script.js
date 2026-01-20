// 1. LocalStorage - Cookie Banner
const banner = document.getElementById('cookie-banner');
if (!localStorage.getItem('cookies_accepted')) {
    setTimeout(() => banner.classList.add('show'), 2000);
}
document.getElementById('close-cookie').onclick = () => {
    localStorage.setItem('cookies_accepted', 'true');
    banner.classList.remove('show');
};

// 2. Password Show/Hide
const passInput = document.getElementById('password');
document.getElementById('toggle-pass').onclick = function() {
    const isPass = passInput.type === 'password';
    passInput.type = isPass ? 'text' : 'password';
    this.textContent = isPass ? '🔒' : '👁️';
};

// 3. Validation & Login (Regex გამოყენებით)
document.getElementById('auth-form').onsubmit = function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pass = passInput.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let isValid = true;

    if (!emailRegex.test(email)) {
        document.getElementById('email-err').textContent = "არასწორი იმეილი";
        isValid = false;
    } else { document.getElementById('email-err').textContent = ""; }

    if (pass.length < 6) {
        document.getElementById('pass-err').textContent = "მინ. 6 სიმბოლო";
        isValid = false;
    } else { document.getElementById('pass-err').textContent = ""; }

    if (isValid) {
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('dashboard-page').style.display = 'block';
        document.body.style.backgroundColor = '#f8faf9';
        initDashboard(email.split('@')[0]);
    }
};

// 4. API & Data Logic (საწვავი, დაზღვევა, საკვები, კომუნალურები)
async function initDashboard(name) {
    document.getElementById('user-greeting').textContent = `Hi, ${name}!`;
    
    // პროგრეს ბარის ანიმაცია
    setTimeout(() => {
        const fill = document.getElementById('progress-fill');
        fill.style.width = '30%';
        fill.textContent = '30%';
    }, 500);

    const categories = ["საწვავი", "დაზღვევა", "საკვები", "კომუნალურები"];
    const container = document.getElementById('api-data-container');
    
    try {
        // Fetch მონაცემები სერვერიდან (async/await)
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=4');
        const data = await response.json();
        
        container.innerHTML = "";
        data.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'api-card';
            card.innerHTML = `
                <div><strong>${categories[index]}</strong><br><small>დღეს</small></div>
                <div style="font-weight:600">-$${Math.floor(Math.random() * 150) + 20}</div>
            `;
            container.appendChild(card);
        });
    } catch (err) {
        container.innerHTML = "მონაცემების ჩატვირთვა ვერ მოხერხდა.";
    }
}

// 5. Burger Menu
const burger = document.getElementById('burger-menu');
const nav = document.getElementById('side-nav');
burger.onclick = () => nav.classList.toggle('active');

// 6. Logout
document.getElementById('logout-btn').onclick = () => location.reload();