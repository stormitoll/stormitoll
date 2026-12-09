const PROJECTS=[{"id": "residential", "name": "Modern Residence", "category": "Residential", "budget": "Demo Project", "desc": "Residential construction concept featuring organized planning, modern exterior design, and clear project presentation.", "image": "assets/projects/residential.svg"}, {"id": "commercial", "name": "Commercial Build-Out", "category": "Commercial", "budget": "Demo Project", "desc": "Commercial construction concept for office, retail, or professional spaces with structured project coordination.", "image": "assets/projects/commercial.svg"}, {"id": "kitchen", "name": "Kitchen Renovation", "category": "Renovation", "budget": "Demo Project", "desc": "Interior renovation concept focused on layout improvement, finishes, lighting, and functional upgrades.", "image": "assets/projects/kitchen.svg"}, {"id": "bathroom", "name": "Bathroom Remodel", "category": "Remodeling", "budget": "Demo Project", "desc": "Bathroom remodeling concept with modern finishes, organized scope, and updated interior presentation.", "image": "assets/projects/bathroom.svg"}, {"id": "exterior", "name": "Exterior Improvement", "category": "Exterior", "budget": "Demo Project", "desc": "Exterior property improvement concept covering finishes, entry areas, repairs, and visual upgrades.", "image": "assets/projects/exterior.svg"}, {"id": "office", "name": "Office Renovation", "category": "Commercial", "budget": "Demo Project", "desc": "Professional office renovation concept with modern layout, finishes, and coordinated improvement phases.", "image": "assets/projects/office.svg"}];
let currentFilter="All";
const $=id=>document.getElementById(id);

function render(){
  const list=PROJECTS.filter(p=>currentFilter==="All"||p.category===currentFilter);
  $("projectGrid").innerHTML=list.map(p=>`
  <article class="card">
    <img src="${p.image}" alt="${p.name}">
    <div class="card-body">
      <div class="card-top"><h3>${p.name}</h3><b>${p.budget}</b></div>
      <div class="cat">${p.category}</div>
      <p>${p.desc}</p>
      <button class="view" data-id="${p.id}">View Project</button>
    </div>
  </article>`).join("");
}

document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active");
  currentFilter=btn.dataset.filter;
  render();
}));

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-id]");
  if(!b) return;
  const p=PROJECTS.find(x=>x.id===b.dataset.id);
  $("mimg").src=p.image;
  $("mimg").alt=p.name;
  $("mcat").textContent=p.category;
  $("mname").textContent=p.name;
  $("mbudget").textContent=p.budget;
  $("mdesc").textContent=p.desc;
  $("modal").classList.add("open");
  $("overlay").classList.add("show");
});

function closeModal(){
  $("modal").classList.remove("open");
  $("overlay").classList.remove("show");
}

$("closeModal").onclick=closeModal;
$("overlay").onclick=closeModal;
$("mquote").onclick=closeModal;

$("quoteForm").onsubmit=e=>{
  e.preventDefault();
  alert("Demo project request submitted. Connect your official secure inquiry workflow before commercial use.");
};

$("contactForm").onsubmit=e=>{
  e.preventDefault();
  alert("Demo inquiry submitted. Connect your official contact workflow before commercial use.");
};

render();