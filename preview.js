import supabase from "./config.js";

const id = localStorage.getItem("rid");

const { data } = await supabase
  .from("resumes")
  .select("*")
  .eq("id", id)
  .single();

resume.innerHTML = `
  <h1>${data.personal.name}</h1>
  <h3>${data.title}</h3>
  <p>${data.summary}</p>

  <h4>Education</h4>
  <p>${data.education}</p>

  <h4>Experience</h4>
  <p>${data.experience}</p>

  <h4>Skills</h4>
  <p>${data.skills}</p>

  <h4>Projects</h4>
  <p>${data.projects}</p>

  <h4>Languages</h4>
  <p>${data.languages}</p>
`;

let certHTML = "<h4>Certificates</h4><div class='cert-container'>";
data.projects.forEach(url => {
  certHTML += `<img src="${url}" alt="certificate" />`;
});
certHTML += "</div>";
resume.innerHTML += certHTML;


projects.forEach(url => {
  const img = document.createElement("img");
  img.src = url;       
  img.alt = "Certificate";
  previewDiv.appendChild(img);
});
