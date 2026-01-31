import supabase from "./config.js";

const { data: { user } } = await supabase.auth.getUser();

async function loadResumes() {
  const { data } = await supabase
    .from("resumes")
    .select("*")
    .eq("user_id", user.id);

  render(data);
}

function render(data) {
  cards.innerHTML = "";
  data.forEach(r => {
    cards.innerHTML += `
      <div class="card">
        <h3>${r.title}</h3>
        <p>${r.skills}</p>
        <br>
        <button class="btnss" onclick="view('${r.id}')">View</button>
        <button class="btnss" onclick="edit('${r.id}')">Edit</button>
        <button class="btnss" onclick="del('${r.id}')">Delete</button>
      </div>
    `;
  });
}

search.oninput = e => {
  const val = e.target.value.toLowerCase();
  document.querySelectorAll(".card").forEach(c => {
    c.style.display = c.innerText.toLowerCase().includes(val) ? "block" : "none";
  });
};

window.createNew = () => {
  localStorage.removeItem("rid");
  location.href = "resume.html";
};

window.view = id => {
  localStorage.setItem("rid", id);
  location.href = "preview.html";
};

window.edit = id => {
  localStorage.setItem("rid", id);
  location.href = "resume.html";
};

window.del = async id => {
  await supabase.from("resumes").delete().eq("id", id);
  loadResumes();
};

loadResumes();
