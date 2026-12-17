const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const seedLabs=[{id:1,name:'Computer Lab 01',code:'LAB-01',location:'Block A · Room 101',pcs:40},{id:2,name:'Programming Lab',code:'LAB-02',location:'Block A · Room 102',pcs:35},{id:3,name:'AI & ML Lab',code:'LAB-03',location:'Block B · Room 201',pcs:30},{id:4,name:'Networking Lab',code:'LAB-04',location:'Block B · Room 202',pcs:28}];
const seedBookings=[{id:101,lab:1,day:'Monday',date:'2026-11-23',start:'10:00',end:'12:00',branch:'CSE',year:'3rd Year',sem:'5th Semester',subject:'Database Management Systems',teacher:'Prof. Sharma',status:'BOOKED'},{id:102,lab:2,day:'Monday',date:'2026-11-23',start:'12:00',end:'14:00',branch:'CSE',year:'2nd Year',sem:'3rd Semester',subject:'Data Structures',teacher:'Prof. Verma',status:'BOOKED'},{id:103,lab:3,day:'Tuesday',date:'2026-11-24',start:'10:00',end:'12:00',branch:'IT',year:'3rd Year',sem:'5th Semester',subject:'Web Technology',teacher:'Prof. Khan',status:'BOOKED'},{id:104,lab:4,day:'Wednesday',date:'2026-11-25',start:'14:00',end:'16:00',branch:'CSE',year:'4th Year',sem:'7th Semester',subject:'Machine Learning',teacher:'Prof. Patel',status:'BOOKED'}];
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));let labs=get('slm_labs',seedLabs),bookings=get('slm_bookings',seedBookings);
const seedComputers=[
{id:1,code:'PC-01',lab:1,processor:'Intel Core i5',ram:'8 GB',storage:'512 GB SSD',os:'Windows 11',status:'IN_USE',note:'Currently allocated to practical'},
{id:2,code:'PC-02',lab:1,processor:'Intel Core i5',ram:'8 GB',storage:'512 GB SSD',os:'Windows 11',status:'WORKING',note:''},
{id:3,code:'PC-03',lab:1,processor:'Intel Core i3',ram:'8 GB',storage:'256 GB SSD',os:'Windows 10',status:'UNDER_MAINTENANCE',note:'Keyboard replacement'},
{id:4,code:'PC-04',lab:1,processor:'Intel Core i5',ram:'16 GB',storage:'512 GB SSD',os:'Windows 11',status:'NOT_WORKING',note:'Boot issue'},
{id:5,code:'PC-05',lab:2,processor:'Intel Core i5',ram:'8 GB',storage:'512 GB SSD',os:'Ubuntu 24.04',status:'WORKING',note:''},
{id:6,code:'PC-06',lab:2,processor:'Intel Core i7',ram:'16 GB',storage:'1 TB SSD',os:'Ubuntu 24.04',status:'IN_USE',note:'Currently allocated to practical'},
{id:7,code:'PC-07',lab:3,processor:'Intel Core i7',ram:'16 GB',storage:'1 TB SSD',os:'Windows 11',status:'WORKING',note:''},
{id:8,code:'PC-08',lab:4,processor:'Intel Core i5',ram:'8 GB',storage:'512 GB SSD',os:'Windows 10',status:'WORKING',note:''}
];
const seedComplaints=[
{id:501,student:'Aarav Sharma',studentId:'STU-1021',lab:1,computer:3,title:'Keyboard keys not responding',description:'Some keys on the keyboard are not working during practical.',created:'2026-11-22',status:'IN_PROGRESS',assignedTo:'Rahul Verma',repairNote:'Keyboard replacement in progress'},
{id:502,student:'Priya Patel',studentId:'STU-1044',lab:1,computer:4,title:'Computer not starting',description:'CPU powers on but operating system does not load.',created:'2026-11-23',status:'PENDING',assignedTo:'',repairNote:''},
{id:503,student:'Rohit Jain',studentId:'STU-1088',lab:2,computer:5,title:'Internet connection issue',description:'Unable to access internet on this workstation.',created:'2026-11-21',status:'RESOLVED',assignedTo:'Rahul Verma',repairNote:'LAN cable reconnected and tested'},
{id:504,student:'Demo Student',studentId:'STU-DEMO',lab:2,computer:6,title:'Mouse is not responding',description:'Mouse pointer is not moving during the practical session.',created:'2026-11-23',status:'PENDING',assignedTo:'',repairNote:''}
];
let computers=get('slm_computers',seedComputers),complaints=get('slm_complaints',seedComplaints);
computers=computers.map(pc=>({graphics:'Integrated graphics',ramType:'DDR4',monitor:'22-inch LED',keyboard:'Working',mouse:'Working',...pc}));

const seedTechnicianRecords = [
    {
        id: 1,
        name: 'Rahul Verma',
        email: 'rahul.verma@smartlab.demo',
        phone: '9000000001',
        labs: [1],
        status: 'ACTIVE'
    },
    {
        id: 2,
        name: 'Neha Singh',
        email: 'neha.singh@smartlab.demo',
        phone: '9000000002',
        labs: [2],
        status: 'ACTIVE'
    },
    {
        id: 3,
        name: 'Amit Khan',
        email: 'amit.khan@smartlab.demo',
        phone: '9000000003',
        labs: [1, 2],
        status: 'ACTIVE'
    }
];

let technicianRecords = get(
    'slm_technician_records',
    seedTechnicianRecords
);

let technicians = technicianRecords.map(t => t.name);



document.addEventListener('submit', function(e) {
    if (e.target.id !== 'addTechnicianForm') return;

    e.preventDefault();

    const name = $('#techName').value.trim();
    const email = $('#techEmail').value.trim();
    const phone = $('#techPhone').value.trim();
    const password = $('#techPassword').value;

    const selectedLabs = [
        ...e.target.querySelectorAll(
            'input[name="technicianLabs"]:checked'
        )
    ].map(input => Number(input.value));

    if (password.length < 8) {
        alert('Password must contain at least 8 characters.');
        return;
    }

    if (selectedLabs.length === 0) {
        alert('Please assign at least one laboratory.');
        return;
    }

    if (technicianRecords.some(
        t => t.email.toLowerCase() === email.toLowerCase()
    )) {
        alert('This email already exists!');
        return;
    }

    const newTechnician = {
        id: Date.now(),
        name,
        email,
        phone,
        labs: selectedLabs,
        status: 'ACTIVE'
    };

    technicianRecords.push(newTechnician);

    save('slm_technician_records', technicianRecords);

    technicians = technicianRecords.map(t => t.name);

    e.target.reset();

    alert(
        'Technician profile added successfully! Login account will be activated after backend integration.'
    );

    renderPage();
});


document.addEventListener('click', function(e) {
    const button = e.target.closest('[data-tech-action]');
    if (!button) return;

    const id = Number(button.dataset.techId);
    const action = button.dataset.techAction;

    const tech = technicianRecords.find(t => Number(t.id) === id);
    if (!tech) return;

    if (action === 'view') {
        const assignedLabs = tech.labs.map(id =>
            labs.find(l => Number(l.id) === Number(id))?.name || 'Unknown'
        ).join(', ');

       if (action === 'view') {
    openTechnicianDetails(id);
}
    }

    if (action === 'edit') {
        const name = prompt('Technician Name:', tech.name);
        if (name === null) return;

        const email = prompt('Email Address:', tech.email);
        if (email === null) return;

        const phone = prompt('Phone Number:', tech.phone);
        if (phone === null) return;

        const labsInput = prompt(
            'Enter assigned Lab IDs separated by commas:',
            tech.labs.join(',')
        );

        if (labsInput === null) return;

        const selectedLabs = labsInput.split(',')
            .map(x => Number(x.trim()));

        if (!name.trim() || !email.trim() || !phone.trim() ||
            selectedLabs.length === 0 ||
            selectedLabs.some(id => !labs.some(l => Number(l.id) === id))) {
            alert('Please enter valid details and Lab IDs.');
            return;
        }

        const duplicate = technicianRecords.some(t =>
            t.id !== tech.id &&
            t.email.toLowerCase() === email.trim().toLowerCase()
        );

        if (duplicate) {
            alert('This email already exists!');
            return;
        }

        tech.name = name.trim();
        tech.email = email.trim();
        tech.phone = phone.trim();
        tech.labs = selectedLabs;

        save('slm_technician_records', technicianRecords);
        technicians = technicianRecords.map(t => t.name);

        alert('Technician details updated!');
        renderPage();
    }

    if (action === 'toggle') {
        tech.status = tech.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';

        save('slm_technician_records', technicianRecords);

        alert(`Technician is now ${tech.status}.`);
        renderPage();
    }
});


function openTechnicianDetails(id) {
    const tech = technicianRecords.find(
        t => Number(t.id) === Number(id)
    );

    if (!tech) return;

    const c = $('#content');
    const workHistory = complaints.filter(c =>
    c.assignedTo === tech.name &&
    c.status === 'RESOLVED'
    );
    const assignedLabs = tech.labs.map(labId =>
        labs.find(l => Number(l.id) === Number(labId))?.name || 'Unknown'
    );

    const initials = tech.name
        .split(' ')
        .map(word => word[0])
        .join('')
        .substring(0, 2)
        .toUpperCase();

    c.innerHTML = `
        <div class="panel">
            <button class="btn secondary" type="button"
                onclick="renderPage()">
                ← Back to Technicians
            </button>

            <div style="display:flex;align-items:center;gap:18px;margin:25px 0;">
                <div style="width:65px;height:65px;border-radius:50%;
                    background:var(--primary,#334155);color:white;
                    display:flex;align-items:center;justify-content:center;
                    font-size:23px;font-weight:bold;">
                    ${initials}
                </div>

                <div>
                    <h2>${tech.name}</h2>
                    <span class="badge ${tech.status === 'ACTIVE' ? 'free' : 'neutral'}">
                        ${tech.status}
                    </span>
                    <p class="muted small">Technician ID: ${tech.id}</p>
                </div>
            </div>

            <hr>

            <h3>Personal Information</h3>

            <div class="form-grid">
                <div class="field">
                    <span class="muted small">Full Name</span>
                    <strong>${tech.name}</strong>
                </div>

                <div class="field">
                    <span class="muted small">Email Address</span>
                    <strong>${tech.email}</strong>
                </div>

                <div class="field">
                    <span class="muted small">Phone Number</span>
                    <strong>${tech.phone}</strong>
                </div>

                <div class="field">
                    <span class="muted small">Assigned Laboratories</span>
                    <strong>${assignedLabs.join(', ') || 'Not Assigned'}</strong>
                </div>
            </div>

            <div class="form-actions">
                <button class="btn" type="button"
                    onclick="editTechnician(${tech.id})">
                    Edit Details
                </button>
            </div>
        </div>

        <hr style="margin:25px 0;">

<h3>Work History</h3>
<p class="muted small">
    Successfully resolved complaints handled by this technician.
</p>

<div class="panel">
    <div class="panel-head">
        <strong>Total Resolved Complaints</strong>
        <span class="badge free">${workHistory.length}</span>
    </div>

    <div class="table-wrap">
        <table>
            <thead>
                <tr>
                    <th>Complaint ID</th>
                    <th>Student</th>
                    <th>Laboratory</th>
                    <th>Computer</th>
                    <th>Problem</th>
                    <th>Repair Note</th>
                    <th>Date</th>
                </tr>
            </thead>
            <tbody>
                ${workHistory.length ? workHistory.map(w => `
                    <tr>
                        <td>#${w.id}</td>
                        <td>${w.student}</td>
                        <td>${labs.find(l => Number(l.id) === Number(w.lab))?.name || 'Unknown'}</td>
                        <td>${computers.find(pc => Number(pc.id) === Number(w.computer))?.code || 'Unknown'}</td>
                        <td>${w.title}</td>
                        <td>${w.repairNote || 'No repair note'}</td>
                        <td>${w.created}</td>
                    </tr>
                `).join('') : `
                    <tr>
                        <td colspan="7" style="text-align:center;padding:20px;">
                            No resolved complaints found.
                        </td>
                    </tr>
                `}
            </tbody>
        </table>
    </div>
</div>
    `
        
    ;
}



function editTechnician(id) {
    const tech = technicianRecords.find(
        t => Number(t.id) === Number(id)
    );
    if (!tech) return;

    const c = $('#content');

    const labOptions = labs.map(l => `
        <option value="${l.id}"
            ${tech.labs.includes(Number(l.id)) ? 'selected' : ''}>
            ${l.name}
        </option>
    `).join('');

    c.innerHTML = `
        <div class="panel" style="padding:28px;">

            <button class="btn secondary" type="button"
                onclick="openTechnicianDetails(${tech.id})">
                ← Back to Details
            </button>

            <div style="margin:25px 0;">
                <h2 style="margin-bottom:6px;">Edit Technician</h2>
                <p class="muted small">
                    Update personal information and laboratory assignments.
                </p>
            </div>

            <form id="editTechnicianForm">

                <h3>Personal Information</h3>

                <div style="
                    display:grid;
                    grid-template-columns:repeat(2,minmax(0,1fr));
                    gap:22px;
                    margin-top:18px;
                ">

                    <label class="field">
                        Full Name
                        <input type="text" id="editTechName"
                            required value="${tech.name}"
                            style="width:100%;height:48px;box-sizing:border-box;">
                    </label>

                    <label class="field">
                        Email Address
                        <input type="email" id="editTechEmail"
                            required value="${tech.email}"
                            style="width:100%;height:48px;box-sizing:border-box;">
                    </label>

                    <label class="field">
                        Phone Number
                        <input type="tel" id="editTechPhone"
                            required value="${tech.phone}"
                            style="width:100%;height:48px;box-sizing:border-box;">
                    </label>

                </div>

                <hr style="margin:28px 0;">

                <h3>Laboratory Assignment</h3>
                <p class="muted small">
                    Select the laboratories this technician is responsible for.
                </p>

                <select id="editTechLabs" multiple required
                    style="
                        width:100%;
                        max-width:600px;
                        min-height:140px;
                        margin-top:12px;
                        padding:12px;
                        border-radius:10px;
                        box-sizing:border-box;
                    ">
                    ${labOptions}
                </select>

                <p class="muted small">
                    Hold Ctrl to select or deselect multiple laboratories.
                </p>

                <div style="
                    display:flex;
                    justify-content:flex-end;
                    gap:12px;
                    margin-top:30px;
                ">
                    <button type="button" class="btn secondary"
                        onclick="openTechnicianDetails(${tech.id})">
                        Cancel
                    </button>

                    <button type="submit" class="btn">
                        Save Changes
                    </button>
                </div>

            </form>
        </div>
    `;

    $('#editTechnicianForm').onsubmit = function(e) {
        e.preventDefault();

        const name = $('#editTechName').value.trim();
        const email = $('#editTechEmail').value.trim();
        const phone = $('#editTechPhone').value.trim();

        const selectedLabs = [
            ...$('#editTechLabs').selectedOptions
        ].map(option => Number(option.value));

        if (!name || !email || !phone || selectedLabs.length === 0) {
            alert('Please complete all fields and assign a laboratory.');
            return;
        }

        const duplicate = technicianRecords.some(t =>
            Number(t.id) !== Number(tech.id) &&
            t.email.toLowerCase() === email.toLowerCase()
        );

        if (duplicate) {
            alert('This email already exists!');
            return;
        }

        tech.name = name;
        tech.email = email;
        tech.phone = phone;
        tech.labs = selectedLabs;

        save('slm_technician_records', technicianRecords);
        technicians = technicianRecords.map(t => t.name);

        alert('Technician updated successfully!');
        openTechnicianDetails(tech.id);
    };
}




const seedEquipment=[
{id:1,lab:1,name:'Keyboard',category:'Peripheral',quantity:40,working:38,damaged:2},
{id:2,lab:1,name:'Mouse',category:'Peripheral',quantity:40,working:39,damaged:1},
{id:3,lab:1,name:'22-inch Monitor',category:'Display',quantity:40,working:40,damaged:0},
{id:4,lab:1,name:'UPS',category:'Power',quantity:4,working:4,damaged:0},
{id:5,lab:2,name:'Keyboard',category:'Peripheral',quantity:35,working:35,damaged:0},
{id:6,lab:2,name:'Mouse',category:'Peripheral',quantity:35,working:34,damaged:1}
];
let equipment=get('slm_equipment',seedEquipment);
const seedNotifications=[
{id:1,title:'New complaint received',body:'A student reported a keyboard issue in Lab 01 · PC-03.',audience:['admin','technician'],category:'Complaint',created:'2026-11-23 09:15',read:[]},
{id:2,title:'Computer needs attention',body:'PC-04 in Lab 01 is marked Not Working.',audience:['admin','technician'],category:'Computer',created:'2026-11-23 10:00',read:[]},
{id:3,title:'Weekly timetable update',body:'Review the latest lab schedule.',audience:['admin','student','technician'],category:'Timetable',created:'2026-11-23 10:30',read:[]},
{id:4,title:'Complaint status update',body:'Your reported issue is being checked by a technician.',audience:['student'],category:'Complaint',created:'2026-11-23 11:00',read:[]}
];
let notifications=get('slm_notifications',seedNotifications);
function notify(title,body,audience=['admin'],category='General'){
 notifications.unshift({id:Date.now()+Math.floor(Math.random()*999),title,body,audience,category,created:new Date().toLocaleString(),read:[]});
 save('slm_notifications',notifications);
}
function unreadCount(r=role()){return notifications.filter(n=>n.audience.includes(r)&&!n.read.includes(r)).length}

const statusLabel=s=>({'WORKING':'Working','IN_USE':'In Use','UNDER_MAINTENANCE':'Under Maintenance','NOT_WORKING':'Not Working','PENDING':'Pending','IN_PROGRESS':'In Progress','RESOLVED':'Resolved'}[s]||s);
const badgeClass=s=>({'WORKING':'free','IN_USE':'booked','UNDER_MAINTENANCE':'upcoming','NOT_WORKING':'busy','PENDING':'pending','IN_PROGRESS':'booked','RESOLVED':'completed'}[s]||'neutral');
const labName=id=>labs.find(l=>l.id===+id)?.name||'Unknown lab';
const computerName=id=>computers.find(x=>x.id===+id)?.code||'Unknown PC';

function themeInit(){let t=localStorage.getItem('slm_theme')||'light';document.documentElement.dataset.theme=t;let b=$('#themeToggle');if(b)b.textContent=t==='dark'?'☀':'☾'}
function toggleTheme(){let t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;localStorage.setItem('slm_theme',t);let b=$('#themeToggle');if(b)b.textContent=t==='dark'?'☀':'☾'}
const role=()=>sessionStorage.getItem('slm_role');function login(r){sessionStorage.setItem('slm_role',r);location.href=`${r}/dashboard.html`};function logout(){sessionStorage.clear();location.href='../index.html'}
function guard(){let r=role(),p=location.pathname.split('/').filter(Boolean)[0];if(p&&['admin','student','technician'].includes(p)&&r!==p){location.href='../index.html';return}let n=$('#userRole');if(n)n.textContent=(r||'User').toUpperCase()}
const navs={admin:[['Overview','dashboard.html','▦'],['Manage Labs','labs.html','⌂'],['Weekly Timetable','timetable.html','▤'],['Lab Bookings','bookings.html','▣'],['Students','students.html','♙'],['Technicians','technicians.html','⚙'],['Complaints','complaints.html','◉'],['Reports','reports.html','▥'],['Notifications','notifications.html','♢']],student:[['Overview','dashboard.html','▦'],['Lab Availability','labs.html','⌂'],['Weekly Timetable','timetable.html','▤'],['Computers','computers.html','▤'],['My Complaints','complaints.html','◉'],['Notifications','notifications.html','♢'],['My Profile','profile.html','♙']],technician:[['Overview','dashboard.html','▦'],['My Lab','lab.html','⌂'],['Computers','computers.html','▤'],['Assigned Complaints','complaints.html','◉'],['Maintenance','maintenance.html','⚙'],['Equipment Inventory','inventory.html','▣'],['Notifications','notifications.html','♢']]};
const titles={'dashboard.html':'Dashboard','labs.html':'Manage Labs','timetable.html':'Weekly Timetable','bookings.html':'Lab Bookings','computers.html':'Computers','students.html':'Students','technicians.html':'Technicians','complaints.html':'Complaints','reports.html':'Reports','lab.html':'My Assigned Lab','maintenance.html':'Maintenance Records','inventory.html':'Equipment Inventory','notifications.html':'Notifications','profile.html':'My Profile'};
function shell(){let r=role(),file=location.pathname.split('/').pop(),title=titles[file]||'Dashboard';let nav=(navs[r]||[]).map(([n,u,i])=>`<a href="${u}" class="${file===u?'active':''}"><span class="ico">${i}</span>${n}</a>`).join('');document.body.innerHTML=`<div class="app"><aside class="sidebar" id="sidebar"><div class="brand"><div class="brandmark">⌘</div><div>SmartLab <small>MANAGEMENT SYSTEM</small></div></div><div class="nav-label">WORKSPACE</div><nav class="nav">${nav}</nav><div class="side-bottom"><div class="profile-mini"><div class="avatar">${r==='admin'?'AD':r==='student'?'ST':'TC'}</div><div><strong>${r==='admin'?'Administrator':r==='student'?'Student User':'Lab Technician'}</strong><small>${r.toUpperCase()} PORTAL</small></div></div><a href="#" onclick="logout();return false" class="nav"><span class="ico">↪</span>Sign out</a></div></aside><main class="main"><header class="topbar"><div><div class="crumb">${r.toUpperCase()} PORTAL / WORKSPACE</div><div style="display:flex;align-items:center;gap:10px"><button class="icon-btn mobile-menu" onclick="$('#sidebar').classList.toggle('open')">☰</button><h1>${title}</h1></div></div><div class="top-actions"><a class="icon-btn notification-link" href="notifications.html" title="Notifications">♢<span class="notification-count">${unreadCount(r)||""}</span></a><button class="icon-btn" id="themeToggle" title="Switch theme" onclick="toggleTheme()">☾</button><div class="user-pill"><div class="avatar">${r==='admin'?'AD':r==='student'?'ST':'TC'}</div><span id="userRole">${r.toUpperCase()}</span></div></div></header><div id="content"></div></main></div>`;themeInit();guard();renderPage()}
function stat(label,value,note,ico){return `<div class="stat"><div class="stat-head">${label}<span class="stat-icon">${ico}</span></div><div class="stat-value">${value}</div><div class="stat-note">${note}</div></div>`}
function welcome(title,desc){return `<section class="welcome"><div><h2>${title}</h2><p>${desc}</p></div><div class="welcome-art">⌘</div></section>`}
function labStatus(lab,date='2026-11-23',time='11:00'){let b=bookings.find(x=>x.lab===lab.id&&x.date===date&&x.start<=time&&x.end>time&&x.status!=='CANCELLED');return b?{s:'BUSY',b}:{s:'FREE',b:null}}


let labLayouts = JSON.parse(localStorage.getItem('slm_lab_layouts') || '{}');



function openLabStructure(labId) {
    const lab = labs.find(l => Number(l.id) === Number(labId));
    if (!lab) return;

    const saved = labLayouts[labId] || {};
    let rowCounts = saved.rowCounts || Array(4).fill(5);
    const content = document.querySelector('#content');

    function rowInputs() {
        return rowCounts.map((count, i) => `
            <div class="field">
                <label>Row ${i + 1} - Number of PCs</label>
                <input class="row-pc-count" type="number"
                    min="0" max="50" value="${count}" required>
            </div>
        `).join('');
    }

    function structureGrid() {
        const labComputers = computers.filter(
            pc => Number(pc.lab) === Number(labId)
        );

        const placedIds = new Set();
        let occupied = 0;

        const rowsHTML = rowCounts.map((count, i) => {
            const seatsHTML = Array.from(
                { length: count },
                (_, seatIndex) => {
                    const seat = seatIndex + 1;

                    const pc = labComputers.find(p =>
                        Number(p.rowNumber) === i + 1 &&
                        Number(p.seatNumber) === seat &&
                        !placedIds.has(Number(p.id))
                    );

                    if (!pc) {
                        return `
                            <div class="panel"
                                style="text-align:center;padding:12px">
                                <div style="font-size:24px">＋</div>
                                <strong>Empty Seat</strong>
                                <div class="muted small">
                                    Row ${i + 1} · Seat ${seat}
                                </div>
                            </div>
                        `;
                    }

                    placedIds.add(Number(pc.id));
                    occupied++;

                    return `
                        <div class="panel"
                            style="text-align:center;padding:12px">
                            <div style="font-size:24px">🖥️</div>
                            <strong>${pc.code}</strong>
                            <div class="muted small">
                                Row ${i + 1} · Seat ${seat}
                            </div>
                            <div class="muted small">
                                ${pc.processor || 'Processor not specified'}
                            </div>
                            <div class="muted small">
                                ${pc.ram || 'RAM not specified'} ·
                                ${pc.storage || 'Storage not specified'}
                            </div>
                            <div class="badge ${badgeClass(pc.status)}"
                                style="margin-top:8px">
                                ${statusLabel(pc.status)}
                            </div>
                            <button class="btn btn-secondary smallbtn"
                                style="margin-top:10px"
                                onclick="showComputerRecord(${pc.id})">
                                View Details
                            </button>
                        </div>
                    `;
                }
            ).join('');

            return `
                <div style="margin:18px 0">
                    <h4 style="margin-bottom:10px">
                        Row ${i + 1}
                        <span class="muted small">
                            (${count} seats)
                        </span>
                    </h4>
                    <div style="
                        display:grid;
                        grid-template-columns:repeat(auto-fit,minmax(130px,1fr));
                        gap:10px">
                        ${seatsHTML}
                    </div>
                </div>
            `;
        }).join('');

        const unassigned = labComputers.filter(
            pc => !placedIds.has(Number(pc.id))
        );

        const capacity = rowCounts.reduce((a, b) => a + Number(b), 0);

        return `
            <div class="grid stats">
                ${stat('Total Capacity', capacity, 'Maximum seats', '▣')}
                ${stat('Occupied Seats', occupied, 'Assigned computers', '✓')}
                ${stat('Available Seats', capacity - occupied, 'Empty positions', '＋')}
                ${stat('Unassigned PCs', unassigned.length, 'Need seat assignment', '⚠')}
            </div>

            ${rowsHTML}

            <div class="panel" style="margin-top:20px">
                <div class="panel-head">
                    <h3>Unassigned Computers</h3>
                    <span class="badge neutral">
                        ${unassigned.length} PCs
                    </span>
                </div>

                ${
                    unassigned.length
                    ? unassigned.map(pc => `
                        <div style="
                            display:flex;
                            align-items:center;
                            justify-content:space-between;
                            gap:12px;
                            padding:10px;
                            border-bottom:1px solid var(--border,#ddd)">
                            <div>
                                🖥️ <strong>${pc.code}</strong>
                                <div class="muted small">
                                    ${statusLabel(pc.status)}
                                </div>
                            </div>
                            <div>
                                <button class="btn smallbtn"
                                    onclick="moveComputer(${pc.id})">
                                    Assign to Seat
                                </button>
                                <button class="btn btn-secondary smallbtn"
                                    onclick="showComputerRecord(${pc.id})">
                                    View Details
                                </button>
                            </div>
                        </div>
                    `).join('')
                    : '<p class="muted">No unassigned computers.</p>'
                }
            </div>
        `;
    }

    function renderLayout() {
        content.innerHTML = `
            <div class="page-header">
                <h2>${lab.name} - Lab Structure</h2>
                <p>${lab.code} · ${lab.location}</p>
            </div>

            <div class="panel">
                <div class="panel-head">
                    <h3>Configure Lab Rows</h3>
                    <span class="badge neutral">Admin control</span>
                </div>

                <div class="field">
                    <label>Total Rows</label>
                    <input type="number" id="totalRows"
                        min="1" max="20" value="${rowCounts.length}">
                </div>

                <div style="margin-top:12px">
                    <button type="button" class="btn" id="generateRows">
                        Update Row Fields
                    </button>
                </div>

                <form id="layoutForm" style="margin-top:20px">
                    <div class="form-grid" id="rowInputs">
                        ${rowInputs()}
                    </div>
                    <div class="form-actions" style="margin-top:18px">
                        <button class="btn" type="submit">Save Layout</button>
                        <button class="btn btn-secondary" type="button"
                            id="backToLabs">Back to Labs</button>
                    </div>
                </form>
            </div>

            <div class="panel">
                <div class="panel-head">
                    <div>
                        <h3>Manage Computers</h3>
                        <p class="muted small">
                            Add and manage computers in ${lab.name}
                        </p>
                    </div>
                    <button class="btn" type="button"
                        onclick="openAddComputerForm(${labId})">
                        + Add Computer
                    </button>
                </div>

                <h3>Computer Seating Arrangement</h3>
                ${structureGrid()}
            </div>
        `;

        document.querySelector('#generateRows').onclick = () => {
            const total = Number(
                document.querySelector('#totalRows').value
            );

            if (!Number.isInteger(total) || total < 1 || total > 20) {
                alert('Enter rows between 1 and 20.');
                return;
            }

            const oldCounts = [
                ...document.querySelectorAll('.row-pc-count')
            ].map(input => Number(input.value));

            rowCounts = Array.from(
                { length: total },
                (_, i) => oldCounts[i] ?? 5
            );

            renderLayout();
        };

        document.querySelector('#layoutForm').onsubmit = e => {
            e.preventDefault();

            const counts = [
                ...document.querySelectorAll('.row-pc-count')
            ].map(input => Number(input.value));

            if (counts.some(n =>
                !Number.isInteger(n) || n < 0 || n > 50
            )) {
                alert('Each row must have between 0 and 50 PCs.');
                return;
            }

            rowCounts = counts;

            labLayouts[labId] = {
                rowCounts: [...rowCounts]
            };

            save('slm_lab_layouts', labLayouts);

            alert('Lab structure saved successfully!');
            renderLayout();
        };

        document.querySelector('#backToLabs').onclick = () => {
            renderPage();
        };
    }

    renderLayout();
}



function openAddComputerForm(labId, editingComputerId = null) {
    const lab = labs.find(l => Number(l.id) === Number(labId));
    if (!lab) return;

    const oldModal = document.getElementById('addComputerModal');
    if (oldModal) oldModal.remove();

    const modal = document.createElement('div');
    modal.id = 'addComputerModal';
    modal.className = 'record-overlay';
    const editingPC = editingComputerId
    ? computers.find(pc => Number(pc.id) === Number(editingComputerId))
    : null;

    if (editingComputerId && !editingPC) {
    alert('Computer record not found!');
    return;
}
    modal.innerHTML = `
      <section class="record-modal">
        <div class="panel-head">
          <div>
            <h2>${editingPC ? 'Edit Computer Details' : 'Add New Computer'}</h2>
            <p class="muted small">${lab.name}</p>
          </div>
          <button type="button" class="icon-btn"
            onclick="document.getElementById('addComputerModal').remove()">×</button>
        </div>

        <form id="labComputerForm" class="form-grid">

          <h3 class="full">1. Basic Information</h3>

          <div class="field">
            <label>Computer Code *</label>
            <input name="code" placeholder="PC-01" required>
          </div>
         
            ${!editingPC ? `
            <div class="field">
                <label>Row Number *</label>
                <select name="rowNumber" id="computerRow" required>
                    <option value="">Select Row</option>
                </select>
            </div>

            <div class="field">
                <label>Seat Number *</label>
                <select name="seatNumber" id="computerSeat" required>
                    <option value="">Select Row First</option>
                </select>
            </div>
            ` : ''}


          <h3 class="full">2. Hardware Details</h3>

          <div class="field">
            <label>Processor *</label>
            <input name="processor" placeholder="Intel Core i5" required>
          </div>
          <div class="field">
            <label>RAM *</label>
            <input name="ram" placeholder="16 GB" required>
          </div>
          <div class="field">
            <label>RAM Type</label>
            <input name="ramType" placeholder="DDR4">
          </div>
          <div class="field">
            <label>Storage *</label>
            <input name="storage" placeholder="512 GB SSD" required>
          </div>
          <div class="field">
            <label>Graphics</label>
            <input name="graphics" placeholder="Integrated graphics">
          </div>
          <div class="field">
            <label>Motherboard</label>
            <input name="motherboard" placeholder="Motherboard details">
          </div>
          <div class="field">
            <label>Monitor</label>
            <input name="monitor" placeholder="22-inch LED">
          </div>

          <h3 class="full">3. Accessories</h3>

          <div class="field">
            <label>Keyboard</label>
            <select name="keyboard">
              <option value="WORKING">WORKING</option>
              <option value="NOT_WORKING">NOT WORKING</option>
            </select>
          </div>
          <div class="field">
            <label>Mouse</label>
            <select name="mouse">
              <option value="WORKING">WORKING</option>
              <option value="NOT_WORKING">NOT WORKING</option>
            </select>
          </div>

          <h3 class="full">4. Software Details</h3>

          <div class="field">
            <label>Operating System *</label>
            <input name="os" placeholder="Windows 11" required>
          </div>
          <div class="field">
            <label>Installed Software</label>
            <input name="software" placeholder="Java, MySQL">
          </div>

          <h3 class="full">5. Purchase & Warranty</h3>

          <div class="field">
            <label>Serial Number</label>
            <input name="serial" placeholder="Serial number">
          </div>
          <div class="field">
            <label>Manufacturer / Model</label>
            <input name="model" placeholder="Dell OptiPlex">
          </div>
          <div class="field">
            <label>Purchase Date</label>
            <input name="purchaseDate" type="date">
          </div>
          <div class="field">
            <label>Warranty Expiry</label>
            <input name="warrantyUntil" type="date">
          </div>

          <h3 class="full">6. Other Information</h3>

          <div class="field">
            <label>Current Status</label>
            <select name="status">
              <option value="WORKING">Working</option>
              <option value="NOT_WORKING">Not Working</option>
              <option value="UNDER_MAINTENANCE">Under Repair</option>
            </select>
          </div>
          <div class="field">
            <label>Remarks</label>
            <input name="note" placeholder="Additional information">
          </div>

          <div class="full form-actions">
            <button class="btn" type="submit">
            ${editingPC ? 'Update Computer' : 'Save Computer'}
            </button>
            <button class="btn btn-secondary" type="button"
              onclick="document.getElementById('addComputerModal').remove()">
              Cancel
            </button>
          </div>
        </form>
      </section>
    `;

    document.body.appendChild(modal);

   
    if (editingPC) {
    const form = document.getElementById('labComputerForm');

    const fields = [
        'code', 'processor', 'ram', 'ramType', 'storage',
        'graphics', 'motherboard', 'monitor',
        'keyboard', 'mouse', 'os', 'software',
        'serial', 'model', 'purchaseDate',
        'warrantyUntil', 'status', 'note'
    ];

    fields.forEach(name => {
        if (form.elements[name]) {
            form.elements[name].value = editingPC[name] ?? '';
        }
    });
    }
    const savedLayout = labLayouts[labId] || {};
const rowCounts = savedLayout.rowCounts ||
    Array(savedLayout.rows || 4).fill(savedLayout.cols || 5);

 
if (!editingPC) {
    const rowSelect = document.getElementById('computerRow');
    const seatSelect = document.getElementById('computerSeat');

    rowCounts.forEach((count, index) => {
        const option = document.createElement('option');
        option.value = index + 1;
        option.textContent = `Row ${index + 1} (${count} seats)`;
        rowSelect.appendChild(option);
    });

    rowSelect.addEventListener('change', function() {
        const row = Number(this.value);
        const capacity = rowCounts[row - 1] || 0;

        const occupiedSeats = computers
            .filter(pc =>
                Number(pc.lab) === Number(labId) &&
                Number(pc.rowNumber) === row
            )
            .map(pc => Number(pc.seatNumber));

        seatSelect.innerHTML =
            '<option value="">Select Seat</option>';

        for (let seat = 1; seat <= capacity; seat++) {
            if (!occupiedSeats.includes(seat)) {
                const option = document.createElement('option');
                option.value = seat;
                option.textContent = `Seat ${seat}`;
                seatSelect.appendChild(option);
            }
        }

        if (seatSelect.options.length === 1) {
            seatSelect.innerHTML =
                '<option value="">No seats available in this row</option>';
        }
    });

    
}

if (editingPC) {
    rowSelect.value = editingPC.rowNumber;
    rowSelect.dispatchEvent(new Event('change'));
    seatSelect.value = editingPC.seatNumber;
    }


    
document.getElementById('labComputerForm').onsubmit = function(e) {
    e.preventDefault();

    const d = Object.fromEntries(new FormData(this));

    const labCapacity = rowCounts.reduce(
        (total, count) => total + Number(count), 0
    );

    const currentLabComputers = computers.filter(pc =>
        Number(pc.lab) === Number(labId) &&
        Number(pc.id) !== Number(editingComputerId)
    ).length;

    if (!editingPC && currentLabComputers >= labCapacity) {
        alert(`Lab capacity is full! Maximum ${labCapacity} computers allowed.`);
        return;
    }

    const duplicate = computers.some(pc =>
        Number(pc.lab) === Number(labId) &&
        pc.code.toLowerCase() === d.code.trim().toLowerCase() &&
        Number(pc.id) !== Number(editingComputerId)
    );

    if (duplicate) {
        alert('Computer code already exists in this lab!');
        return;
    }

    const sameSeat = computers.some(pc =>
        Number(pc.lab) === Number(labId) &&
        Number(pc.rowNumber) === Number(d.rowNumber) &&
        Number(pc.seatNumber) === Number(d.seatNumber) &&
        Number(pc.id) !== Number(editingComputerId)
    );

    if (sameSeat) {
        alert('This row and seat are already occupied!');
        return;
    }

    if (d.purchaseDate && d.warrantyUntil &&
        d.warrantyUntil < d.purchaseDate) {
        alert('Warranty expiry cannot be before purchase date!');
        return;
    }

    const computerData = {
        code: d.code.trim(),
        lab: Number(labId),
        rowNumber: editingPC ? editingPC.rowNumber : Number(d.rowNumber),
        seatNumber: editingPC ? editingPC.seatNumber : Number(d.seatNumber),
        processor: d.processor,
        ram: d.ram,
        ramType: d.ramType,
        storage: d.storage,
        graphics: d.graphics,
        motherboard: d.motherboard,
        monitor: d.monitor,
        keyboard: d.keyboard,
        mouse: d.mouse,
        os: d.os,
        software: d.software,
        serial: d.serial,
        model: d.model,
        purchaseDate: d.purchaseDate,
        warrantyUntil: d.warrantyUntil,
        status: d.status,
        note: d.note
    };

    if (editingPC) {
        Object.assign(editingPC, computerData);
        logActivity(`Admin updated computer ${editingPC.code}.`);
    } else {
        computers.push({
            id: Date.now(),
            ...computerData
        });
        logActivity(`Admin added ${d.code} to ${lab.name}.`);
    }

    save('slm_computers', computers);

    modal.remove();
    openLabStructure(labId);

    if (editingPC) {
        showComputerRecord(editingPC.id);
    }
};

}



function editComputer(id) {
    const pc = computers.find(
        x => Number(x.id) === Number(id)
    );

    if (!pc) {
        alert('Computer record not found!');
        return;
    }

    openAddComputerForm(pc.lab, pc.id);
}


function moveComputer(id) {
    const pc = computers.find(
        x => Number(x.id) === Number(id)
    );

    if (!pc) {
        alert('Computer record not found!');
        return;
    }

    const saved = labLayouts[pc.lab] || {};
    const rowCounts = saved.rowCounts ||
        Array(saved.rows || 4).fill(saved.cols || 5);

    const rowInput = prompt(
        `Enter Row Number (1-${rowCounts.length}):`
    );

    if (rowInput === null) return;

    const row = Number(rowInput);

    if (!Number.isInteger(row) || row < 1 ||
        row > rowCounts.length) {
        alert('Invalid row number!');
        return;
    }

    const maxSeats = Number(rowCounts[row - 1]);

    const seatInput = prompt(
        `Enter Seat Number (1-${maxSeats}):`
    );

    if (seatInput === null) return;

    const seat = Number(seatInput);

    if (!Number.isInteger(seat) || seat < 1 ||
        seat > maxSeats) {
        alert('Invalid seat number!');
        return;
    }

    const occupied = computers.some(other =>
        Number(other.lab) === Number(pc.lab) &&
        Number(other.rowNumber) === row &&
        Number(other.seatNumber) === seat &&
        Number(other.id) !== Number(pc.id)
    );

    if (occupied) {
        alert('This seat is already occupied!');
        return;
    }

    pc.rowNumber = row;
    pc.seatNumber = seat;

    save('slm_computers', computers);

    logActivity(
        `Computer ${pc.code} assigned to Row ${row}, Seat ${seat}.`
    );

    alert('Computer seat assigned successfully!');

    openLabStructure(pc.lab);
}


function unassignComputer(id) {
    const pc = computers.find(
        x => Number(x.id) === Number(id)
    );

    if (!pc) {
        alert('Computer record not found!');
        return;
    }

    if (!pc.rowNumber || !pc.seatNumber) {
        alert('This computer is already unassigned!');
        return;
    }

    const confirmed = confirm(
        `Remove ${pc.code} from Row ${pc.rowNumber}, Seat ${pc.seatNumber}?`
    );

    if (!confirmed) return;

    const oldRow = pc.rowNumber;
    const oldSeat = pc.seatNumber;

    pc.rowNumber = null;
    pc.seatNumber = null;

    save('slm_computers', computers);

    logActivity(
        `Computer ${pc.code} unassigned from Row ${oldRow}, Seat ${oldSeat}.`
    );

    alert('Computer moved to Unassigned Computers!');

    openLabStructure(pc.lab);
}


function deleteComputer(id) {
    const pc = computers.find(
        x => Number(x.id) === Number(id)
    );

    if (!pc) {
        alert('Computer record not found!');
        return;
    }

    const activeComplaints = complaints.filter(x =>
        Number(x.computer) === Number(pc.id) &&
        x.status !== 'RESOLVED'
    );

    if (activeComplaints.length > 0) {
        alert(
            'This computer has unresolved complaints. Resolve them before deleting this computer.'
        );
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to delete ${pc.code}?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    computers = computers.filter(
        x => Number(x.id) !== Number(pc.id)
    );

    save('slm_computers', computers);

    logActivity(`Admin deleted computer ${pc.code}.`);

    const modal = document.getElementById('computerRecordModal');
    if (modal) modal.remove();

    alert('Computer deleted successfully!');

    openLabStructure(pc.lab);
}


function labCards(){
    return `<div class="grid lab-grid">
    ${labs.map(l=>{
        let st=labStatus(l);
        return `
        <article class="lab-card" onclick="openLabStructure(${l.id})" style="cursor:pointer">
            <div class="lab-card-top">
                <div class="lab-symbol">⌘</div>
                <span class="badge ${st.s.toLowerCase()}">${st.s}</span>
            </div>
            <h3>${l.name}</h3>
            <p>${l.code} · ${l.location}</p>
            ${st.b?`<div class="notice" style="margin:13px 0 0">${st.b.branch} · ${st.b.year} · ${st.b.sem}<br>${st.b.start}–${st.b.end}</div>`:''}
            <div class="lab-meta">
                <span>🖥 ${l.pcs} computers</span>
                <span>${st.b?'In use now':'No current class'}</span>
            </div>
            <div class="muted small" style="margin-top:12px">View Lab Structure →</div>
        </article>`;
    }).join('')}
    </div>`;
}

function bookingRows(filter=''){return bookings.filter(b=>{let l=labs.find(x=>x.id===b.lab);return !filter||`${l?.name} ${b.branch} ${b.year} ${b.sem} ${b.subject} ${b.day}`.toLowerCase().includes(filter.toLowerCase())}).map(b=>{let l=labs.find(x=>x.id===b.lab);return `<tr><td><strong>${l?.name||'Lab'}</strong><div class="muted small">${b.day} · ${b.date}</div></td><td>${b.branch} · ${b.year}<div class="muted small">${b.sem}</div></td><td>${b.subject}</td><td>${b.start}–${b.end}</td><td><span class="badge ${b.status==='CANCELLED'?'cancelled':b.status==='COMPLETED'?'completed':'booked'}">${b.status}</span></td><td>${role()==='admin'?`<button class="btn danger smallbtn" onclick="cancelBooking(${b.id})">Cancel</button>`:'<span class="muted">View only</span>'}</td></tr>`}).join('')}
function timetable(){let days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];return `<div class="panel"><div class="panel-head"><div><h3>Weekly lab schedule</h3><div class="muted small">Recurring class plan · Select a day to inspect the timetable</div></div><span class="badge neutral">Monday – Sunday</span></div><div class="week-grid">${days.map(d=>`<div class="day-col"><h4>${d}</h4>${bookings.filter(b=>b.day===d&&b.status!=='CANCELLED').sort((a,b)=>a.start.localeCompare(b.start)).map(b=>`<div class="event"><strong>${b.start}–${b.end}</strong>${labs.find(l=>l.id===b.lab)?.name||'Lab'}<br>${b.branch} · ${b.year}<br>${b.sem}</div>`).join('')||'<div class="empty">No scheduled class</div>'}</div>`).join('')}</div></div><div class="notice">Timetable entries are managed by Admin. Students and Technicians can only view the schedule.</div>`}
function renderPage(){let r=role(),f=location.pathname.split('/').pop(),c=$('#content');if(!c)return;
if(f==='dashboard.html'){let free=labs.filter(l=>labStatus(l).s==='FREE').length; c.innerHTML=welcome(r==='admin'?'Welcome back, Administrator':'Welcome to SmartLab',r==='admin'?'Monitor laboratories, plan weekly sessions and manage bookings from one place.':r==='student'?'Check your lab timetable, availability and computer information. You can view schedules but cannot book labs.':'Your assigned labs, computer status and maintenance tasks at a glance.')+`<div class="grid stats">${stat('Total laboratories',labs.length,'Registered labs','⌂')}${stat('Free right now',free,'Based on current schedule','✓')}${stat('Scheduled sessions',bookings.filter(b=>b.status==='BOOKED').length,'Upcoming / planned','▤')}${stat(r==='admin'?'Total computers':'Lab computers',labs.reduce((a,l)=>a+l.pcs,0),'Across registered labs','▣')}</div><div class="grid two-col"><section class="panel"><div class="panel-head"><h3>Current lab availability</h3><a class="muted small" href="${r==='admin'?'labs.html':'labs.html'}">View all →</a></div>${labCards()}</section><section class="panel"><div class="panel-head"><h3>Upcoming lab sessions</h3><span class="badge neutral">This week</span></div><div class="table-wrap"><table><thead><tr><th>Lab / Day</th><th>Batch</th><th>Time</th></tr></thead><tbody>${bookings.slice(0,5).map(b=>`<tr><td>${labs.find(l=>l.id===b.lab)?.name}<div class="muted small">${b.day}</div></td><td>${b.branch} · ${b.year}<div class="muted small">${b.sem}</div></td><td>${b.start}–${b.end}</td></tr>`).join('')}</tbody></table></div></section></div>`;}
else if(f==='labs.html'||f==='lab.html'){c.innerHTML=welcome('Laboratory availability','Check live status, location and current usage of each laboratory.')+(r==='admin'?`<div class="panel"><div class="panel-head"><h3>Add a new laboratory</h3><span class="badge neutral">Admin control</span></div><form id="labForm" class="form-grid"><div class="field"><label>Lab name</label><input name="name" placeholder="e.g. Cloud Computing Lab" required></div><div class="field"><label>Lab code</label><input name="code" placeholder="e.g. LAB-05" required></div><div class="field"><label>Location</label><input name="location" placeholder="Block C · Room 301" required></div><div class="field"><label>Total computers</label><input name="pcs" type="number" min="1" placeholder="30" required></div><div class="full form-actions"><button class="btn">+ Add Lab</button></div></form></div>`:'<div class="notice"><strong>View-only access:</strong> Students can see lab availability and schedules. Lab booking and timetable management are available only to Admin.</div>')+`<div class="panel"><div class="panel-head"><h3>All laboratories</h3><span class="muted small">${labs.length} registered</span></div><div class="toolbar"><input class="field search" id="labSearch" placeholder="Search labs by name, code or location..."></div><div id="labCards">${labCards()}</div></div>`;let form=$('#labForm');if(form)form.onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(form));labs.push({id:Date.now(),name:d.name,code:d.code,location:d.location,pcs:+d.pcs});save('slm_labs',labs);notify('New laboratory added',`${d.name} (${d.code}) has been added.`,['admin','technician'],'Lab');renderPage()};let s=$('#labSearch');if(s)s.oninput=()=>{$$('#labCards .lab-card').forEach(x=>x.style.display=x.innerText.toLowerCase().includes(s.value.toLowerCase())?'':'none')}}
else if(f==='timetable.html'){c.innerHTML=welcome('Weekly timetable','See which branch, year and semester is scheduled in each lab, day by day.')+(r==='admin'?`<div class="panel"><div class="panel-head"><h3>Create weekly lab schedule</h3><span class="badge neutral">Admin only</span></div><form id="bookingForm" class="form-grid"><div class="field"><label>Laboratory</label><select name="lab" required>${labs.map(l=>`<option value="${l.id}">${l.name}</option>`).join('')}</select></div><div class="field"><label>Day</label><select name="day">${['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(x=>`<option>${x}</option>`).join('')}</select></div><div class="field"><label>Branch</label><select name="branch"><option>CSE</option><option>IT</option><option>ECE</option><option>ME</option><option>CE</option></select></div><div class="field"><label>Year</label><select name="year"><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option></select></div><div class="field"><label>Semester</label><select name="sem">${Array.from({length:8},(_,i)=>`<option>${['1st','2nd','3rd','4th','5th','6th','7th','8th'][i]} Semester</option>`).join('')}</select></div><div class="field"><label>Subject / Practical</label><input name="subject" placeholder="e.g. DBMS Lab" required></div><div class="field"><label>Date (first occurrence)</label><input name="date" type="date" required></div><div class="field"><label>Start time</label><input name="start" type="time" required></div><div class="field"><label>End time</label><input name="end" type="time" required></div><div class="field"><label>Faculty / In-charge</label><input name="teacher" placeholder="Faculty name"></div><div class="full form-actions"><button class="btn">+ Add to timetable</button></div></form></div>`:'<div class="notice"><strong>Read-only timetable:</strong> Students and Technicians can view the timetable. Only Admin can add or change sessions.</div>')+timetable();let form=$('#bookingForm');if(form)form.onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(form));if(d.end<=d.start){alert('End time must be after start time.');return}let clash=bookings.some(b=>b.lab==d.lab&&b.day===d.day&&b.status!=='CANCELLED'&&d.start<b.end&&d.end>b.start);if(clash){alert('This lab already has a session at that time. Choose another time or lab.');return}bookings.push({...d,id:Date.now(),lab:+d.lab,status:'BOOKED'});save('slm_bookings',bookings);notify('Weekly timetable updated',`${labName(d.lab)} · ${d.day} · ${d.branch} ${d.year}, ${d.sem} · ${d.start}-${d.end}`,['admin','student','technician'],'Timetable');renderPage()}}
else if(f==='bookings.html'){c.innerHTML=welcome('Lab booking management','Create, review and cancel lab reservations. This page is available to Admin only.')+`<div class="notice"><strong>Admin permission:</strong> Students and Technicians cannot create, edit or cancel bookings. All timetable and booking changes are controlled here.</div><div class="panel"><div class="panel-head"><div><h3>Create a new lab booking</h3><div class="muted small">Reserve a lab for a branch, year and semester</div></div><span class="badge neutral">Admin only</span></div><form id="adminBookingForm" class="form-grid"><div class="field"><label>Laboratory</label><select name="lab" required>${labs.map(l=>`<option value="${l.id}">${l.name}</option>`).join('')}</select></div><div class="field"><label>Branch</label><select name="branch"><option>CSE</option><option>IT</option><option>ECE</option><option>ME</option><option>CE</option></select></div><div class="field"><label>Year</label><select name="year"><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option></select></div><div class="field"><label>Semester</label><select name="sem">${Array.from({length:8},(_,i)=>`<option>${['1st','2nd','3rd','4th','5th','6th','7th','8th'][i]} Semester</option>`).join('')}</select></div><div class="field"><label>Subject / Practical</label><input name="subject" placeholder="e.g. Database Management Systems" required></div><div class="field"><label>Booking date</label><input name="date" type="date" min="${new Date().toISOString().slice(0,10)}" required></div><div class="field"><label>Start time</label><input name="start" type="time" required></div><div class="field"><label>End time</label><input name="end" type="time" required></div><div class="field"><label>Faculty / In-charge</label><input name="teacher" placeholder="Faculty name"></div><div class="full form-actions"><button class="btn" type="submit">+ Create Booking</button></div></form></div><div class="panel"><div class="panel-head"><h3>All lab bookings</h3><span class="badge neutral">${bookings.length} records</span></div><div class="toolbar"><input id="bookingSearch" class="field search" placeholder="Search lab, batch, subject or day..."></div><div class="table-wrap"><table><thead><tr><th>Laboratory / Day</th><th>Batch</th><th>Subject</th><th>Time</th><th>Status</th><th>Action</th></tr></thead><tbody id="bookingRows">${bookingRows()}</tbody></table></div></div>`;$('#bookingSearch').oninput=e=>$('#bookingRows').innerHTML=bookingRows(e.target.value);$('#adminBookingForm').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.currentTarget));if(d.end<=d.start){alert('End time must be after start time.');return}let dateObj=new Date(d.date+'T00:00:00');let day=dateObj.toLocaleDateString('en-US',{weekday:'long'});let clash=bookings.some(b=>b.lab==d.lab&&b.date===d.date&&b.status!=='CANCELLED'&&d.start<b.end&&d.end>b.start);if(clash){alert('This lab is already booked during that time. Choose another time or lab.');return}bookings.push({...d,id:Date.now(),lab:+d.lab,day,status:'BOOKED'});save('slm_bookings',bookings);notify('New lab booking created',`${labName(d.lab)} · ${day} ${d.date} · ${d.branch} ${d.year}, ${d.sem} · ${d.start}-${d.end}`,['admin','student','technician'],'Booking');renderPage()}}
else if(f==='computers.html'){
const canManage=r==='admin',canRepair=r==='technician';
const computerRows=()=>computers.map(pc=>`<tr><td><strong>${pc.code}</strong><div class="muted small">Asset #${String(pc.id).padStart(4,'0')}</div></td><td>${labName(pc.lab)}</td><td>${pc.processor}<div class="muted small">${pc.ram} RAM · ${pc.storage}</div></td><td>${pc.os}</td><td><span class="badge ${badgeClass(pc.status)}">${statusLabel(pc.status)}</span><div class="muted small">${pc.note||'No additional note'}</div></td><td>${canManage||canRepair?`<select class="inline-select" id="pcstatus-${pc.id}"><option value="WORKING" ${pc.status==='WORKING'?'selected':''}>Working</option><option value="IN_USE" ${pc.status==='IN_USE'?'selected':''}>In Use</option><option value="UNDER_MAINTENANCE" ${pc.status==='UNDER_MAINTENANCE'?'selected':''}>Under Maintenance</option><option value="NOT_WORKING" ${pc.status==='NOT_WORKING'?'selected':''}>Not Working</option></select><button class="btn smallbtn" onclick="updateComputerStatus(${pc.id})">Update</button>`:'<span class="muted small">View only</span>'}</td></tr>`).join('');
c.innerHTML=welcome('Computer-wise live status','Check every workstation separately, identify faulty PCs and keep their operational status updated.')+`<div class="grid stats">${stat('Total computers',computers.length,'Across all labs','▣')}${stat('Working',computers.filter(x=>x.status==='WORKING').length,'Ready for use','✓')}${stat('In use',computers.filter(x=>x.status==='IN_USE').length,'Currently allocated','◷')}${stat('Needs attention',computers.filter(x=>['UNDER_MAINTENANCE','NOT_WORKING'].includes(x.status)).length,'Repair / maintenance','⚠')}</div><div class="notice"><strong>Status guide:</strong> Working = ready · In Use = currently allocated · Under Maintenance = being repaired · Not Working = unavailable. Status is manually updated in this frontend demo; it does not automatically detect PC activity.</div>${canManage?`<div class="panel"><div class="panel-head"><h3>Add computer</h3><span class="badge neutral">Admin control</span></div><form id="computerForm" class="form-grid"><div class="field"><label>Computer code</label><input name="code" placeholder="e.g. PC-09" required></div><div class="field"><label>Laboratory</label><select name="lab">${labs.map(l=>`<option value="${l.id}">${l.name}</option>`).join('')}</select></div><div class="field"><label>Processor</label><input name="processor" placeholder="Intel Core i5" required></div><div class="field"><label>RAM</label><input name="ram" placeholder="8 GB" required></div><div class="field"><label>Storage</label><input name="storage" placeholder="512 GB SSD" required></div><div class="field"><label>Operating system</label><input name="os" placeholder="Windows 11" required></div>
<div class="field"><label>Graphics</label><input name="graphics" placeholder="Intel UHD Graphics"></div>
<div class="field"><label>RAM type</label><input name="ramType" placeholder="DDR4"></div>
<div class="field"><label>Monitor</label><input name="monitor" placeholder="22-inch LED"></div>
<div class="field"><label>Keyboard status</label><select name="keyboard"><option>Working</option><option>Damaged</option><option>Missing</option></select></div>
<div class="field"><label>Mouse status</label><select name="mouse"><option>Working</option><option>Damaged</option><option>Missing</option></select></div>
<div class="field"><label>Motherboard</label><input name="motherboard" placeholder="Model / manufacturer"></div>
<div class="field"><label>Graphics card</label><input name="graphics" placeholder="Integrated / dedicated GPU"></div>
<div class="field"><label>Installed software</label><input name="software" placeholder="Java, VS Code, MySQL..."></div>
<div class="field"><label>Manufacturer / Model</label><input name="model" placeholder="Dell OptiPlex / HP ProDesk..."></div>
<div class="field"><label>Serial number</label><input name="serial" placeholder="Manufacturer serial number"></div>
<div class="field"><label>Purchase date</label><input name="purchaseDate" type="date"></div>
<div class="field"><label>Warranty expiry</label><input name="warrantyUntil" type="date"></div>
<div class="full form-actions"><button class="btn">+ Add computer</button></div></form></div>`:''}<div class="panel"><div class="panel-head"><div><h3>All computers</h3><div class="muted small">Individual workstation status and specifications</div></div><span class="badge neutral">${computers.length} devices</span></div><div class="toolbar"><input class="field search" id="computerSearch" placeholder="Search PC code, lab, processor or status..."></div><div class="table-wrap"><table><thead><tr><th>Computer</th><th>Laboratory</th><th>Hardware</th><th>Operating system</th><th>Current status</th><th>${canManage||canRepair?'Update status':'Access'}</th></tr></thead><tbody id="computerRows">${computerRows()}</tbody></table></div></div>`;
const cf=$('#computerForm');if(cf)cf.onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(cf));if(computers.some(x=>x.code.toLowerCase()===d.code.toLowerCase())){alert('This computer code already exists.');return}computers.push({id:Date.now(),...d,lab:+d.lab,status:'WORKING',note:''});save('slm_computers',computers);logActivity(`Admin registered computer ${d.code} in ${labName(d.lab)}.`);notify('New computer added',`${d.code} added to ${labName(d.lab)}.`,['admin','technician'],'Inventory');renderPage()};const cs=$('#computerSearch');if(cs)cs.oninput=()=>{$$('#computerRows tr').forEach(tr=>tr.style.display=tr.innerText.toLowerCase().includes(cs.value.toLowerCase())?'':'none')};
}

else if(f==='inventory.html'){
 const isAdmin=r==='admin';
 const perLab=labs.map(l=>{const pcs=computers.filter(p=>p.lab===l.id);const group={};pcs.forEach(p=>{group[p.ram]=(group[p.ram]||0)+1});const cpus={};pcs.forEach(p=>{cpus[p.processor]=(cpus[p.processor]||0)+1});return `<div class="panel"><div class="panel-head"><div><h3>${l.name}</h3><div class="muted small">${l.code} · ${l.location}</div></div><span class="badge neutral">${pcs.length} computers</span></div><div class="grid stats">${stat('Total PCs',pcs.length,'Registered','▣')}${stat('Working',pcs.filter(p=>p.status==='WORKING').length,'Ready','✓')}${stat('In use',pcs.filter(p=>p.status==='IN_USE').length,'Allocated','◷')}${stat('Needs repair',pcs.filter(p=>['NOT_WORKING','UNDER_MAINTENANCE'].includes(p.status)).length,'Attention','⚠')}</div><div class="grid two-col"><div><strong class="small">Processor distribution</strong><p class="muted small">${Object.entries(cpus).map(([k,v])=>`${k}: ${v} PCs`).join('<br>')||'No records yet'}</p></div><div><strong class="small">RAM distribution</strong><p class="muted small">${Object.entries(group).map(([k,v])=>`${k}: ${v} PCs`).join('<br>')||'No records yet'}</p></div></div></div>`}).join('');
 const equipmentRows=equipment.map(e=>`<tr><td><strong>${e.name}</strong><div class="muted small">${e.category}</div></td><td>${labName(e.lab)}</td><td>${e.quantity}</td><td><span class="badge free">${e.working}</span></td><td><span class="badge ${e.damaged?'busy':'completed'}">${e.damaged}</span></td></tr>`).join('');
 c.innerHTML=welcome('Equipment & inventory','See lab-wise computer counts, hardware distribution and shared equipment.')+`<div class="notice"><strong>Important:</strong> Lab totals are calculated from individual computer records. Add every PC separately to get accurate processor, RAM, storage and OS details. Sample data is illustrative.</div>${perLab}<div class="panel"><div class="panel-head"><div><h3>Shared equipment inventory</h3><div class="muted small">Keyboards, mice, monitors, UPS and other assets</div></div><span class="badge neutral">${equipment.length} records</span></div>${isAdmin?`<form id="equipmentForm" class="form-grid"><div class="field"><label>Equipment name</label><input name="name" placeholder="e.g. Keyboard" required></div><div class="field"><label>Category</label><select name="category"><option>Peripheral</option><option>Display</option><option>Power</option><option>Networking</option><option>Other</option></select></div><div class="field"><label>Laboratory</label><select name="lab">${labs.map(l=>`<option value="${l.id}">${l.name}</option>`).join('')}</select></div><div class="field"><label>Total quantity</label><input name="quantity" type="number" min="1" required></div><div class="field"><label>Working quantity</label><input name="working" type="number" min="0" required></div><div class="field"><label>Damaged quantity</label><input name="damaged" type="number" min="0" required></div><div class="full form-actions"><button class="btn">+ Add equipment</button></div></form>`:''}<div class="table-wrap"><table><thead><tr><th>Equipment</th><th>Lab</th><th>Total</th><th>Working</th><th>Damaged</th></tr></thead><tbody>${equipmentRows||'<tr><td colspan="5">No inventory records.</td></tr>'}</tbody></table></div></div><div class="panel"><div class="panel-head"><h3>Individual computer specifications</h3><span class="badge neutral">${computers.length} PCs</span></div><div class="table-wrap"><table><thead><tr><th>PC</th><th>Lab</th><th>Processor</th><th>RAM</th><th>Storage</th><th>OS</th><th>Status</th></tr></thead><tbody>${computers.map(p=>`<tr><td><strong>${p.code}</strong></td><td>${labName(p.lab)}</td><td>${p.processor}</td><td>${p.ram} ${p.ramType||''}</td><td>${p.storage}</td><td>${p.os}</td><td>${statusLabel(p.status)}</td></tr>`).join('')}</tbody></table></div></div>`;
 const ef=$('#equipmentForm');if(ef)ef.onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(ef));if(+d.working + +d.damaged > +d.quantity){alert('Working + damaged cannot exceed total quantity.');return}equipment.push({id:Date.now(),...d,lab:+d.lab,quantity:+d.quantity,working:+d.working,damaged:+d.damaged});save('slm_equipment',equipment);notify('Inventory updated',`${d.name} inventory added to ${labName(d.lab)}.`,['admin','technician'],'Inventory');renderPage()};
}
else if(f==='notifications.html'){
 const rr=role();const visible=()=>notifications.filter(n=>n.audience.includes(rr));const rows=()=>visible().map(n=>`<article class="notification-card ${n.read.includes(rr)?'read':''}"><div class="notification-icon">${n.category==='Complaint'?'◉':n.category==='Computer'?'▣':'♢'}</div><div class="notification-body"><div class="notification-top"><strong>${n.title}</strong><span class="badge ${n.read.includes(rr)?'neutral':'upcoming'}">${n.read.includes(rr)?'Read':'Unread'}</span></div><p>${n.body}</p><div class="muted small">${n.category} · ${n.created}</div></div><button class="btn secondary smallbtn" onclick="markNotificationRead(${n.id})">${n.read.includes(rr)?'Read':'Mark read'}</button></article>`).join('');
 c.innerHTML=welcome('Notifications','Updates for lab bookings, timetable, computer status, complaints, repairs and inventory.')+`<div class="grid stats">${stat('Total',visible().length,'Notifications','♢')}${stat('Unread',visible().filter(n=>!n.read.includes(rr)).length,'Needs attention','◷')}${stat('Read',visible().filter(n=>n.read.includes(rr)).length,'Viewed','✓')}${stat('Categories',[...new Set(visible().map(n=>n.category))].length,'Activity types','▤')}</div><div class="panel"><div class="panel-head"><div><h3>Notification centre</h3><div class="muted small">Newest first · portal-specific</div></div><button class="btn secondary smallbtn" onclick="markAllNotificationsRead()">Mark all as read</button></div><div class="notification-list">${rows()||'<div class="empty">No notifications yet.</div>'}</div></div><div class="notice">This is an in-app frontend preview. Email and browser push notifications will be connected through Spring Boot later.</div>`;
}
else if(f==='complaints.html'){
const isStudent=r==='student',isTech=r==='technician',isAdmin=r==='admin';
const visibleComplaints=()=>complaints.filter(x=>isStudent?x.studentId==='STU-DEMO':isTech?true:true);
const complaintRows=()=>visibleComplaints().map(x=>`<tr><td><strong>#${x.id}</strong><div class="muted small">${x.created}</div></td><td>${x.student}<div class="muted small">${x.studentId}</div></td><td>${labName(x.lab)}<div class="muted small">${computerName(x.computer)}</div></td><td><strong>${x.title}</strong><div class="muted small wrap-cell">${x.description}</div></td><td><span class="badge ${badgeClass(x.status)}">${statusLabel(x.status)}</span><div class="muted small">${x.assignedTo?'Assigned: '+x.assignedTo:'Not assigned'}</div>${x.repairNote?`<div class="muted small wrap-cell">Repair note: ${x.repairNote}</div>`:''}</td><td>${isAdmin?`<select class="inline-select" id="assign-${x.id}"><option value="">Assign technician</option>${technicians.map(t=>`<option ${x.assignedTo===t?'selected':''}>${t}</option>`).join('')}</select><button class="btn smallbtn" onclick="assignComplaint(${x.id})">Assign</button>`:isTech&&!x.assignedTo?`<button class="btn smallbtn" onclick="acceptComplaint(${x.id})">Accept request</button>`:isTech&&x.assignedTo===currentTechnician()?`<select class="inline-select" id="issue-status-${x.id}"><option value="PENDING" ${x.status==='PENDING'?'selected':''}>Pending</option><option value="IN_PROGRESS" ${x.status==='IN_PROGRESS'?'selected':''}>In Progress</option><option value="RESOLVED" ${x.status==='RESOLVED'?'selected':''}>Resolved</option></select><button class="btn smallbtn" onclick="updateComplaintStatus(${x.id})">Update</button>`:isStudent?'<span class="muted small">Track only</span>':'<span class="muted small">Assigned to '+(x.assignedTo||'—')+'</span>'}</td></tr>`).join('');
c.innerHTML=welcome(isStudent?'My complaints':'Complaint & repair tracking',isStudent?'Report a computer problem and follow its repair progress. You can track your own complaints.':isAdmin?'Review student issues, assign technicians and monitor resolution.':'Work on assigned complaints, update repair progress and record the fix.')+(isStudent?`<div class="panel"><div class="panel-head"><h3>Report a computer issue</h3><span class="badge neutral">Student</span></div><form id="complaintForm" class="form-grid"><div class="field"><label>Laboratory</label><select name="lab" id="issueLab">${labs.map(l=>`<option value="${l.id}">${l.name}</option>`).join('')}</select></div><div class="field"><label>Computer</label><select name="computer" id="issueComputer"></select></div><div class="field full"><label>Issue title</label><input name="title" placeholder="e.g. Monitor is not turning on" required></div><div class="field full"><label>Describe the problem</label><textarea name="description" rows="3" placeholder="Tell us what happened..." required></textarea></div><div class="full form-actions"><button class="btn">Submit complaint</button></div></form></div>`:'')+`<div class="grid stats">${stat('Total complaints',visibleComplaints().length,'Recorded issues','◉')}${stat('Pending',visibleComplaints().filter(x=>x.status==='PENDING').length,'Awaiting action','◷')}${stat('In progress',visibleComplaints().filter(x=>x.status==='IN_PROGRESS').length,'Under repair','⚙')}${stat('Resolved',visibleComplaints().filter(x=>x.status==='RESOLVED').length,'Completed repairs','✓')}</div><div class="panel"><div class="panel-head"><div><h3>${isStudent?'Your complaint history':'All complaint tickets'}</h3><div class="muted small">Follow each issue from submission to resolution</div></div><span class="badge neutral">${visibleComplaints().length} tickets</span></div><div class="table-wrap"><table><thead><tr><th>Ticket</th><th>Reported by</th><th>Lab / Computer</th><th>Issue</th><th>Repair status</th><th>${isAdmin?'Assign technician':isTech?'Update repair':'Access'}</th></tr></thead><tbody>${complaintRows()||'<tr><td colspan="6">No complaints found.</td></tr>'}</tbody></table></div></div>`;
const cf=$('#complaintForm');if(cf){const fillComputers = () => {
    const selectedLabId = Number($('#issueLab').value);

    const labComputers = computers.filter(
        pc => Number(pc.lab) === selectedLabId
    );

    $('#issueComputer').innerHTML = labComputers.length
        ? labComputers.map(pc =>
            `<option value="${pc.id}">${pc.code}</option>`
          ).join('')
        : '<option value="">No computers available</option>';
};$('#issueLab').onchange=fillComputers;fillComputers();cf.onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(cf));complaints.unshift({id:Date.now(),student:'Demo Student',studentId:'STU-DEMO',lab:+d.lab,computer:+d.computer,title:d.title,description:d.description,created:new Date().toISOString().slice(0,10),status:'PENDING',assignedTo:'',repairNote:''});save('slm_complaints',complaints);notify('New complaint submitted',`${d.title} reported for ${computerName(d.computer)} in ${labName(d.lab)}.`,['admin','technician'],'Complaint');notify('Complaint submitted',`Your complaint #${complaints[0].id} has been received.`,['student'],'Complaint');alert('Complaint submitted. You can track its status below.');renderPage()}}
}


else if (f === 'technicians.html') {

    const activeCount = technicianRecords.filter(
        t => t.status === 'ACTIVE'
    ).length;

    const inactiveCount = technicianRecords.length - activeCount;

    
const labOptions = labs.map(l => `
    <label class="tech-lab-option">
        <input type="checkbox"
            name="technicianLabs"
            value="${l.id}">
        <span class="tech-lab-check">
            <strong>${l.name}</strong>
            <small>Laboratory ID: ${l.id}</small>
        </span>
    </label>
`).join('');


    c.innerHTML = welcome(
        'Technician Management',
        'Manage technician accounts, laboratory assignments and work details.'
    ) + `

    <!-- SUMMARY CARDS -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:15px;margin-bottom:20px;">

        <div class="panel">
            <div class="muted small">Total Technicians</div>
            <h2>${technicianRecords.length}</h2>
            <span class="small">Registered technicians</span>
        </div>

        <div class="panel">
            <div class="muted small">Active Technicians</div>
            <h2 style="color:green">${activeCount}</h2>
            <span class="small">Currently active</span>
        </div>

        <div class="panel">
            <div class="muted small">Inactive Technicians</div>
            <h2 style="color:#d97706">${inactiveCount}</h2>
            <span class="small">Currently inactive</span>
        </div>

        <div class="panel">
            <div class="muted small">Total Laboratories</div>
            <h2>${labs.length}</h2>
            <span class="small">Available laboratories</span>
        </div>

    </div>

    <!-- ADD TECHNICIAN FORM -->

<div class="panel tech-form-panel">

    <div class="panel-head">
        <div>
            <h3>Add New Technician</h3>
            <p class="muted small">
                Create a technician profile and configure laboratory responsibilities.
            </p>
        </div>
        <span class="badge neutral">NEW PROFILE</span>
    </div>

    <form id="addTechnicianForm">

        <div class="tech-section-heading">
            <h4>Personal Information</h4>
            <p class="muted small">Enter the technician's contact and login details.</p>
        </div>

        <div class="tech-form-grid">

            <label class="field">
                Full Name
                <input type="text" id="techName" required
                    placeholder="e.g. Rahul Verma">
            </label>

            <label class="field">
                Email Address
                <input type="email" id="techEmail" required
                    placeholder="technician@example.com">
            </label>

            <label class="field">
                Phone Number
                <input type="tel" id="techPhone" required
                    placeholder="Enter phone number">
            </label>

            <label class="field">
                Temporary Password
                <input type="password" id="techPassword"
                    required minlength="8"
                    placeholder="Minimum 8 characters">
            </label>

        </div>

       

        <div class="tech-form-footer">
            <span class="muted small">
                All required fields must be completed.
            </span>
            <button type="submit" class="btn">
                + Create Technician
            </button>
        </div>

    </form>
</div>


    <!-- TECHNICIAN DIRECTORY -->
    <div class="panel">

        <div class="panel-head">
            <div>
                <h3>Technician Directory</h3>
                <p class="muted small">View all registered laboratory technicians.</p>
            </div>

            <span class="badge neutral">
                ${technicianRecords.length} Records
            </span>
        </div>

        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Technician</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Assigned Laboratories</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    ${technicianRecords.length ? technicianRecords.map(t => `
                        <tr>
                            <td>
                                <strong>${t.name}</strong>
                                <div class="muted small">ID: ${t.id}</div>
                            </td>

                            <td>${t.email}</td>

                            <td>${t.phone}</td>

                            <td>
                                ${t.labs.map(id =>
                                    labs.find(l => Number(l.id) === Number(id))?.name || 'Unknown'
                                ).join(', ')}
                            </td>

                            <td>
                                <span class="badge ${t.status === 'ACTIVE' ? 'free' : 'neutral'}">
                                    ${t.status}
                                </span>
                            </td>

                            <td>
                            <button class="smallbtn"
                                type="button"
                                data-tech-action="view"
                                data-tech-id="${t.id}">
                                View
                            </button>

                            

                            
                        </td>
                        </tr>
                    `).join('') : `
                        <tr>
                            <td colspan="5" style="text-align:center;padding:25px;">
                                No technicians added yet.
                            </td>
                        </tr>
                    `}
                </tbody>
            </table>
        </div>

    </div>`;
}

else {
    let labels = {
        'students.html': 'Student directory',
        'reports.html': 'Lab usage reports',
        'maintenance.html': 'Maintenance history'
    };

    c.innerHTML = welcome(
        labels[f] || 'Workspace',
        'This section is a frontend preview.'
    ) + `<div class="panel">
        <div class="panel-head">
            <h3>${labels[f] || 'Records'}</h3>
            <span class="badge neutral">Preview data</span>
        </div>
        <div class="notice">
            The final version will load real records from your MySQL database.
        </div>
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Record</th>
                        <th>Laboratory</th>
                        <th>Details</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${labs.map((l, i) => `
                        <tr>
                            <td>${'Record ' + (i + 1)}</td>
                            <td>${l.name}</td>
                            <td>${l.code} · ${l.location}</td>
                            <td>
                                <span class="badge ${i % 2 ? 'booked' : 'free'}">
                                    ${i % 2 ? 'IN PROGRESS' : 'ACTIVE'}
                                </span>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>`;
}
}

// Demo directory records. In the connected version these records will come from MySQL.
const seedStudents=[
{id:1,name:'Aarav Sharma',enrollment:'STU-1021',email:'aarav@example.com',phone:'9876543210',branch:'CSE',year:'3rd Year',semester:'5th Semester',section:'A',status:'ACTIVE'},
{id:2,name:'Priya Patel',enrollment:'STU-1044',email:'priya@example.com',phone:'9876543211',branch:'CSE',year:'3rd Year',semester:'5th Semester',section:'B',status:'ACTIVE'},
{id:3,name:'Rohit Jain',enrollment:'STU-1088',email:'rohit@example.com',phone:'9876543212',branch:'IT',year:'2nd Year',semester:'3rd Semester',section:'A',status:'ACTIVE'},
{id:4,name:'Demo Student',enrollment:'STU-DEMO',email:'student@smartlab.demo',phone:'9000000000',branch:'CSE',year:'3rd Year',semester:'5th Semester',section:'A',status:'ACTIVE'}
];
let students=get('slm_students',seedStudents);
let activity=get('slm_activity',[]);
function logActivity(message){activity.unshift({id:Date.now(),message,at:new Date().toLocaleString()});activity=activity.slice(0,60);save('slm_activity',activity)}
function currentTechnician(){return sessionStorage.getItem('slm_technician_name')||'Rahul Verma'}
function acceptComplaint(id){
 const issue=complaints.find(x=>x.id===id);
 if(!issue){alert('Complaint not found.');return}
 if(issue.assignedTo){alert('This request has already been accepted by '+issue.assignedTo+'.');renderPage();return}
 issue.assignedTo=currentTechnician();issue.acceptedAt=new Date().toLocaleString();issue.status='IN_PROGRESS';
 save('slm_complaints',complaints);
 logActivity(`${currentTechnician()} accepted complaint #${issue.id} for ${computerName(issue.computer)} in ${labName(issue.lab)}.`);
 notify('Complaint accepted',`${currentTechnician()} accepted ticket #${issue.id} for ${computerName(issue.computer)} in ${labName(issue.lab)}.`,['admin','student','technician'],'Complaint');
 renderPage();
}
function showComputerRecord(id){
 const pc=computers.find(x=>x.id===id);if(!pc)return;
 const related=complaints.filter(x=>+x.computer===id);
 const details=[
 ['Asset / Computer code',pc.code],['Laboratory',labName(pc.lab)],['Processor',pc.processor],['RAM',pc.ram],['RAM type',pc.ramType||'Not entered'],['Storage',pc.storage],['Graphics',pc.graphics||'Not entered'],['Motherboard',pc.motherboard||'Not entered'],['Monitor',pc.monitor||'Not entered'],['Keyboard',pc.keyboard||'Not entered'],['Mouse',pc.mouse||'Not entered'],['Operating system',pc.os],['Installed software',pc.software||'Not entered'],['Serial number',pc.serial||'Not entered'],['Manufacturer / Model',pc.model||'Not entered'],['Purchase date',pc.purchaseDate||'Not entered'],['Warranty expiry',pc.warrantyUntil||'Not entered'],['Current status',statusLabel(pc.status)],['Remarks',pc.note||'None']
 ];
 let modal=document.getElementById('computerRecordModal');if(modal)modal.remove();
 modal=document.createElement('div');modal.id='computerRecordModal';modal.className='record-overlay';
 modal.innerHTML=`<section class="record-modal"><div class="panel-head"><div><div class="crumb">DIGITAL ASSET PROFILE</div><h2>${pc.code}</h2><div class="muted small">${labName(pc.lab)} · Asset #${String(pc.id).padStart(4,'0')}</div></div><button class="icon-btn" onclick="document.getElementById('computerRecordModal').remove()">×</button></div><div class="record-grid">${details.map(([k,v])=>`<div class="record-field"><small>${k}</small><strong>${v}</strong></div>`).join('')}</div><div class="panel-head" style="margin-top:22px"><h3>Complaint & repair history</h3><span class="badge neutral">${related.length} records</span></div>${related.length?`<div class="table-wrap"><table><thead><tr><th>Ticket</th><th>Issue</th><th>Status</th><th>Technician</th><th>Repair note</th></tr></thead><tbody>${related.map(x=>`<tr><td>#${x.id}<div class="muted small">${x.created}</div></td><td>${x.title}</td><td>${statusLabel(x.status)}</td><td>${x.assignedTo||'Not accepted'}</td><td>${x.repairNote||'—'}</td></tr>`).join('')}</tbody></table></div>`:'<div class="notice">No complaint or repair history recorded for this computer yet.</div>'}<div class="form-actions"><button class="btn" onclick="editComputer(${pc.id})">
    Edit Details
</button>

<button class="btn danger" onclick="deleteComputer(${pc.id})">
    Delete Computer
</button>

<button class="btn secondary" onclick="unassignComputer(${pc.id})">
    Unassign Seat
</button>

<button class="btn secondary" onclick="document.getElementById('computerRecordModal').remove()">Close profile</button></div></section>`;
 document.body.appendChild(modal);
}
function renderStudentDirectory(){
 const c=$('#content');
 const rows=()=>students.map(s=>`<tr><td><strong>${s.name}</strong><div class="muted small">${s.enrollment}</div></td><td>${s.email}<div class="muted small">${s.phone}</div></td><td>${s.branch} · ${s.year}<div class="muted small">${s.semester} · Section ${s.section}</div></td><td><span class="badge ${s.status==='ACTIVE'?'completed':'neutral'}">${s.status}</span></td><td><button class="btn secondary smallbtn" onclick="viewStudent(${s.id})">View</button> <button class="btn secondary smallbtn" onclick="editStudent(${s.id})">Edit</button></td></tr>`).join('');
 c.innerHTML=welcome('Student directory','Maintain each student’s academic identity, contact details and section allocation.')+`<div class="grid stats">${stat('Total students',students.length,'Registered profiles','♙')}${stat('CSE students',students.filter(x=>x.branch==='CSE').length,'Across all years','▤')}${stat('Active students',students.filter(x=>x.status==='ACTIVE').length,'Current records','✓')}${stat('Sections',new Set(students.map(x=>x.branch+'-'+x.year+'-'+x.section)).size,'Distinct class groups','⌂')}</div><div class="panel"><div class="panel-head"><div><h3>Add student record</h3><div class="muted small">Admin maintains student name, enrollment and class/section details</div></div><span class="badge neutral">Admin only</span></div><form id="studentForm" class="form-grid"><div class="field"><label>Full name</label><input name="name" required placeholder="Student full name"></div><div class="field"><label>Enrollment number</label><input name="enrollment" required placeholder="e.g. 0123CS221001"></div><div class="field"><label>Email</label><input name="email" type="email" required></div><div class="field"><label>Phone</label><input name="phone" required maxlength="10" pattern="[0-9]{10}"></div><div class="field"><label>Branch</label><select name="branch"><option>CSE</option><option>IT</option><option>ECE</option><option>ME</option><option>CE</option></select></div><div class="field"><label>Year</label><select name="year">${['1st Year','2nd Year','3rd Year','4th Year'].map(x=>`<option>${x}</option>`).join('')}</select></div><div class="field"><label>Semester</label><select name="semester">${Array.from({length:8},(_,i)=>`<option>${i+1}${['st','nd','rd'][i]||'th'} Semester</option>`).join('')}</select></div><div class="field"><label>Section</label><select name="section"><option>A</option><option>B</option><option>C</option><option>D</option></select></div><div class="full form-actions"><button class="btn">+ Save student</button></div></form></div><div class="panel"><div class="panel-head"><h3>All student records</h3><span class="badge neutral">${students.length} students</span></div><div class="toolbar"><input class="field search" id="studentSearch" placeholder="Search name, enrollment, branch, year or section"></div><div class="table-wrap"><table><thead><tr><th>Student</th><th>Contact</th><th>Academic details</th><th>Status</th><th>Actions</th></tr></thead><tbody id="studentRows">${rows()}</tbody></table></div></div>`;
 $('#studentForm').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.currentTarget));if(students.some(x=>x.enrollment.toLowerCase()===d.enrollment.toLowerCase())){alert('Enrollment number already exists.');return}students.push({id:Date.now(),...d,status:'ACTIVE'});save('slm_students',students);logActivity(`Admin added student ${d.name} (${d.enrollment}).`);renderPage()};
 $('#studentSearch').oninput=e=>{$$('#studentRows tr').forEach(tr=>tr.style.display=tr.innerText.toLowerCase().includes(e.target.value.toLowerCase())?'':'none')};
}
function viewStudent(id){const s=students.find(x=>x.id===id);if(!s)return;alert(`STUDENT PROFILE\n\n${s.name}\nEnrollment: ${s.enrollment}\nBranch: ${s.branch}\n${s.year} · ${s.semester} · Section ${s.section}\nEmail: ${s.email}\nPhone: ${s.phone}\nStatus: ${s.status}`)}
function editStudent(id){const s=students.find(x=>x.id===id);if(!s)return;const name=prompt('Update student name:',s.name);if(name===null)return;s.name=name.trim()||s.name;const section=prompt('Update section (A/B/C/D):',s.section);if(section!==null)s.section=section.trim().toUpperCase()||s.section;save('slm_students',students);logActivity(`Admin updated student ${s.enrollment}.`);renderPage()}

// Wrap the existing renderer to enrich pages without replacing the supplied project.
const baseRenderPage=renderPage;
renderPage=function(){
 baseRenderPage();
 const r=role(),file=location.pathname.split('/').pop(),c=$('#content');
 if(file==='students.html'&&r==='admin'){renderStudentDirectory();return}
 if(file==='dashboard.html'&&r==='admin'){
  c.innerHTML=welcome('Smart Lab Command Centre','A consolidated view of laboratories, computers, student strength and service activity.')+
  `<div class="grid stats">${stat('Total labs',labs.length,'Registered laboratories','⌂')}${stat('Total computers',computers.length,'Individual asset records','▣')}${stat('Working computers',computers.filter(x=>x.status==='WORKING').length,'Ready for practicals','✓')}${stat('Faulty / repair',computers.filter(x=>['NOT_WORKING','UNDER_MAINTENANCE'].includes(x.status)).length,'Needs technician attention','⚠')}${stat('Students',students.length,'Student directory','♙')}${stat('Technicians',technicians.length,'Service team','⚙')}${stat('Open complaints',complaints.filter(x=>x.status!=='RESOLVED').length,'Pending or in progress','◉')}${stat('Resolved complaints',complaints.filter(x=>x.status==='RESOLVED').length,'Completed issues','✓')}</div>
  <div class="grid two-col"><section class="panel"><div class="panel-head"><h3>Computer health by lab</h3><a class="muted small" href="computers.html">Open computer records →</a></div>${labs.map(l=>{let pcs=computers.filter(p=>p.lab===l.id),working=pcs.filter(p=>p.status==='WORKING').length;return `<div class="health-row"><div><strong>${l.name}</strong><div class="muted small">${pcs.length} individual records · ${working} working</div></div><span class="badge ${working===pcs.length?'completed':'upcoming'}">${pcs.length?Math.round(working/pcs.length*100):0}% working</span></div>`}).join('')}</section><section class="panel"><div class="panel-head"><h3>Latest activity</h3><span class="badge neutral">Recent</span></div>${activity.slice(0,7).map(a=>`<div class="activity-row"><span class="activity-dot"></span><div><strong>${a.message}</strong><div class="muted small">${a.at}</div></div></div>`).join('')||'<div class="empty">New system activity will appear here.</div>'}</section></div>`;
 }
 if(file==='computers.html'){
  // Every workstation opens one consolidated digital asset record.
  $$('#computerRows tr').forEach((tr,i)=>{const pc=computers[i];if(!pc)return;const cell=tr.lastElementChild;const b=document.createElement('button');b.className='btn secondary smallbtn';b.textContent='Full digital record';b.onclick=()=>showComputerRecord(pc.id);cell.appendChild(b)});
 }
 if(file==='complaints.html'&&r==='technician'){
  const note=document.createElement('div');note.className='notice';note.innerHTML='<strong>Self-assignment:</strong> Choose your demo technician profile, then accept an unassigned request. Other technicians can still see the ticket and who accepted it.';const profile=document.createElement('div');profile.className='panel';profile.innerHTML=`<div class="field" style="max-width:360px"><label>Demo technician profile</label><select id="activeTechnician">${technicians.map(t=>`<option ${currentTechnician()===t?'selected':''}>${t}</option>`).join('')}</select><small class="muted">Demo only. Real deployment identifies the technician from their secure login.</small></div>`;c.insertBefore(note,c.children[1]||null);c.insertBefore(profile,c.children[2]||null);$('#activeTechnician').onchange=e=>{sessionStorage.setItem('slm_technician_name',e.target.value);renderPage()};
 }

 if(file==='profile.html'&&r==='student'){
  const s=students.find(x=>x.enrollment==='STU-DEMO')||students[0];
  c.innerHTML=welcome('My student profile','Review your registered identity and academic section details. Keep contact information up to date.')+`<div class="panel"><div class="panel-head"><div><h3>Personal & academic information</h3><div class="muted small">Your student record maintained by the administrator</div></div><span class="badge completed">${s.status}</span></div><form id="studentProfileForm" class="form-grid"><div class="field"><label>Full name</label><input name="name" value="${s.name}" required></div><div class="field"><label>Enrollment number</label><input value="${s.enrollment}" disabled></div><div class="field"><label>Email</label><input name="email" type="email" value="${s.email}" required></div><div class="field"><label>Phone</label><input name="phone" value="${s.phone}" maxlength="10" pattern="[0-9]{10}" required></div><div class="field"><label>Branch</label><input value="${s.branch}" disabled></div><div class="field"><label>Year</label><input value="${s.year}" disabled></div><div class="field"><label>Semester</label><input value="${s.semester}" disabled></div><div class="field"><label>Section</label><input value="${s.section}" disabled></div><div class="full form-actions"><button class="btn">Save contact details</button></div></form></div><div class="notice">Branch, year, semester and section are controlled by the Admin so that timetable and student records remain consistent.</div>`;
  $('#studentProfileForm').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.currentTarget));s.name=d.name;s.email=d.email;s.phone=d.phone;save('slm_students',students);notify('Student profile updated','Demo Student updated their contact details.',['admin','student'],'Profile');alert('Profile updated in this browser demo.');renderPage()};
 }

 if(file==='maintenance.html'&&r==='technician'){
  c.innerHTML=welcome('Repair & maintenance history','Record the work completed against a computer and keep a traceable repair history.')+`<div class="panel"><div class="panel-head"><h3>Log repair work</h3><span class="badge neutral">Technician</span></div><form id="repairLogForm" class="form-grid"><div class="field"><label>Computer</label><select name="computer">${computers.map(p=>`<option value="${p.id}">${p.code} · ${labName(p.lab)}</option>`).join('')}</select></div><div class="field"><label>Related complaint (optional)</label><select name="complaint"><option value="">No linked complaint</option>${complaints.filter(x=>x.assignedTo===currentTechnician()).map(x=>`<option value="${x.id}">#${x.id} · ${x.title}</option>`).join('')}</select></div><div class="field full"><label>Work performed</label><textarea name="work" rows="3" required placeholder="Describe diagnosis, parts changed and test performed"></textarea></div><div class="full form-actions"><button class="btn">Save repair record</button></div></form></div><div class="panel"><div class="panel-head"><h3>Recorded repairs</h3><span class="badge neutral">${get('slm_repairs',[]).length} records</span></div><div class="table-wrap"><table><thead><tr><th>Date</th><th>Computer</th><th>Complaint</th><th>Work performed</th><th>Technician</th></tr></thead><tbody>${get('slm_repairs',[]).map(x=>`<tr><td>${x.date}</td><td>${computerName(x.computer)}</td><td>${x.complaint?'#'+x.complaint:'—'}</td><td>${x.work}</td><td>${x.technician}</td></tr>`).join('')||'<tr><td colspan="5">No repair records yet.</td></tr>'}</tbody></table></div></div>`;
  $('#repairLogForm').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.currentTarget)),repairs=get('slm_repairs',[]);repairs.unshift({id:Date.now(),computer:+d.computer,complaint:+d.complaint||null,work:d.work,technician:currentTechnician(),date:new Date().toLocaleDateString()});save('slm_repairs',repairs);let pc=computers.find(x=>x.id===+d.computer);if(pc)pc.status='WORKING';save('slm_computers',computers);if(d.complaint){let issue=complaints.find(x=>x.id===+d.complaint);if(issue){issue.status='RESOLVED';issue.repairNote=d.work;save('slm_complaints',complaints)}}logActivity(`${currentTechnician()} recorded repair work for ${computerName(d.computer)}.`);notify('Repair record saved',`${computerName(d.computer)} repair details recorded by ${currentTechnician()}.`,['admin','technician','student'],'Maintenance');renderPage()};
 }
};

function updateComputerStatus(id){let pc=computers.find(x=>x.id===id),select=$(`#pcstatus-${id}`);if(!pc||!select)return;pc.status=select.value;pc.note=pc.status==='UNDER_MAINTENANCE'?'Marked for maintenance':pc.status==='NOT_WORKING'?'Marked unavailable':pc.status==='IN_USE'?'Currently allocated':'Ready for use';save('slm_computers',computers);notify('Computer status changed',`${pc.code} in ${labName(pc.lab)} is now ${statusLabel(pc.status)}.`,['admin','technician','student'],'Computer');renderPage()}
function assignComplaint(id){let issue=complaints.find(x=>x.id===id),select=$(`#assign-${id}`);if(!issue||!select)return;if(!select.value){alert('Please select a technician.');return}issue.assignedTo=select.value;if(issue.status==='PENDING')issue.status='IN_PROGRESS';save('slm_complaints',complaints);notify('Complaint assigned',`Ticket #${issue.id} assigned to ${issue.assignedTo}.`,['admin','technician'],'Complaint');notify('Technician assigned',`A technician has been assigned to complaint #${issue.id}.`,['student'],'Complaint');renderPage()}
function updateComplaintStatus(id){let issue=complaints.find(x=>x.id===id),select=$(`#issue-status-${id}`);if(!issue||!select)return;issue.status=select.value;if(issue.status==='RESOLVED'){issue.repairNote=prompt('Enter a short repair note:','Issue checked and resolved')||'Marked resolved'}save('slm_complaints',complaints);notify('Repair status updated',`Complaint #${issue.id} is now ${statusLabel(issue.status)}.`,['admin','technician','student'],'Complaint');renderPage()}

function markNotificationRead(id){let n=notifications.find(x=>x.id===id);if(n&&!n.read.includes(role()))n.read.push(role());save('slm_notifications',notifications);renderPage()}
function markAllNotificationsRead(){notifications.forEach(n=>{if(n.audience.includes(role())&&!n.read.includes(role()))n.read.push(role())});save('slm_notifications',notifications);renderPage()}
function cancelBooking(id){if(!confirm('Cancel this booking?'))return;bookings=bookings.map(b=>b.id===id?{...b,status:'CANCELLED'}:b);save('slm_bookings',bookings);notify('Lab booking cancelled',`Booking #${id} has been cancelled.`,['admin','student','technician'],'Booking');renderPage()}
window.addEventListener('DOMContentLoaded',()=>{themeInit();if($('#loginForm')){let selected='admin';$$('[data-role]').forEach(b=>b.onclick=()=>{selected=b.dataset.role;$$('[data-role]').forEach(x=>x.classList.toggle('selected',x===b))});$('#loginForm').onsubmit=e=>{e.preventDefault();login(selected)}}else if(location.pathname.includes('/admin/')||location.pathname.includes('/student/')||location.pathname.includes('/technician/'))shell()});

