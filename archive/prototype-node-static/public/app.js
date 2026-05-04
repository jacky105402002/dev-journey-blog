const app = document.querySelector("#app");
let site = null;
let selectedType = "posts";
let selectedId = null;

async function loadSite() {
  const response = await fetch("/api/site");
  site = await response.json();
}

async function saveSite() {
  await fetch("/api/site", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(site)
  });
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function tags(items = []) {
  return `<div class="badge-row">${items.map((item) => `<span class="badge">${escapeHtml(item)}</span>`).join("")}</div>`;
}

function projectCard(project) {
  return `
    <article class="card status-${project.status}">
      <div class="badge-row">
        <span class="badge">${escapeHtml(project.category)}</span>
        <span class="badge">${escapeHtml(project.status)}</span>
      </div>
      <h3>${escapeHtml(project.name)}</h3>
      <p>${escapeHtml(project.summary)}</p>
      <p>${escapeHtml(project.story)}</p>
      ${tags(project.highlights)}
      <a class="button" href="${project.repo}" target="_blank" rel="noreferrer">GitHub</a>
    </article>
  `;
}

function postItem(post) {
  return `
    <article>
      <time>${escapeHtml(post.date)}</time>
      <div>
        <div class="badge-row">
          <span class="badge">${escapeHtml(post.status)}</span>
          ${(post.tags || []).map((tag) => `<span class="badge">${escapeHtml(tag)}</span>`).join("")}
        </div>
        <h3>${escapeHtml(post.title)}</h3>
        <p>${escapeHtml(post.excerpt)}</p>
        <p>${escapeHtml(post.body)}</p>
      </div>
    </article>
  `;
}

function renderHome() {
  const featured = site.projects.filter((project) => project.status === "featured");
  app.innerHTML = `
    <section class="hero">
      <div>
        <h1>${escapeHtml(site.profile.name)} Dev Journey</h1>
        <p>${escapeHtml(site.profile.tagline)}</p>
        <div class="actions">
          <a class="button primary" href="#/projects">看精選專案</a>
          <a class="button" href="${site.profile.github}" target="_blank" rel="noreferrer">GitHub Profile</a>
        </div>
      </div>
      <aside class="hero-panel">
        <p>${escapeHtml(site.profile.intro)}</p>
        <div class="metrics">
          <div class="metric"><strong>${site.projects.length}</strong><span>projects</span></div>
          <div class="metric"><strong>${site.posts.length}</strong><span>posts</span></div>
          <div class="metric"><strong>${featured.length}</strong><span>featured</span></div>
        </div>
      </aside>
    </section>
    <section>
      <div class="section-head">
        <h2>精選主軸</h2>
        <a href="#/editor">管理內容</a>
      </div>
      <div class="grid">${featured.map(projectCard).join("")}</div>
    </section>
    <section>
      <div class="section-head"><h2>開發歷程</h2></div>
      <div class="timeline">${site.posts.map(postItem).join("")}</div>
    </section>
  `;
}

function renderProjects() {
  app.innerHTML = `
    <div class="section-head">
      <h2>專案資料庫</h2>
      <a href="#/editor">新增或編輯</a>
    </div>
    <div class="grid">${site.projects.map(projectCard).join("")}</div>
  `;
}

function renderPosts() {
  app.innerHTML = `
    <div class="section-head">
      <h2>文章與紀錄</h2>
      <a href="#/editor">寫新文章</a>
    </div>
    <div class="timeline">${site.posts.map(postItem).join("")}</div>
  `;
}

function emptyPost() {
  return {
    id: `post-${Date.now()}`,
    title: "新的開發紀錄",
    date: new Date().toISOString().slice(0, 10),
    status: "draft",
    tags: [],
    excerpt: "",
    body: ""
  };
}

function emptyProject() {
  return {
    id: `project-${Date.now()}`,
    name: "新的 side project",
    repo: "",
    status: "candidate",
    category: "Side Project",
    summary: "",
    story: "",
    highlights: [],
    visibility: "public"
  };
}

function selectedCollection() {
  return site[selectedType];
}

function selectedRecord() {
  const collection = selectedCollection();
  if (!selectedId && collection.length) selectedId = collection[0].id;
  return collection.find((item) => item.id === selectedId) || collection[0];
}

function updateRecord(form) {
  const record = selectedRecord();
  const data = new FormData(form);
  for (const [key, value] of data.entries()) {
    if (key === "tags" || key === "highlights") {
      record[key] = String(value).split(",").map((item) => item.trim()).filter(Boolean);
    } else {
      record[key] = value;
    }
  }
}

function renderEditor() {
  const collection = selectedCollection();
  const record = selectedRecord();
  const isPost = selectedType === "posts";
  app.innerHTML = `
    <div class="section-head">
      <h2>個人編輯後台</h2>
      <div class="actions">
        <button data-type="posts">文章</button>
        <button data-type="projects">專案</button>
        <button class="primary" data-save="true">儲存</button>
      </div>
    </div>
    <p class="notice">這是本機後台原型，資料寫入 <code>data/db.json</code>。正式上線前建議加登入、資料庫與備份。</p>
    <section class="editor-layout">
      <aside class="editor-panel">
        <button class="list-button primary" data-new="true">新增${isPost ? "文章" : "專案"}</button>
        ${collection.map((item) => `<button class="list-button" data-id="${item.id}">${escapeHtml(isPost ? item.title : item.name)}</button>`).join("")}
      </aside>
      <form class="editor-panel form" id="edit-form">
        ${isPost ? postForm(record) : projectForm(record)}
      </form>
    </section>
  `;
}

function postForm(post) {
  return `
    <label>Title<input name="title" value="${escapeHtml(post.title)}" /></label>
    <label>Date<input name="date" value="${escapeHtml(post.date)}" /></label>
    <label>Status<select name="status">
      ${["draft", "published"].map((status) => `<option ${post.status === status ? "selected" : ""}>${status}</option>`).join("")}
    </select></label>
    <label>Tags<input name="tags" value="${escapeHtml((post.tags || []).join(", "))}" /></label>
    <label>Excerpt<textarea name="excerpt">${escapeHtml(post.excerpt)}</textarea></label>
    <label>Body<textarea name="body">${escapeHtml(post.body)}</textarea></label>
  `;
}

function projectForm(project) {
  return `
    <label>Name<input name="name" value="${escapeHtml(project.name)}" /></label>
    <label>Repo<input name="repo" value="${escapeHtml(project.repo)}" /></label>
    <label>Status<select name="status">
      ${["featured", "candidate", "supporting"].map((status) => `<option ${project.status === status ? "selected" : ""}>${status}</option>`).join("")}
    </select></label>
    <label>Category<input name="category" value="${escapeHtml(project.category)}" /></label>
    <label>Summary<textarea name="summary">${escapeHtml(project.summary)}</textarea></label>
    <label>Story<textarea name="story">${escapeHtml(project.story)}</textarea></label>
    <label>Highlights<input name="highlights" value="${escapeHtml((project.highlights || []).join(", "))}" /></label>
  `;
}

async function route() {
  if (!site) await loadSite();
  const path = location.hash.replace("#", "") || "/";
  if (path === "/projects") renderProjects();
  else if (path === "/posts") renderPosts();
  else if (path === "/editor") renderEditor();
  else renderHome();
}

document.addEventListener("click", async (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  if (target.dataset.type) {
    selectedType = target.dataset.type;
    selectedId = null;
    renderEditor();
  }

  if (target.dataset.id) {
    selectedId = target.dataset.id;
    renderEditor();
  }

  if (target.dataset.new) {
    const record = selectedType === "posts" ? emptyPost() : emptyProject();
    site[selectedType].unshift(record);
    selectedId = record.id;
    renderEditor();
  }

  if (target.dataset.save) {
    const form = document.querySelector("#edit-form");
    if (form) updateRecord(form);
    await saveSite();
    renderEditor();
  }
});

window.addEventListener("hashchange", route);
route();
