// ---------- SAMPLE DATA (asli data baad me database se aayega) ----------
    const faculty = [ // Faculty ki list: har item ek object hai
      { name: "Dr. Ramesh Kumar", dept: "Computer Science", room: "Room 304, Block A", table: "Table 12" }, // Faculty 1 (sample data)
      { name: "Dr. Neha Sharma", dept: "Electronics", room: "Room 210, Block B", table: "Table 5" }, // Faculty 2
      { name: "Prof. Amit Verma", dept: "Mechanical", room: "Room 101, Block C", table: "Table 3" }, // Faculty 3
      { name: "Dr. Pooja Singh", dept: "Business School", room: "Room 405, Block D", table: "Table 8" } // Faculty 4
    ]; // Faculty list khatam

    const events = [ // Events ki list
      { id: 1, title: "Hack GU 2026", type: "Hackathon", date: "2026-12-10", time: "10:00 AM", venue: "Auditorium", how: "Register in app, team of 3-4" }, // Event 1
      { id: 2, title: "Tech Quiz Night", type: "Quiz", date: "2026-12-05", time: "5:00 PM", venue: "Seminar Hall 2", how: "Register in app, solo entry" }, // Event 2
      { id: 3, title: "AI in Industry Talk", type: "Guest Talk", date: "2026-12-08", time: "11:30 AM", venue: "Block B, Hall 1", how: "Free entry, register to get seat" } // Event 3
    ]; // Events list khatam

    const clubs = [ // Clubs ki list
      { name: "Coding Club", about: "Competitive coding and open source.", audition: "2026-12-15", criteria: "Basic programming knowledge", apply: "Fill the form in app and attend the test" }, // Club 1
      { name: "Dance Society", about: "Western and classical dance performances.", audition: "2026-12-12", criteria: "Any year, any department", apply: "Come to the audition room with a 1-min piece" }, // Club 2
      { name: "Robotics Club", about: "Build bots and join national contests.", audition: "2026-12-20", criteria: "Interest in electronics", apply: "Register and bring a project idea" } // Club 3
    ]; // Clubs list khatam

    // ---------- APP STATE (jo cheezein badalti rehti hain) ----------
    let currentTab = "events"; // Abhi kaun sa tab khula hai
    let isAdmin = false; // Admin login hua ya nahi
    let currentEventId = null; // Registration ke liye kaun sa event chuna hai
    let notifCount = 0; // Notification badge ka number
    const registrations = []; // Jo students register karenge unki list

    // ---------- IDs, EXPIRY AUR DELETE ----------
    let nextId = 1000; // Naye items ko unique number dene ke liye counter
    function newId() { return nextId++; } // Har baar naya unique id deta hai
    faculty.forEach(f => f.id = newId()); // Sample faculty ko id do (delete ke liye zaroori)
    clubs.forEach(c => c.id = newId()); // Sample clubs ko id do

    function todayStr() { // Aaj ki date "YYYY-MM-DD" format me
      const d = new Date(); // Abhi ka samay
      const m = String(d.getMonth() + 1).padStart(2, "0"); // Mahina (0 se shuru hota hai isliye +1), 2 digit me
      const day = String(d.getDate()).padStart(2, "0"); // Din, 2 digit me
      return d.getFullYear() + "-" + m + "-" + day; // Jod kar wapas karo
    } // todayStr khatam

    function isExpired(dateStr) { // Check: date aaj se pehle ki hai ya nahi
      return !!dateStr && dateStr < todayStr(); // Pehle ki ho to true (aaj wali date expired nahi maani jati)
    } // isExpired khatam

    function expTag(dateStr) { // Expired hone par laal label deta hai
      return isExpired(dateStr) ? '<span class="tag expired">Expired</span>' : ""; // Expired to label, warna khali
    } // expTag khatam

    function delBtn(kind, id) { // Delete button (sirf admin ko dikhta hai)
      return isAdmin ? `<button class="btn-del" onclick="deleteItem('${kind}', ${id})">🗑 Delete</button>` : ""; // Admin nahi to khali
    } // delBtn khatam

    function deleteItem(kind, id) { // Delete button dabane par chalega
      if (!isAdmin) return; // Safety: admin ke alawa koi delete na kar sake
      if (!confirm("Delete this item? This cannot be undone.")) return; // Pehle pooch lo (galti se click na ho)
      const list = kind === "events" ? events : kind === "faculty" ? faculty : clubs; // Kaun si list se hatana hai
      const i = list.findIndex(x => x.id === id); // Us item ki position dhundo
      if (i > -1) list.splice(i, 1); // Mil gaya to list se hata do
      toast("🗑 Deleted"); // Message dikhao
      render(); // Screen dobara banao
    } // deleteItem khatam

    // ---------- HELPER FUNCTIONS ----------
    function esc(text) { // Safety: user ka text HTML me daalne se pehle clean karta hai
      return String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); // Special characters ko safe code me badalta hai
    } // esc khatam

    function toast(msg) { // Neeche chhota message dikhane wala function
      const t = document.getElementById("toast"); // Toast box dhundo
      t.textContent = msg; // Usme message likho
      t.classList.add("show"); // Screen par laao (CSS .show)
      setTimeout(() => t.classList.remove("show"), 3000); // 3 second baad wapas chhupa do
    } // toast khatam

    function setTab(name) { // Tab badalne wala function
      currentTab = name; // Naya tab yaad rakho
      ["faculty", "events", "clubs"].forEach(n => // Teeno tabs par loop
        document.getElementById("tab-" + n).classList.toggle("active", n === name)); // Sirf chune hue tab ko "active" do
      document.getElementById("typeFilter").style.display = name === "events" ? "" : "none"; // Type filter sirf events tab me dikhao
      render(); // Screen dobara banao
    } // setTab khatam

    // ---------- MAIN RENDER FUNCTION ----------
    function render() { // Search/filter/tab ke hisaab se cards banata hai
      const q = document.getElementById("search").value.toLowerCase(); // Search text, small letters me
      const type = document.getElementById("typeFilter").value; // Chuna hua event type
      let html = ""; // Yahan saare cards ka HTML jama hoga

      if (currentTab === "faculty") { // Agar faculty tab hai
        faculty.filter(f => (f.name + f.dept).toLowerCase().includes(q)) // Naam ya department se match karo
          .forEach(f => { // Har match hue faculty ke liye
            html += `<div class="card"><h3>${esc(f.name)}</h3>
              <p><span class="tag">${esc(f.dept)}</span></p>
              <p>📍 <b>Where:</b> ${esc(f.room)} &middot; ${esc(f.table)}</p>${delBtn('faculty', f.id)}</div>`; // Room aur table number
          }); // Faculty loop khatam
      } // Faculty tab khatam

      if (currentTab === "events") { // Agar events tab hai
        events.filter(e => (e.title + e.type).toLowerCase().includes(q) && (type === "all" || e.type === type) && (isAdmin || !isExpired(e.date))) // Student ko expired events mat dikhao, admin ko dikhao // Search + type filter dono lagao
          .sort((a, b) => a.date.localeCompare(b.date)) // Date ke hisaab se sort (pehle wala upar)
          .forEach(e => { // Har event ke liye card
            html += `<div class="card"><h3>${esc(e.title)} ${expTag(e.date)}</h3>
              <p><span class="tag">${esc(e.type)}</span></p>
              <p>🕒 <b>When:</b> ${esc(e.date)}, ${esc(e.time)}</p>
              <p>📍 <b>Where:</b> ${esc(e.venue)}</p>
              <p>📝 <b>How:</b> ${esc(e.how)}</p>
              ${isExpired(e.date) ? "" : `<button class="btn-main" onclick="openReg(${e.id})">Register</button>`}${delBtn('events', e.id)}</div>`; // Register button
          }); // Events loop khatam
      } // Events tab khatam

      if (currentTab === "clubs") { // Agar clubs tab hai
        clubs.filter(c => (c.name + c.about).toLowerCase().includes(q) && (isAdmin || !isExpired(c.audition))) // Expired audition student ko mat dikhao // Naam ya description se match
          .forEach(c => { // Har club ke liye card
            html += `<div class="card"><h3>${esc(c.name)} ${expTag(c.audition)}</h3>
              <p class="muted">${esc(c.about)}</p>
              <p>🕒 <b>Audition:</b> ${esc(c.audition)}</p>
              <p>✅ <b>Eligibility:</b> ${esc(c.criteria)}</p>
              <p>📝 <b>How to apply:</b> ${esc(c.apply)}</p>${delBtn('clubs', c.id)}</div>`; // Apply karne ke steps
          }); // Clubs loop khatam
      } // Clubs tab khatam

      document.getElementById("results").innerHTML = html || `<p class="muted">No results found. Try another search.</p>`; // Cards dikhao, warna "no results"
      renderAdmin(); // Admin form (agar login hai) dikhao ya chhupao
    } // render khatam

    // ---------- REGISTRATION ----------
    function openReg(id) { // Register button dabane par popup kholo
      currentEventId = id; // Yaad rakho kaun sa event hai
      document.getElementById("regTitle").textContent = "Register: " + events.find(e => e.id === id).title; // Popup title me event ka naam
      regDialog.showModal(); // Popup dikhao
    } // openReg khatam

    function submitReg(ev) { // Confirm dabane par chalega
      const name = regName.value.trim(), email = regEmail.value.trim(); // Naam aur email lo, extra space hatao
      if (!name || !email) return; // Agar khali hai to kuch mat karo (browser khud error dikhayega)
      ev.preventDefault(); // Popup ko apne aap band hone se roko, hum khud band karenge
      registrations.push({ eventId: currentEventId, name, email }); // List me save karo
      regDialog.close(); // Popup band karo
      regName.value = regEmail.value = ""; // Boxes khali karo
      toast("✅ Registered! Reminder will be sent before the event."); // Success message
      notifCount++; document.getElementById("badge").textContent = notifCount; // Bell ka number badhao
    } // submitReg khatam

    // ---------- NOTIFICATIONS ----------
    function showReminders() { // Bell dabane par chalega
      toast(notifCount ? `You have ${notifCount} reminder(s) for upcoming events` : "No new notifications"); // Count ke hisaab se message
      notifCount = 0; document.getElementById("badge").textContent = 0; // Count zero kar do (padh liya)
    } // showReminders khatam

    // ---------- ADMIN ----------
    function adminButtonClick() { // Header ke admin button par click
      if (!isAdmin) { adminDialog.showModal(); return; } // Admin nahi hai to login popup kholo
      isAdmin = false; // Admin hai to logout: admin mode band
      adminBtn.textContent = "Admin login"; // Button wapas "Admin login" kar do
      document.getElementById("adminArea").dataset.form = ""; // Admin form reset ke liye mark karo
      toast("Logged out of admin mode"); // Message dikhao
      render(); // Screen dobara banao (Delete buttons aur expired items chhup jayenge)
    } // adminButtonClick khatam

    function adminLogin(ev) { // Login button par chalega
      if (adminPass.value === "admin123") { // Demo password check (asli app me server par hoga)
        isAdmin = true; // Admin mode on
        toast("Admin mode on: you can post events"); // Message
        adminBtn.textContent = "Logout"; // Button ka text "Logout" kar do (ab isse bahar nikal sakte ho)
        setTab("events"); // Events tab kholo
      } else { // Agar password galat
        ev.preventDefault(); // Popup band mat hone do
        toast("Wrong password"); // Error message
      } // if-else khatam
      adminPass.value = ""; // Password box saaf
    } // adminLogin khatam

    function renderAdmin() { // Admin ka form dikhata hai (events tab me event form, faculty tab me faculty form)
      const box = document.getElementById("adminArea"); // Form ki jagah
      const want = isAdmin ? currentTab : ""; // Admin login hai to jo tab khula hai wahi form chahiye ("events", "faculty" ya "clubs")
      if (box.dataset.form === want) return; // Wahi form pehle se dikh raha hai to dobara mat banao (typed text na ude)
      box.dataset.form = want; // Yaad rakho ki ab kaun sa form dikh raha hai
      if (want === "events") { // Agar events tab hai
        box.innerHTML = `<div class="admin-panel">
          <b>Post a new event</b>
          <input id="nTitle" placeholder="Event title">
          <select id="nType"><option>Hackathon</option><option>Quiz</option><option>Guest Talk</option><option>Club Event</option></select>
          <input id="nDate" type="date">
          <input id="nTime" placeholder="Time e.g. 4:00 PM">
          <input id="nVenue" placeholder="Venue">
          <input id="nHow" placeholder="How to participate">
          <button class="btn-main" onclick="addEvent()">Post event</button></div>`; // Event form
      } else if (want === "faculty") { // Agar faculty tab hai
        box.innerHTML = `<div class="admin-panel">
          <b>Add a faculty member</b>
          <input id="fName" placeholder="Faculty name e.g. Dr. Ramesh Kumar">
          <input id="fDept" placeholder="Department e.g. Computer Science">
          <input id="fRoom" placeholder="Room e.g. Room 304, Block A">
          <input id="fTable" placeholder="Table number e.g. Table 12">
          <button class="btn-main" onclick="addFaculty()">Add faculty</button></div>`; // Faculty form
      } else if (want === "clubs") { // Agar clubs tab hai
        box.innerHTML = `<div class="admin-panel">
          <b>Add a new club</b>
          <input id="cName" placeholder="Club name e.g. Coding Club">
          <input id="cAbout" placeholder="Short description">
          <input id="cAudition" type="date">
          <input id="cCriteria" placeholder="Eligibility e.g. Any year, any department">
          <input id="cApply" placeholder="How to apply">
          <button class="btn-main" onclick="addClub()">Add club</button></div>`; // Club form
      } else { // Warna (admin login nahi hai)
        box.innerHTML = ""; // Form hata do
      } // if-else khatam
    } // renderAdmin khatam

    function addFaculty() { // Admin ka "Add faculty" button
      if (!fName.value.trim() || !fDept.value.trim()) { toast("Name and department are required"); return; } // Naam aur department zaroori
      faculty.push({ id: newId(), name: fName.value.trim(), dept: fDept.value.trim(), room: fRoom.value.trim() || "TBA", table: fTable.value.trim() || "TBA" }); // Naya faculty list me daalo
      toast("✅ Faculty added: " + fName.value.trim()); // Success message
      document.getElementById("adminArea").dataset.form = ""; // Form ko reset hone ke liye mark karo
      render(); // Naya faculty list me dikhao aur form dobara saaf banao
    } // addFaculty khatam

    function addClub() { // Admin ka "Add club" button
      if (!cName.value.trim() || !cAudition.value) { toast("Club name and audition date are required"); return; } // Naam aur audition date zaroori
      clubs.push({ id: newId(), name: cName.value.trim(), about: cAbout.value.trim() || "Details coming soon.", audition: cAudition.value, criteria: cCriteria.value.trim() || "Open to all", apply: cApply.value.trim() || "Details soon" }); // Naya club list me daalo
      toast("🎓 Club added: " + cName.value.trim()); // Success message
      notifCount++; document.getElementById("badge").textContent = notifCount; // Bell badge badhao
      document.getElementById("adminArea").dataset.form = ""; // Form reset ke liye mark karo
      render(); // Naya club dikhao aur form saaf karo
    } // addClub khatam

    function addEvent() { // Admin ka "Post event" button
      if (!nTitle.value || !nDate.value) { toast("Title and date are required"); return; } // Zaroori fields check
      events.push({ id: Date.now(), title: nTitle.value, type: nType.value, date: nDate.value, time: nTime.value || "TBA", venue: nVenue.value || "TBA", how: nHow.value || "Details soon" }); // Naya event list me daalo
      toast("📢 New event posted: " + nTitle.value); // Push-notification jaisa message
      notifCount++; document.getElementById("badge").textContent = notifCount; // Bell badge badhao
      document.getElementById("adminArea").dataset.form = ""; // Form reset karne ke liye mark karo
      render(); // Naya event list me dikhao
    } // addEvent khatam

    setTab("events"); // Page khulte hi events tab dikhao
