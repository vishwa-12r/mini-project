// FORM SUBMIT
document.getElementById("skillForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // PAGE SWITCH
    document.getElementById("formSection").style.display = "none";
    document.getElementById("resultSection").style.display = "block";

    // INPUT VALUES
    let name = document.getElementById("name").value;
    let degree = document.getElementById("degree").value;
    let interest = document.getElementById("interest").value;
    let location = document.getElementById("location").value;

    let course = "";
    let skills = "";
    let companies = "";
    let roadmap = "";

    // 🔥 SMART CATEGORY LOGIC (51+ interest support)

    // IT CATEGORY
    if ([
        "IT","Java","Python","Full Stack","Frontend","Backend",
        "Data Science","Machine Learning","AI","Cyber Security",
        "Cloud Computing","DevOps","Software Testing",
        "Mobile App Dev","Game Development"
    ].includes(interest)) {

        course = "Java Full Stack / Python / Data Science";
        skills = "Programming, Web Development, SQL, Problem Solving";
        companies = "TCS, Infosys, Zoho";
        roadmap = `
        1. Learn Programming Basics<br>
        2. Build Projects<br>
        3. Learn Frameworks<br>
        4. Apply Jobs
        `;
    }

    // CREATIVE CATEGORY
    else if ([
        "UI/UX Design","Graphic Design","Video Editing",
        "Animation","VFX","Photography","Content Writing"
    ].includes(interest)) {

        course = "UI/UX / Graphic Design / Video Editing";
        skills = "Creativity, Design Tools, Editing";
        companies = "Media, Startups, Freelancing";
        roadmap = `
        1. Learn Tools<br>
        2. Build Portfolio<br>
        3. Freelance / Apply Jobs
        `;
    }

    // CORE CATEGORY
    else if ([
        "Mechanical","Civil","Electrical","Electronics"
    ].includes(interest)) {

        course = "Core Engineering Tools";
        skills = "Technical Knowledge, Field Work";
        companies = "Core Industries";
        roadmap = `
        1. Learn Core Concepts<br>
        2. Practical Training<br>
        3. Industry Job Apply
        `;
    }

    // BUSINESS CATEGORY
    else if ([
        "MBA","Digital Marketing","Finance","HR","Sales","Entrepreneurship"
    ].includes(interest)) {

        course = "MBA / Digital Marketing / Finance";
        skills = "Management, Marketing, Communication";
        companies = "Corporate, Startups";
        roadmap = `
        1. Learn Business Basics<br>
        2. Internship<br>
        3. Job / Startup
        `;
    }

    // HEALTHCARE
    else if ([
        "Nursing","Medical Coding","Lab Technician"
    ].includes(interest)) {

        course = "Healthcare Training Courses";
        skills = "Medical Knowledge";
        companies = "Hospitals";
        roadmap = `
        1. Certification Course<br>
        2. Internship<br>
        3. Hospital Job
        `;
    }

    // DEFAULT
    else {
        course = "General Skill Development";
        skills = "Basic Skills + Communication";
        companies = "Various Fields";
        roadmap = `
        1. Learn Basics<br>
        2. Explore Field<br>
        3. Build Skills
        `;
    }

    // 🎯 OUTPUT UI
    let output = `
    <div class="card">
    👋 Hello ${name}, ${degree} student from ${location}
    </div>

    <div class="card">
    🎯 Selected Interest: ${interest}
    </div>

    <div class="card">
    🔥 Recommended Course:<br>${course}
    </div>

    <div class="card">
    🧠 Skills You Will Gain:<br>${skills}
    </div>

    <div class="card">
    🪜 Roadmap:<br>${roadmap}
    </div>

    <div class="card">
    🏢 Companies:<br>${companies}
    </div>

    <div class="card">
    💰 Salary:<br>₹3–8 LPA
    </div>

    <div class="card">
    ⚡ Reality Check:<br>Daily practice + Projects = Job
    </div>

    <div class="card">
    🚀 Pro Tip:<br>Don't just learn → Build projects
    </div>
    `;

    document.getElementById("result").innerHTML = output;
});


// BACK BUTTON
function goBack() {
    document.getElementById("formSection").style.display = "block";
    document.getElementById("resultSection").style.display = "none";
}