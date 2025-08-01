const form = document.getElementById("experienceForm");
const experienceList = document.getElementById("experienceList");
const searchInput = document.getElementById("searchCompany");
const filterSelect = document.getElementById("filterDifficulty");
const stats = document.getElementById("stats");

let experiences = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const f = form.elements;
  const rawDate = new Date(f[6].value);
  const formattedDate = `${String(rawDate.getDate()).padStart(2, "0")}_${String(rawDate.getMonth() + 1).padStart(2, "0")}_${rawDate.getFullYear()}`;

  const newExp = {
    name: f[0].value,
    roll: f[1].value,
    year: f[2].value,
    branch: f[3].value,
    company: f[4].value,
    role: f[5].value,
    date: formattedDate,
    difficulty: f[7].value,
    category: f[8].value,
    description: f[9].value,
    likes: 0,
    comments: []
  };

  experiences.unshift(newExp);
  form.reset();
  displayExperiences();
  updateStats();
});

function displayExperiences() {
  experienceList.innerHTML = "";
  const searchTerm = searchInput.value.toLowerCase();
  const filterVal = filterSelect.value;

  experiences.filter(exp =>
    exp.company.toLowerCase().includes(searchTerm) &&
    (filterVal ? exp.difficulty === filterVal : true)
  ).forEach((exp, index) => {
    const card = document.createElement("div");
    card.className = "experience-card";

    const commentsHTML = exp.comments.map(c => `<p>💬 ${c}</p>`).join("");

    card.innerHTML = `
      <h3>${exp.company}</h3>
      <p class="meta"><strong>${exp.name}</strong> (${exp.roll}, ${exp.branch}, ${exp.year})</p>
      <p><strong>Role:</strong> ${exp.role}</p>
      <p><strong>Difficulty:</strong> ${exp.difficulty}</p>
      <p><strong>Date:</strong> ${exp.date}</p>
      <p><strong>Category:</strong> ${exp.category}</p>
      <p>${exp.description}</p>
      <button class="like-btn" onclick="likeExperience(${index})">❤️ Like (${exp.likes})</button>
      <button class="download-btn" onclick="downloadPDF(${index})">⬇️ Download PDF</button>
      <div class="comment-box">
        <textarea rows="2" placeholder="Add a comment..." id="comment-${index}"></textarea>
        <button onclick="addComment(${index})">Post Comment</button>
        ${commentsHTML}
      </div>
    `;
    experienceList.appendChild(card);
  });
}

function likeExperience(index) {
  experiences[index].likes++;
  displayExperiences();
}

function addComment(index) {
  const textarea = document.getElementById(`comment-${index}`);
  const commentText = textarea.value.trim();
  if (commentText !== "") {
    experiences[index].comments.push(commentText);
    textarea.value = "";
    displayExperiences();
  }
}

function updateStats() {
  const total = experiences.length;
  const uniqueCompanies = new Set(experiences.map(e => e.company));
  stats.textContent = `Total: ${total} experiences, ${uniqueCompanies.size} companies`;
}

searchInput.addEventListener("input", displayExperiences);
filterSelect.addEventListener("change", displayExperiences);

// Dark mode toggle
document.getElementById("toggleMode").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// PDF download
function downloadPDF(index) {
  const exp = experiences[index];
  const content = `
    Company: ${exp.company}
    Name: ${exp.name}
    Roll: ${exp.roll}
    Branch: ${exp.branch}
    Year: ${exp.year}
    Role: ${exp.role}
    Date: ${exp.date}
    Difficulty: ${exp.difficulty}
    Category: ${exp.category}

    Experience:
    ${exp.description}
  `;
  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${exp.name}_${exp.company}_experience.txt`;
  link.click();
}
