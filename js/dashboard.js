// Close Welcome
function closeWelcome() {
    document.getElementById('welcomeOverlay').classList.add('hidden');
    checkBirthdayToday();
}

// Variabel untuk menyimpan tipe event
let selectedEventType = 'birthday';

function selectEventType(type) {
    selectedEventType = type;
    
    document.getElementById('btnBirthday').classList.remove('active');
    document.getElementById('btnInfo').classList.remove('active');
    
    if (type === 'birthday') {
        document.getElementById('btnBirthday').classList.add('active');
        document.getElementById('photoSelectSection').classList.add('show');
    } else {
        document.getElementById('btnInfo').classList.add('active');
        document.getElementById('photoSelectSection').classList.remove('show');
        clearSelectedPhoto();
    }
}

// Birthday Popup Functions
function showBirthdayPopup(name, date, photoData) {
    const popup = document.getElementById('birthdayPopup');
    const photoDiv = document.getElementById('birthdayPhoto');
    
    document.getElementById('birthdayName').textContent = name;
    document.getElementById('birthdayDate').textContent = date;
    
    if (photoData) {
        photoDiv.innerHTML = `<img src="${photoData}" alt="${name}">`;
    } else {
        photoDiv.innerHTML = '<i class="fas fa-user"></i>';
    }
    
    popup.classList.add('show');
    document.body.classList.add('lightbox-open');
    createConfetti();
}

function closeBirthdayPopup() {
    const popup = document.getElementById('birthdayPopup');
    popup.classList.remove('show');
    document.body.classList.remove('lightbox-open');
    removeConfetti();
}

// Variabel foto
let selectedPhotoData = null;
let selectedPhotoName = '';

// Render grid foto anggota
function renderPhotoGrid() {
    const photoGrid = document.getElementById('photoGrid');
    let html = '';
    
    html += `
        <div class="photo-option" onclick="selectPhoto(null, 'Tidak Pakai Foto', event)">
            <div class="photo-option-img">
                <i class="fas fa-user-slash"></i>
            </div>
            <div class="photo-option-name">Tanpa Foto</div>
        </div>
    `;
    
    anggotaData.forEach(anggota => {
        if (anggota.foto) {
            html += `
                <div class="photo-option" onclick="selectPhoto('${anggota.foto}', '${anggota.nama}', event)">
                    <div class="photo-option-img">
                        <img src="${anggota.foto}" alt="${anggota.nama}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'fas fa-user\'></i>'">
                    </div>
                    <div class="photo-option-name">${anggota.nama}</div>
                </div>
            `;
        } else {
            html += `
                <div class="photo-option" onclick="selectPhoto(null, '${anggota.nama} (tanpa foto)', event)">
                    <div class="photo-option-img">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="photo-option-name">${anggota.nama}</div>
                </div>
            `;
        }
    });
    
    photoGrid.innerHTML = html;
}

function selectPhoto(photoData, name, event) {
    selectedPhotoData = photoData;
    selectedPhotoName = name;
    
    const previewDiv = document.getElementById('selectedPhotoPreview');
    const previewImg = document.getElementById('selectedPhotoImg');
    const previewName = document.getElementById('selectedPhotoName');
    
    if (photoData) {
        previewImg.innerHTML = `<img src="${photoData}" alt="${name}">`;
    } else {
        previewImg.innerHTML = '<i class="fas fa-user"></i>';
    }
    
    previewName.textContent = name;
    previewDiv.style.display = 'flex';
    
    document.querySelectorAll('.photo-option').forEach(opt => opt.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
}

function clearSelectedPhoto() {
    selectedPhotoData = null;
    selectedPhotoName = '';
    document.getElementById('selectedPhotoPreview').style.display = 'none';
    document.querySelectorAll('.photo-option').forEach(opt => opt.classList.remove('selected'));
}

function createConfetti() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffa500', '#ffc0cb'];
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 6 + 2 + 'px';
        confetti.style.height = confetti.style.width;
        document.body.appendChild(confetti);
    }
}

function removeConfetti() {
    const confettis = document.querySelectorAll('.confetti');
    confettis.forEach(c => c.remove());
}

function checkBirthdayToday() {
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    
    const birthdayEvents = eventData.filter(event => {
        const isBirthday = event.title.toLowerCase().includes('ulang tahun') || 
                          event.title.toLowerCase().includes('birthday') ||
                          event.title.toLowerCase().includes('ultah') ||
                          event.title.toLowerCase().includes('happy birthday');
        return isBirthday && event.date === todayStr;
    });
    
    if (birthdayEvents.length > 0) {
        const event = birthdayEvents[0];
        let name = 'Teman Kita';
        
        if (event.title.toLowerCase().includes('adit')) name = 'Adit';
        else if (event.title.toLowerCase().includes('rafa')) name = 'Rafa';
        else if (event.title.toLowerCase().includes('eky')) name = 'Eky';
        else if (event.title.toLowerCase().includes('rina')) name = 'Rina';
        else if (event.title.toLowerCase().includes('harun')) name = 'Harun';
        else if (event.title.toLowerCase().includes('febry')) name = 'Febry';
        else if (event.title.toLowerCase().includes('syam')) name = 'Syam';
        else if (event.title.toLowerCase().includes('annisa')) name = 'Annisa';
        else if (event.title.toLowerCase().includes('dinda')) name = 'Dinda';
        else if (event.title.toLowerCase().includes('fachry')) name = 'Fachry';
        else if (event.title.toLowerCase().includes('m.pares')) name = 'M.pares';
        else if (event.title.toLowerCase().includes('fariz')) name = 'Fariz';
        else if (event.title.toLowerCase().includes('ainun')) name = 'Bu Ainun';
        else if (event.title.toLowerCase().includes('azel')) name = 'Azel';
        else if (event.title.toLowerCase().includes('dzaky')) name = 'Dzaky';
        else if (event.title.toLowerCase().includes('arkan')) name = 'Arkan';
        else if (event.title.toLowerCase().includes('bima')) name = 'Bima';
        else if (event.title.toLowerCase().includes('candra')) name = 'Candra';
        else if (event.title.toLowerCase().includes('ray')) name = 'Ray';
        else if (event.title.toLowerCase().includes('filza')) name = 'Filza';
        else if (event.title.toLowerCase().includes('ulfah')) name = 'Ulfah';
        else if (event.title.toLowerCase().includes('queen')) name = 'Queen';
        else if (event.title.toLowerCase().includes('shiren')) name = 'Shiren';
        else if (event.title.toLowerCase().includes('romi')) name = 'Romi';
        else if (event.title.toLowerCase().includes('jefri')) name = 'Jefri';
        else if (event.title.toLowerCase().includes('rasya')) name = 'Rasya';
        else if (event.title.toLowerCase().includes('syafiq')) name = 'Syafiq';
        
        const eventDate = new Date(event.date);
        const formattedDate = `${eventDate.getDate()} ${months[eventDate.getMonth()]} ${eventDate.getFullYear()}`;
        const photoData = event.photo || null;
        
        setTimeout(() => {
            showBirthdayPopup(name, formattedDate, photoData);
        }, 1000);
    }
}

// Data Struktur
const strukturData = [
    { icon: 'fas fa-heart', role: 'wali', title: 'Wali Kelas', name: 'Bu Ainun', foto: 'images/walikelas.jpeg' },
    { icon: 'fas fa-crown', role: 'ketua', title: 'Ketua Kelas', name: 'Muhammad Febry Afandi', foto: 'images/ketua.jpeg' },
    { icon: 'fas fa-star', role: 'wakil', title: 'Wakil Ketua', name: 'Mhd. Syam Ahza Tarigan', foto: 'images/wakil.jpeg' },
    { icon: 'fas fa-pen', role: 'sekretaris', title: 'Sekretaris', name: 'Annisa Zhahira Rahmi', foto: 'images/sekretaris.jpeg' },
    { icon: 'fas fa-wallet', role: 'bendahara', title: 'Bendahara', name: 'Dinda Khayla Az-zahra', foto: 'images/bendahara.jpeg' },
    { icon: 'fas fa-heartbeat', role: 'kesehatan', title: 'Kesehatan', name: 'Stevina Mieliani Br. Siaahan', foto: 'images/kesehatan.jpeg' }
];

// Lightbox functions
function openLightbox(imageSrc, name, title, icon, role) {
    if (!imageSrc) {
        alert('Foto tidak tersedia');
        return;
    }
    
    const lightbox = document.getElementById('lightbox');
    const lightboxRolePhoto = document.getElementById('lightboxRolePhoto');
    const lightboxRoleTitle = document.getElementById('lightboxRoleTitle');
    const lightboxName = document.getElementById('lightboxName');
    
    let fotoHtml = '';
    if (imageSrc) {
        fotoHtml = `<img src="${imageSrc}" alt="${name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'${icon}\'></i>'">`;
    }
    
    lightboxRolePhoto.className = `role-photo ${role}`;
    lightboxRolePhoto.innerHTML = fotoHtml + `<i class="${icon}" style="${imageSrc ? 'display: none;' : ''}"></i>`;
    lightboxRoleTitle.textContent = title;
    lightboxName.textContent = name;
    
    lightbox.classList.add('show');
    document.body.classList.add('lightbox-open');
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('show');
    document.body.classList.remove('lightbox-open');
}

function openLightboxAnggota(imageSrc, name, badge) {
    if (!imageSrc) {
        alert('Foto tidak tersedia');
        return;
    }
    
    const lightbox = document.getElementById('lightboxAnggota');
    const lightboxFoto = document.getElementById('lightboxAnggotaFoto');
    const lightboxNama = document.getElementById('lightboxAnggotaNama');
    const lightboxBadge = document.getElementById('lightboxAnggotaBadge');
    
    let fotoHtml = '';
    if (imageSrc) {
        fotoHtml = `<img src="${imageSrc}" alt="${name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'fas fa-user-graduate\'></i>'">`;
    }
    
    lightboxFoto.innerHTML = fotoHtml + `<i class="fas fa-user-graduate" style="${imageSrc ? 'display: none;' : ''}"></i>`;
    lightboxNama.textContent = name;
    lightboxBadge.textContent = badge;
    
    lightbox.classList.add('show');
    document.body.classList.add('lightbox-open');
}

function closeLightboxAnggota() {
    const lightbox = document.getElementById('lightboxAnggota');
    lightbox.classList.remove('show');
    document.body.classList.remove('lightbox-open');
}

function openLightboxEvent(date, events) {
    const lightbox = document.getElementById('lightboxEvent');
    const lightboxDate = document.getElementById('lightboxEventDate');
    const lightboxList = document.getElementById('lightboxEventList');
    
    const eventDate = new Date(date);
    const formattedDate = `${eventDate.getDate()} ${months[eventDate.getMonth()]} ${eventDate.getFullYear()}`;
    lightboxDate.textContent = formattedDate;
    
    let eventsHtml = '';
    events.forEach(event => {
        eventsHtml += `
            <div class="lightbox-event-item">
                <div class="lightbox-event-title">${event.title}</div>
                <div class="lightbox-event-desc">${event.description}</div>
                <span class="lightbox-event-type">${event.type}</span>
            </div>
        `;
    });
    
    lightboxList.innerHTML = eventsHtml;
    lightbox.classList.add('show');
    document.body.classList.add('lightbox-open');
}

function closeLightboxEvent() {
    const lightbox = document.getElementById('lightboxEvent');
    lightbox.classList.remove('show');
    document.body.classList.remove('lightbox-open');
}

function openLightboxAddEvent(date) {
    const lightbox = document.getElementById('lightboxAddEvent');
    const addEventDate = document.getElementById('addEventDate');
    
    const eventDate = new Date(date);
    const formattedDate = `${eventDate.getDate()} ${months[eventDate.getMonth()]} ${eventDate.getFullYear()}`;
    addEventDate.textContent = formattedDate;
    
    lightbox.dataset.selectedDate = date;
    
    document.getElementById('addEventTitle').value = '';
    document.getElementById('addEventDesc').value = '';
    clearSelectedPhoto();
    
    selectedEventType = 'birthday';
    document.getElementById('btnBirthday').classList.add('active');
    document.getElementById('btnInfo').classList.remove('active');
    document.getElementById('photoSelectSection').classList.add('show');
    
    lightbox.classList.add('show');
    document.body.classList.add('lightbox-open');
}

function closeLightboxAddEvent() {
    const lightbox = document.getElementById('lightboxAddEvent');
    lightbox.classList.remove('show');
    document.body.classList.remove('lightbox-open');
}

function saveEventFromLightbox() {
    const lightbox = document.getElementById('lightboxAddEvent');
    const selectedDate = lightbox.dataset.selectedDate;
    const title = document.getElementById('addEventTitle').value;
    const desc = document.getElementById('addEventDesc').value;
    
    if (!title || !desc) {
        alert('Nama event dan deskripsi harus diisi!');
        return;
    }
    
    const newEvent = {
        id: Date.now() + Math.random().toString(36).substr(2, 9),
        date: selectedDate,
        title: title,
        description: desc,
        type: selectedEventType === 'birthday' ? 'holiday' : 'school'
    };
    
    if (selectedEventType === 'birthday' && selectedPhotoData) {
        newEvent.photo = selectedPhotoData;
    }
    
    eventData.push(newEvent);
    saveEvents();
    renderCalendar();
    closeLightboxAddEvent();
    alert('Event berhasil ditambahkan!');
}

// ===== TUGAS PR FUNCTIONS =====
const PR_STORAGE_KEY = 'xrpl2_pr_sederhana';
let prData = loadPR();

function loadPR() {
    try {
        const savedPR = localStorage.getItem(PR_STORAGE_KEY);
        if (savedPR) {
            return JSON.parse(savedPR);
        }
    } catch (error) {
        console.error('Gagal memuat PR:', error);
    }
    return [];
}

function savePR() {
    try {
        localStorage.setItem(PR_STORAGE_KEY, JSON.stringify(prData));
        console.log('PR berhasil disimpan:', prData.length);
        updateAllPRDisplays();
    } catch (error) {
        console.error('Gagal menyimpan PR:', error);
    }
}

let currentPRDay = 'senin';

function openLightboxTambahPR() {
    document.getElementById('lightboxTambahPR').classList.add('show');
    document.body.classList.add('lightbox-open');
}

function closeLightboxTambahPR() {
    document.getElementById('lightboxTambahPR').classList.remove('show');
    document.body.classList.remove('lightbox-open');
}

function simpanPR() {
    const hari = document.getElementById('prHari').value;
    const mapel = document.getElementById('prMapel').value;
    const deskripsi = document.getElementById('prDeskripsi').value;
    
    if (!deskripsi) {
        alert('Deskripsi PR harus diisi!');
        return;
    }
    
    const newPR = {
        id: Date.now() + Math.random().toString(36).substr(2, 9),
        hari: hari,
        mapel: mapel,
        deskripsi: deskripsi
    };
    
    prData.push(newPR);
    savePR();
    closeLightboxTambahPR();
    
    // Reset form
    document.getElementById('prDeskripsi').value = '';
}

function hapusPR(id) {
    if (confirm('Hapus PR ini?')) {
        prData = prData.filter(pr => pr.id !== id);
        savePR();
    }
}

function updateAllPRDisplays() {
    // Update dashboard (PR hari ini)
    const currentDay = getCurrentDay().toLowerCase();
    updateTodayPR(currentDay);
    
    // Update counts di semua hari
    updatePRCounts();
    
    // Update daftar PR berdasarkan hari yang sedang aktif
    updatePRDayList(currentPRDay);
}

function updateTodayPR(day) {
    const container = document.getElementById('todayPR');
    const badge = document.getElementById('prCountBadge');
    const totalCount = document.getElementById('prTotalCount');
    const noPRMessage = document.getElementById('noPRMessage');
    const dayNameSpan = document.getElementById('prDayName');
    
    // Update nama hari
    const dayNames = {
        senin: 'Senin', selasa: 'Selasa', rabu: 'Rabu', 
        kamis: 'Kamis', jumat: 'Jumat', sabtu: 'Sabtu', minggu: 'Minggu'
    };
    dayNameSpan.textContent = `(${dayNames[day] || 'Senin'})`;
    
    const todayPR = prData.filter(pr => pr.hari === day);
    
    badge.textContent = todayPR.length;
    totalCount.textContent = todayPR.length;
    
    if (todayPR.length === 0) {
        container.innerHTML = '';
        noPRMessage.style.display = 'block';
    } else {
        noPRMessage.style.display = 'none';
        let html = '';
        todayPR.forEach(pr => {
            html += `
                <div class="pr-item">
                    <div class="pr-icon"><i class="fas fa-book"></i></div>
                    <div class="pr-content">
                        <div class="pr-mapel">${pr.mapel}</div>
                        <div class="pr-desc">${pr.deskripsi}</div>
                    </div>
                    <button class="pr-delete" onclick="hapusPR('${pr.id}')" title="Hapus PR">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
        });
        container.innerHTML = html;
    }
}

function updatePRCounts() {
    const days = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
    
    days.forEach(day => {
        const count = prData.filter(pr => pr.hari === day).length;
        const element = document.getElementById(`count-${day}`);
        if (element) element.textContent = count;
    });
}

function showPRDay(day, element) {
    currentPRDay = day;
    
    // Update active class
    document.querySelectorAll('.pr-day-card').forEach(card => {
        card.classList.remove('active');
    });
    element.classList.add('active');
    
    updatePRDayList(day);
}

function updatePRDayList(day) {
    const container = document.getElementById('prDayList');
    const title = document.getElementById('prDayTitle');
    const countBadge = document.getElementById('prDayCount');
    
    const dayNames = {
        senin: 'Senin', selasa: 'Selasa', rabu: 'Rabu', 
        kamis: 'Kamis', jumat: 'Jumat', sabtu: 'Sabtu'
    };
    
    title.textContent = `PR Hari ${dayNames[day]}`;
    
    const dayPR = prData.filter(pr => pr.hari === day);
    countBadge.textContent = dayPR.length;
    
    if (dayPR.length === 0) {
        container.innerHTML = '<div class="pr-empty">📝 Tidak ada PR untuk hari ini</div>';
        return;
    }
    
    let html = '';
    dayPR.forEach(pr => {
        html += `
            <div class="pr-item">
                <div class="pr-icon"><i class="fas fa-book"></i></div>
                <div class="pr-content">
                    <div class="pr-mapel">${pr.mapel}</div>
                    <div class="pr-desc">${pr.deskripsi}</div>
                </div>
                <button class="pr-delete" onclick="hapusPR('${pr.id}')" title="Hapus PR">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLightbox();
        closeLightboxAnggota();
        closeLightboxEvent();
        closeLightboxAddEvent();
        closeBirthdayPopup();
        closeLightboxTambahPR();
    }
});

// Data Roster
const rosterData = {
    senin: [
        { sesi: 1, mapel: 'Upacara' },
        { sesi: 2, mapel: 'B. Inggris' },
        { sesi: 3, mapel: 'B. Indo' },
        { sesi: 4, mapel: 'Algoritma' },
        { sesi: 5, mapel: 'Pipads' },
        { sesi: 6, mapel: 'IT Software' }
    ],
    selasa: [
        { sesi: 1, mapel: 'IT Website' },
        { sesi: 2, mapel: 'Matematika' },
        { sesi: 3, mapel: 'PKN' },
        { sesi: 4, mapel: 'Informatika' }
    ],
    rabu: [
        { sesi: 1, mapel: 'Sejarah' },
        { sesi: 2, mapel: 'Agama' },
        { sesi: 3, mapel: 'Pipads' },
        { sesi: 4, mapel: 'PJOK' }
    ],
    kamis: [
        { sesi: 1, mapel: 'Pipads' },
        { sesi: 2, mapel: 'B. Indo' },
        { sesi: 3, mapel: 'PJOK' },
        { sesi: 4, mapel: 'IT Software' },
        { sesi: 5, mapel: 'Matematika' },
        { sesi: 6, mapel: 'Seni Budaya' },
        { sesi: 7, mapel: 'IT Website' }
    ],
    jumat: [
        { sesi: 1, mapel: 'Dhuha' },
        { sesi: 2, mapel: 'Agama' },
        { sesi: 3, mapel: 'B. Indo' },
        { sesi: 4, mapel: 'Informatika' },
        { sesi: 5, mapel: 'IT Software' },
        { sesi: 6, mapel: 'Seni Budaya' },
        { sesi: 7, mapel: 'B. Indo' }
    ],
    sabtu: [
        { sesi: 1, mapel: 'Algoritma' },
        { sesi: 2, mapel: 'APK Perkantoran' },
        { sesi: 3, mapel: 'Informatika' },
        { sesi: 4, mapel: 'B. Inggris' }
    ]
};

// Data Anggota dengan Foto
const anggotaData = [
    { nama: 'Muhammad Febry Afandi', badge: 'Ketua', foto: 'images/ketua.jpeg' },
    { nama: 'Mhd. Syam Ahza Tarigan', badge: 'Wakil', foto: 'images/wakil.jpeg' },
    { nama: 'Annisa Zhahira Rahmi', badge: 'Sekretaris', foto: 'images/sekretaris.jpeg' },
    { nama: 'Dinda Khayla Az-zahra', badge: 'Bendahara', foto: 'images/bendahara.jpeg' },
    { nama: 'Stevina Mieliani Br. Siaahan', badge: 'Kesehatan', foto: 'images/kesehatan.jpeg' },
    { nama: 'Arkan Farras Anis Laowe', badge: 'Anggota', foto: 'images/arkan.jpeg' },
    { nama: 'Azel Arya Areska', badge: 'Anggota', foto: 'images/azel.jpeg' },
    { nama: 'Bimantara', badge: 'Anggota', foto: 'images/bimantara.jpeg' },
    { nama: 'Chandra Wijaya', badge: 'Anggota', foto: 'images/chandra.jpeg' },
    { nama: 'Dzaky Al-farizi Karim', badge: 'Anggota', foto: 'images/dzaky.jpeg' },
    { nama: 'Fachry Nabil Putra', badge: 'Anggota', foto: 'images/fachry.jpeg' },
    { nama: 'Fariz Fattah Siregar', badge: 'Anggota', foto: 'images/fariz.jpeg' },
    { nama: 'Harun Yahya Al-farisi Seregar', badge: 'Anggota', foto: 'images/harun.jpeg' },
    { nama: 'Jefri Nuzulul Pratama', badge: 'Anggota', foto: 'images/jefri.jpeg' },
    { nama: 'Mhd. Rafqi Al-gibran Ginting', badge: 'Anggota', foto: 'images/rafqi.jpeg' },
    { nama: 'Muhammad Aditya Harahap', badge: 'Anggota', foto: 'images/aditya.jpeg' },
    { nama: 'Muhammad Faris', badge: 'Anggota', foto: 'images/faris.jpeg' },
    { nama: 'Mulya Rafanda', badge: 'Anggota', foto: 'images/mulya.jpeg' },
    { nama: 'Queensya Apriandini', badge: 'Anggota', foto: 'images/queensya.jpeg' },
    { nama: 'Rasya Yudha', badge: 'Anggota', foto: 'images/rasya.jpeg' },
    { nama: 'Ray Andhika Thama Siregar', badge: 'Anggota', foto: 'images/ray.jpeg' },
    { nama: 'Romi Feriando Siregar', badge: 'Anggota', foto: 'images/romi.jpeg' },
    { nama: 'Shiren Rianty Syafura', badge: 'Anggota', foto: 'images/shiren.jpeg' },
    { nama: 'Syafiq Rahmany', badge: 'Anggota', foto: 'images/syafiq.jpeg' },
    { nama: 'Syauqina Filza Wienly Hadi', badge: 'Anggota', foto: 'images/syauqina.jpeg' },
    { nama: 'Ulfah Rahimah Hakim', badge: 'Anggota', foto: 'images/ulfah.jpeg' }
];

// Data Piket
const piketData = {
    senin: ['Queen', 'Shiren', 'M.Faris', 'Fariz Fattah', 'Mulya'],
    selasa: ['Zira', 'Rasya', 'Fahri', 'Arkan', 'Jefri'],
    rabu: ['Filza', 'Harun', 'Syafiq', 'Ray'],
    kamis: ['Stevina', 'Bima', 'Azel', 'Chandra'],
    jumat: ['Dinda', 'Syam', 'Dzaky', 'Aditya'],
    sabtu: ['Ulfah', 'Romi', 'Febry', 'Eky']
};

// Data Mapel
const mapelData = [
    'Agama', 'PJOK', 'Matematika', 'B. Indonesia', 'B. Inggris', 
    'Sejarah', 'PKN', 'Seni Budaya', 'IT Software', 'IT Website',
    'APK Perkantoran', 'Informatika', 'Algoritma', 'PIPADS'
];

// ===== FITUR LOCALSTORAGE UNTUK EVENT =====
const EVENTS_STORAGE_KEY = 'xrpl2_events';
let eventData = loadEvents();

function loadEvents() {
    try {
        const savedEvents = localStorage.getItem(EVENTS_STORAGE_KEY);
        if (savedEvents) {
            return JSON.parse(savedEvents);
        }
    } catch (error) {
        console.error('Gagal memuat event:', error);
    }
    return [];
}

function saveEvents() {
    try {
        localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(eventData));
        console.log('Event berhasil disimpan:', eventData.length);
    } catch (error) {
        console.error('Gagal menyimpan event:', error);
    }
}

// Helper functions
const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

function getCurrentDay() {
    return days[new Date().getDay()];
}

function updateDateTime() {
    const now = new Date();
    const dayName = days[now.getDay()];
    const date = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    
    const dateElement = document.querySelector('#currentDate span');
    if (dateElement) {
        dateElement.innerHTML = `${dayName}, ${date} ${month} ${year}`;
    }
    
    const hour = now.getHours();
    let greeting = hour < 12 ? '✨ Selamat Pagi' : hour < 15 ? '☀️ Selamat Siang' : '🌙 Selamat Sore';
    const greetingElement = document.getElementById('greeting');
    if (greetingElement) {
        greetingElement.innerHTML = greeting + ', X RPL 2!';
    }
    
    const dayBadge = document.getElementById('dayBadge');
    if (dayBadge) dayBadge.innerHTML = dayName;
    
    const piketDayBadge = document.getElementById('piketDayBadge');
    if (piketDayBadge) piketDayBadge.innerHTML = dayName;
}

function renderTodayRoster() {
    const day = getCurrentDay().toLowerCase();
    const roster = rosterData[day] || rosterData.senin;
    let html = '';
    roster.forEach(item => {
        html += `<div class="roster-item">
            <div class="roster-number">${item.sesi}</div>
            <div class="roster-mapel">${item.mapel}</div>
        </div>`;
    });
    const todayRoster = document.getElementById('todayRoster');
    if (todayRoster) todayRoster.innerHTML = html;
}

function renderRoster(day) {
    const roster = rosterData[day];
    if (!roster) return;
    
    const container = document.getElementById('rosterContainer');
    const dayTitle = document.getElementById('dayTitle');
    const totalSesi = document.getElementById('totalSesi');
    const totalSesiInfo = document.getElementById('totalSesiInfo');
    
    const dayNames = {
        senin: 'Senin', selasa: 'Selasa', rabu: 'Rabu', 
        kamis: 'Kamis', jumat: 'Jumat', sabtu: 'Sabtu'
    };
    
    if (dayTitle) dayTitle.innerHTML = `📅 Roster ${dayNames[day]}`;
    if (totalSesi) totalSesi.innerHTML = `${roster.length} Sesi`;
    if (totalSesiInfo) totalSesiInfo.innerHTML = `${roster.length} Sesi Pelajaran`;
    
    let html = '';
    roster.forEach(item => {
        html += `<div class="roster-row">
            <div class="roster-number">${item.sesi}</div>
            <div class="roster-mapel">${item.mapel}</div>
        </div>`;
    });
    
    if (container) container.innerHTML = html;
}

function showDay(day, element) {
    document.querySelectorAll('.day-btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    renderRoster(day);
}

function renderStruktur() {
    let miniHtml = '';
    strukturData.forEach(item => {
        let fotoHtml = item.foto ? `<img src="${item.foto}" alt="${item.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'${item.icon}\'></i>'">` : '';
        
        miniHtml += `<div class="struktur-item">
            <div class="role-photo ${item.role}">
                ${fotoHtml}
                <i class="${item.icon}" style="${item.foto ? 'display: none;' : ''}"></i>
            </div>
            <div class="role-detail">
                <span class="role-title">${item.title}</span>
                <span class="role-name">${item.name}</span>
            </div>
        </div>`;
    });
    const strukturMini = document.getElementById('strukturMini');
    if (strukturMini) strukturMini.innerHTML = miniHtml;

    if (strukturData.length >= 6) {
        const [wali, ketua, wakil, sekretaris, bendahara, kesehatan] = strukturData;

        const hierarkiHtml = `
            <div class="level-1">
                <div class="position" onclick="openLightbox('${wali.foto}', '${wali.name}', '${wali.title}', '${wali.icon}', '${wali.role}')">
                    <div class="role-photo ${wali.role}">
                        ${wali.foto ? `<img src="${wali.foto}" alt="${wali.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'${wali.icon}\'></i>'">` : ''}
                        <i class="${wali.icon}" style="${wali.foto ? 'display: none;' : ''}"></i>
                    </div>
                    <span class="role-title">${wali.title}</span>
                    <span class="role-name">${wali.name}</span>
                </div>
            </div>
            <div class="level-2">
                <div class="position" onclick="openLightbox('${ketua.foto}', '${ketua.name}', '${ketua.title}', '${ketua.icon}', '${ketua.role}')">
                    <div class="role-photo ${ketua.role}">
                        ${ketua.foto ? `<img src="${ketua.foto}" alt="${ketua.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'${ketua.icon}\'></i>'">` : ''}
                        <i class="${ketua.icon}" style="${ketua.foto ? 'display: none;' : ''}"></i>
                    </div>
                    <span class="role-title">${ketua.title}</span>
                    <span class="role-name">${ketua.name}</span>
                </div>
                <div class="position" onclick="openLightbox('${wakil.foto}', '${wakil.name}', '${wakil.title}', '${wakil.icon}', '${wakil.role}')">
                    <div class="role-photo ${wakil.role}">
                        ${wakil.foto ? `<img src="${wakil.foto}" alt="${wakil.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'${wakil.icon}\'></i>'">` : ''}
                        <i class="${wakil.icon}" style="${wakil.foto ? 'display: none;' : ''}"></i>
                    </div>
                    <span class="role-title">${wakil.title}</span>
                    <span class="role-name">${wakil.name}</span>
                </div>
            </div>
            <div class="level-3">
                <div class="position" onclick="openLightbox('${sekretaris.foto}', '${sekretaris.name}', '${sekretaris.title}', '${sekretaris.icon}', '${sekretaris.role}')">
                    <div class="role-photo ${sekretaris.role}">
                        ${sekretaris.foto ? `<img src="${sekretaris.foto}" alt="${sekretaris.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'${sekretaris.icon}\'></i>'">` : ''}
                        <i class="${sekretaris.icon}" style="${sekretaris.foto ? 'display: none;' : ''}"></i>
                    </div>
                    <span class="role-title">${sekretaris.title}</span>
                    <span class="role-name">${sekretaris.name}</span>
                </div>
                <div class="position" onclick="openLightbox('${bendahara.foto}', '${bendahara.name}', '${bendahara.title}', '${bendahara.icon}', '${bendahara.role}')">
                    <div class="role-photo ${bendahara.role}">
                        ${bendahara.foto ? `<img src="${bendahara.foto}" alt="${bendahara.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'${bendahara.icon}\'></i>'">` : ''}
                        <i class="${bendahara.icon}" style="${bendahara.foto ? 'display: none;' : ''}"></i>
                    </div>
                    <span class="role-title">${bendahara.title}</span>
                    <span class="role-name">${bendahara.name}</span>
                </div>
                <div class="position" onclick="openLightbox('${kesehatan.foto}', '${kesehatan.name}', '${kesehatan.title}', '${kesehatan.icon}', '${kesehatan.role}')">
                    <div class="role-photo ${kesehatan.role}">
                        ${kesehatan.foto ? `<img src="${kesehatan.foto}" alt="${kesehatan.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'${kesehatan.icon}\'></i>'">` : ''}
                        <i class="${kesehatan.icon}" style="${kesehatan.foto ? 'display: none;' : ''}"></i>
                    </div>
                    <span class="role-title">${kesehatan.title}</span>
                    <span class="role-name">${kesehatan.name}</span>
                </div>
            </div>
        `;
        const strukturHierarki = document.getElementById('strukturHierarki');
        if (strukturHierarki) strukturHierarki.innerHTML = hierarkiHtml;
    }
}

function renderPiket() {
    const currentDay = getCurrentDay().toLowerCase();
    
    let fullHtml = `
        <div class="piket-row">
            <div class="piket-col">
                <div class="piket-card-simple ${currentDay === 'senin' ? 'today' : ''}">
                    <div class="piket-day-header">Senin</div>
                    <div class="piket-names">
                        ${piketData.senin.map(name => `<div class="piket-name-item">${name}</div>`).join('')}
                    </div>
                </div>
            </div>
            <div class="piket-col">
                <div class="piket-card-simple ${currentDay === 'selasa' ? 'today' : ''}">
                    <div class="piket-day-header">Selasa</div>
                    <div class="piket-names">
                        ${piketData.selasa.map(name => `<div class="piket-name-item">${name}</div>`).join('')}
                    </div>
                </div>
            </div>
            <div class="piket-col">
                <div class="piket-card-simple ${currentDay === 'rabu' ? 'today' : ''}">
                    <div class="piket-day-header">Rabu</div>
                    <div class="piket-names">
                        ${piketData.rabu.map(name => `<div class="piket-name-item">${name}</div>`).join('')}
                    </div>
                </div>
            </div>
        </div>
        <div class="piket-row">
            <div class="piket-col">
                <div class="piket-card-simple ${currentDay === 'kamis' ? 'today' : ''}">
                    <div class="piket-day-header">Kamis</div>
                    <div class="piket-names">
                        ${piketData.kamis.map(name => `<div class="piket-name-item">${name}</div>`).join('')}
                    </div>
                </div>
            </div>
            <div class="piket-col">
                <div class="piket-card-simple ${currentDay === 'jumat' ? 'today' : ''}">
                    <div class="piket-day-header">Jumat</div>
                    <div class="piket-names">
                        ${piketData.jumat.map(name => `<div class="piket-name-item">${name}</div>`).join('')}
                    </div>
                </div>
            </div>
            <div class="piket-col">
                <div class="piket-card-simple ${currentDay === 'sabtu' ? 'today' : ''}">
                    <div class="piket-day-header">Sabtu</div>
                    <div class="piket-names">
                        ${piketData.sabtu.map(name => `<div class="piket-name-item">${name}</div>`).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const fullPiket = document.getElementById('fullPiket');
    if (fullPiket) fullPiket.innerHTML = fullHtml;
    
    const todayPiket = piketData[currentDay] || piketData.senin;
    const todayHtml = `<div class="piket-card-simple today">
        <div class="piket-names">
            ${todayPiket.map(name => `<div class="piket-name-item">${name}</div>`).join('')}
        </div>
    </div>`;
    const todayPiketElement = document.getElementById('todayPiket');
    if (todayPiketElement) todayPiketElement.innerHTML = todayHtml;
}

function renderAnggota() {
    let html = '';
    anggotaData.forEach(s => {
        let fotoHtml = s.foto ? `<img src="${s.foto}" alt="${s.nama}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\'fas fa-user-graduate\'></i>'">` : '';
        
        html += `<div class="anggota-card" onclick="openLightboxAnggota('${s.foto}', '${s.nama}', '${s.badge}')">
            <div class="anggota-foto">
                ${fotoHtml}
                <i class="fas fa-user-graduate" style="${s.foto ? 'display: none;' : ''}"></i>
            </div>
            <div class="anggota-info">
                <div class="anggota-nama">${s.nama}</div>
            </div>
            <div class="anggota-badge">${s.badge}</div>
        </div>`;
    });
    const anggotaList = document.getElementById('anggotaList');
    if (anggotaList) anggotaList.innerHTML = html;
}

function renderMapel() {
    let html = '';
    mapelData.forEach(m => {
        html += `<div class="mapel-item">
            <div class="mapel-icon"><i class="fas fa-book"></i></div>
            ${m}
        </div>`;
    });
    const mapelList = document.getElementById('mapelList');
    if (mapelList) mapelList.innerHTML = html;
}

function deleteEvent(eventId) {
    if (confirm('Apakah Anda yakin ingin menghapus event ini?')) {
        eventData = eventData.filter(event => event.id !== eventId);
        saveEvents();
        renderCalendar();
        closeLightboxEvent();
    }
}

function renderRecentEvents() {
    const recentEventsList = document.getElementById('recentEventsList');
    const currentMonthName = document.getElementById('currentMonthName');
    
    if (currentMonthName) {
        currentMonthName.textContent = months[currentMonth] + ' ' + currentYear;
    }
    
    const monthEvents = eventData.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear;
    });
    
    if (!recentEventsList) return;
    
    if (monthEvents.length === 0) {
        recentEventsList.innerHTML = '<div style="text-align: center; color: var(--gray-light); padding: 20px;">Tidak ada event di bulan ini</div>';
        return;
    }
    
    const sortedEvents = [...monthEvents].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    let html = '';
    sortedEvents.forEach(event => {
        const eventDate = new Date(event.date);
        const formattedDate = `${eventDate.getDate()} ${months[eventDate.getMonth()]}`;
        
        html += `
            <div class="recent-event-item">
                <div class="recent-event-info">
                    <div class="recent-event-badge ${event.type}"></div>
                    <span class="recent-event-text">${event.title} - ${event.description}</span>
                    <span class="recent-event-date">${formattedDate}</span>
                </div>
                <button class="delete-single-event" onclick="deleteEvent('${event.id}')" title="Hapus event">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    });
    
    recentEventsList.innerHTML = html;
}

function renderCalendar() {
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const currentMonthYear = document.getElementById('currentMonthYear');
    if (currentMonthYear) {
        currentMonthYear.innerHTML = `${monthNames[currentMonth]} ${currentYear}`;
    }
    
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    let startDay = firstDay === 0 ? 6 : firstDay - 1;
    
    let calendarHtml = '';
    
    for (let i = 0; i < startDay; i++) {
        calendarHtml += '<div class="calendar-day empty"></div>';
    }
    
    const today = new Date();
    const todayDate = today.getDate();
    const todayMonth = today.getMonth();
    const todayYear = today.getFullYear();
    
    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const dayEvents = eventData.filter(e => e.date === dateStr);
        
        let dayClass = 'calendar-day';
        if (todayDate === d && todayMonth === currentMonth && todayYear === currentYear) {
            dayClass += ' today';
        }
        if (dayEvents.length > 0) {
            dayClass += ' has-event';
        }
        
        let eventInlineHtml = '';
        if (dayEvents.length > 0) {
            eventInlineHtml = '<div class="event-list-inline">';
            dayEvents.forEach((event, index) => {
                if (index < 2) {
                    eventInlineHtml += `<div class="event-item-inline ${event.type}" title="${event.title} - ${event.description}">${event.title.substring(0, 6)}${event.title.length > 6 ? '...' : ''}</div>`;
                }
            });
            if (dayEvents.length > 2) {
                eventInlineHtml += `<div class="event-item-inline" style="background: #64748b;" title="${dayEvents.length - 2} event lainnya">+${dayEvents.length - 2}</div>`;
            }
            eventInlineHtml += '</div>';
        }
        
        let tooltip = '';
        if (dayEvents.length > 0) {
            tooltip = '<div class="event-tooltip">';
            dayEvents.forEach(event => {
                tooltip += `${event.title} (${event.description})<br>`;
            });
            tooltip += '</div>';
        }
        
        let dayOnClick = '';
        if (dayEvents.length > 0) {
            dayOnClick = `onclick="openLightboxEvent('${dateStr}', ${JSON.stringify(dayEvents).replace(/"/g, '&quot;')})"`;
        } else {
            dayOnClick = `onclick="openLightboxAddEvent('${dateStr}')"`;
        }
        
        calendarHtml += `
            <div class="${dayClass}" ${dayOnClick}>
                ${tooltip}
                <span class="day-number">${d}</span>
                ${eventInlineHtml}
            </div>
        `;
    }
    
    const calendarDays = document.getElementById('calendarDays');
    if (calendarDays) {
        calendarDays.innerHTML = calendarHtml;
    }
    renderRecentEvents();
}

function changeMonth(direction) {
    currentMonth += direction;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
}

function showSection(sectionId, element) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const targetSection = document.getElementById(sectionId);
    if (targetSection) targetSection.classList.add('active');
    
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    element.classList.add('active');
    
    if (sectionId === 'kalender') {
        renderCalendar();
    } else if (sectionId === 'pr') {
        const firstDayCard = document.querySelector('.pr-day-card');
        if (firstDayCard) {
            showPRDay('senin', firstDayCard);
        }
        updatePRCounts();
    }
}

window.onload = () => {
    updateDateTime();
    renderTodayRoster();
    renderRoster('senin');
    renderStruktur();
    renderPiket();
    renderAnggota();
    renderMapel();
    renderCalendar();
    renderPhotoGrid();
    
    // Inisialisasi PR
    const currentDay = getCurrentDay().toLowerCase();
    updateTodayPR(currentDay);
    updatePRCounts();
    
    // Set default ke hari Senin
    const firstDayCard = document.querySelector('.pr-day-card');
    if (firstDayCard) {
        showPRDay('senin', firstDayCard);
    }
    
    setInterval(updateDateTime, 60000);
    
    console.log('Events dimuat:', eventData.length);
    console.log('PR dimuat:', prData.length);

};
