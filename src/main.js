let jobs = [
  {
    id: 1,
    companyName: 'Mobile First Corp',
    position: 'React Native Developer',
    location: 'Remote',
    type: 'Full-time',
    salary: '$130,000 - $175,000',
    description: 'Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.',
    status: 'pending',
  },
  {
    id: 2,
    companyName: 'WebFlow Agency',
    position: 'Web Designer & Developer',
    location: 'Los Angeles, CA',
    type: 'Part-time',
    salary: '$80,000 - $120,000',
    description: 'Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.',
    status: 'pending',
  },
  {
    id: 3,
    companyName: 'DataViz Solutions',
    position: 'Data Visualization Specialist',
    location: 'Boston, MA',
    type: 'Full-time',
    salary: '$125,000 - $165,000',
    description: 'Transform complex data into compelling visualizations. Required skills: D3.js, React, and strong analytical thinking.',
    status: 'pending',
  },
  {
    id: 4,
    companyName: 'CloudFirst Inc',
    position: 'Backend Developer',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$140,000 - $190,000',
    description: 'Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure.',
    status: 'pending',
  },
  {
    id: 5,
    companyName: 'Innovation Labs',
    position: 'UI/UX Engineer',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$110,000 - $150,000',
    description: 'Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.',
    status: 'pending',
  },
  {
    id: 6,
    companyName: 'MegaCorp Solutions',
    position: 'JavaScript Developer',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$130,000 - $170,000',
    description: 'Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.',
    status: 'pending',
  },
  {
    id: 7,
    companyName: 'StartupXYZ',
    position: 'Full Stack Engineer',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120,000 - $160,000',
    description: 'Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.',
    status: 'pending',
  },
  {
    id: 8,
    companyName: 'TechCorp Industries',
    position: 'Senior Frontend Developer',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$130,000 - $175,000',
    description: 'We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.',
    status: 'pending',
  },
];

let activeTab = 'all';

// DOM Elements
const totalCountEl       = document.getElementById('total-count');
const interviewCountEl   = document.getElementById('interview-count');
const rejectedCountEl    = document.getElementById('rejected-count');
const jobsContainerEl    = document.getElementById('jobs-container');
const jobsCountLabelEl   = document.getElementById('jobs-count-label');
const tabButtons         = document.querySelectorAll('.tab-btn');

// Icons
const trash = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`;

// Core Functions
function updateStats() {
  const total = jobs.length;
  const interview = jobs.filter(j => j.status === 'interview').length;
  const rejected = jobs.filter(j => j.status === 'rejected').length;
  
  totalCountEl.textContent = total;
  interviewCountEl.textContent = interview;
  rejectedCountEl.textContent = rejected;
}

function getFilteredJobs() {
  if (activeTab === 'all') return jobs;
  return jobs.filter(j => j.status === activeTab);
}

function renderJobs() {
  const filteredJobs = getFilteredJobs();
  
  jobsCountLabelEl.textContent = `${filteredJobs.length} ${filteredJobs.length === 1 ? 'job' : 'jobs'}`;
  jobsContainerEl.innerHTML = '';

  if (filteredJobs.length === 0) {
    renderEmptyState();
    return;
  }

  filteredJobs.forEach(job => {
    const card = document.createElement('div');
    card.className = "bg-white rounded-xl p-6 border border-slate-200 shadow-sm relative";

    let statusBadge = '';
    if (job.status === 'interview') {
      statusBadge = `<span class="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-emerald-100 text-emerald-700 uppercase tracking-wide">Interview</span>`;
    } else if (job.status === 'rejected') {
      statusBadge = `<span class="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-red-100 text-red-700 uppercase tracking-wide">Rejected</span>`;
    } else {
      statusBadge = `<span class="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-blue-50 text-blue-800 uppercase tracking-wide">Not Applied</span>`;
    }

    card.innerHTML = `
      <div class="flex justify-between items-start mb-1">
        <div>
          <h3 class="text-lg font-bold text-[#0F172A]">${job.companyName}</h3>
          <p class="text-slate-500 text-base mb-4">${job.position}</p>
        </div>
        <button class="delete-btn p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors border border-slate-100" title="Delete Job" data-id="${job.id}">
          ${trash}
        </button>
      </div>
      <div class="text-slate-500 text-sm mb-6">
        ${job.location} • ${job.type} • ${job.salary}
      </div>
      <div class="mb-4">
        ${statusBadge}
      </div>
      <p class="text-slate-700 text-sm leading-relaxed mb-6">
        ${job.description}
      </p>
      <div class="flex gap-3">
        <button class="interview-btn px-6 py-2 rounded-md text-sm font-bold transition-colors border border-emerald-500 text-emerald-500 hover:bg-emerald-50 uppercase tracking-wide" data-id="${job.id}">
          Interview
        </button>
        <button class="reject-btn px-6 py-2 rounded-md text-sm font-bold transition-colors border border-red-500 text-red-500 hover:bg-red-50 uppercase tracking-wide" data-id="${job.id}">
          Rejected
        </button>
      </div>
    `;

    jobsContainerEl.appendChild(card);
  });

  attachCardListeners();
}

function renderEmptyState() {
  let title = 'No Jobs Found';
  let subtitle = "It looks like you've cleared all your job cards.";

  if (activeTab === 'interview') {
    title = 'No Interviews Yet';
    subtitle = 'Keep applying! Your interview schedule will appear here once you move applications to this stage.';
  } else if (activeTab === 'rejected') {
    title = 'No Rejections';
    subtitle = "Great job! You haven't marked any applications as rejected yet.";
  }

  jobsContainerEl.innerHTML = `
    <div class="col-span-full flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-dashed border-slate-200 text-center">
      <div class="mb-6">
        <img src="./jobs.png" alt="No Jobs Found" class="w-20 h-20" />
      </div>
      <h3 class="text-lg font-semibold text-slate-900 mb-1">${title}</h3>
      <p class="text-slate-500 max-w-sm">${subtitle}</p>
    </div>
  `;
}

function attachCardListeners() {
  document.querySelectorAll('.interview-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      handleInterview(id);
    });
  });

  document.querySelectorAll('.reject-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      handleReject(id);
    });
  });

  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      handleDelete(id);
    });
  });
}

function handleInterview(id) {
  jobs = jobs.map(job => job.id === id ? { ...job, status: 'interview' } : job);
  updateApp();
}

function handleReject(id) {
  jobs = jobs.map(job => job.id === id ? { ...job, status: 'rejected' } : job);
  updateApp();
}

function handleDelete(id) {
  jobs = jobs.filter(job => job.id !== id);
  updateApp();
}

function updateApp() {
  updateStats();
  renderJobs();
}

// Tab Switching
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => {
      b.className = 'tab-btn px-6 py-2 rounded-lg text-sm font-medium transition-all border bg-white border-slate-200 text-slate-600 hover:bg-slate-50';
    });

    const tab = btn.dataset.tab;
    activeTab = tab;

    btn.className = 'tab-btn px-6 py-2 rounded-lg text-sm font-medium transition-all border bg-blue-500 border-blue-500 text-white shadow-sm';
    
    renderJobs();
  });
});

// Initialize
updateApp();