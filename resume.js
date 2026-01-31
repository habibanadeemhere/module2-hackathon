import supabase from "./config.js";


const heading = document.getElementById("heading");
const saveBtn = document.getElementById("saveBtn");

const title = document.getElementById("title");
const nameInput = document.getElementById("name");
const summary = document.getElementById("summary");
const education = document.getElementById("education");
const experience = document.getElementById("experience");
const skills = document.getElementById("skills");
const projects = document.getElementById("projects");
const languages = document.getElementById("languages");


const { data: { user }, error: userError } = await supabase.auth.getUser();
if (!user) {
  alert("Please login first");
  location.href = "login.html";
}


const rid = localStorage.getItem("rid");

if (rid) {
  heading.innerText = "Edit Resume";
  saveBtn.innerText = "Update Resume";

  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("id", rid)
    .single();

  if (error) {
    console.log(error);
    alert("Resume not found");
  } else {
    title.value = data.title || "";
    nameInput.value = data.personal?.name || "";
    summary.value = data.summary || "";
    education.value = data.education || "";
    experience.value = data.experience || "";
    skills.value = data.skills || "";
    projects.value = data.projects || "";
    languages.value = data.languages || "";
  }

} else {
  heading.innerText = "Create Resume";
  saveBtn.innerText = "Create Resume";
}

saveBtn.onclick = async () => {
  const payload = {
    user_id: user.id,
    title: title.value,
    personal: { name: nameInput.value },
    summary: summary.value,
    education: education.value,
    experience: experience.value,
    skills: skills.value,
    projects: projects.value,
    languages: languages.value
  };

  let response;

  if (rid) {
    response = await supabase
      .from("resumes")
      .update(payload)
      .eq("id", rid)
      .eq("user_id", user.id); 
  } else {
    response = await supabase
      .from("resumes")
      .insert(payload);
  }

  if (response.error) {
    console.log(response.error);
    alert("Error saving resume");
  } else {
    localStorage.removeItem("rid");
    location.href = "home.html";
  }
};


async function uploadCertificates(files) {
  if (!files.length) return [];

  const urls = [];
  for (let file of files) {
    const fileName = `${Date.now()}_${file.name}`;
    const { data, error } = await supabase.storage
      .from("certificates")
      .upload(fileName, file, { cacheControl: '3600', upsert: true });

    if (!error) {
      const url = supabase.storage
        .from("certificates")
        .getPublicUrl(fileName).data.publicUrl;
      urls.push(url);
    } else {
      console.log("Upload error:", error.message);
    }
  }
  return urls;
}


