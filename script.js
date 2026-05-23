/* ==========================================================================
   BHARAT PYDISETTI - APPLICATION INTERACTIONS & RETRO SHELL
   ========================================================================== */

let isSoundEnabled = false;

document.addEventListener("DOMContentLoaded", () => {
    // Initialize Lucide Icons
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
    
    // Initialize Theme and Scanline persistence
    initThemeAndScanlines();
    
    // Dynamic Favicon Generator
    generateDynamicFavicon();
    
    // Set current year in footer
    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
    
    // Launch System Boot Sequence
    runBootSequence();

    // Start HUD Capsule System Uptime Clock
    startUptimeTimer();

    // Start simulated microservice live logger
    startLiveOpsLogger();

    // Setup Sticky Nav Trigger
    window.addEventListener("scroll", () => {
        const nav = document.querySelector("nav");
        if (nav) {
            if (window.scrollY > 30) {
                nav.classList.add("sticky-nav-active");
            } else {
                nav.classList.remove("sticky-nav-active");
            }
        }
    });
    
    // Setup AI Chatbot Toggle Actions
    initAiChatbot();
    
    // Setup CLI Form Actions
    initCliTerminal();

    // Initialize SonarQube Scanner panel with auth service
    selectSonarFile('auth');

    // Initialize RAG Pipeline Topology Default Node
    selectTopologyNode('prompt');

    // Initialize Code Display Default Tab
    selectCodeTab('controller');

    // Setup Boot Bypass Button
    const bypassBtn = document.getElementById("boot-bypass-btn");
    if (bypassBtn) {
        bypassBtn.addEventListener("click", () => {
            skipBootSequence();
        });
    }
});

/* ==========================================================================
   1. DYNAMIC FAVICON GENERATOR
   ========================================================================== */
function generateDynamicFavicon() {
    try {
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext("2d");
        
        // Read theme colors dynamically from CSS variables
        const rootStyle = getComputedStyle(document.documentElement);
        const colorPrimary = rootStyle.getPropertyValue('--color-primary-400').trim() || "#10b981";
        const colorSecondary = rootStyle.getPropertyValue('--color-secondary-400').trim() || "#f59e0b";
        
        // Create Gradient matching the active theme
        const grad = ctx.createLinearGradient(0, 0, 64, 64);
        grad.addColorStop(0, colorPrimary);
        grad.addColorStop(1, colorSecondary);
        
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
        
        // Draw Initials
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 34px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("BP", 32, 34);
        
        // Set Favicon link
        const link = document.querySelector("link[rel~='icon']") || document.createElement("link");
        link.type = "image/x-icon";
        link.rel = "shortcut icon";
        link.href = canvas.toDataURL();
        document.getElementsByTagName("head")[0].appendChild(link);
    } catch (e) {
        console.error("Failed to generate dynamic favicon:", e);
    }
}

/* ==========================================================================
   2. RETRO SYSTEM BOOT SEQUENCE
   ========================================================================== */
/* ==========================================================================
   2. RETRO SYSTEM BOOT SEQUENCE & BYPASS
   ========================================================================== */
const BOOT_STAGES = [
    { percent: 5, status: "WAITING_FOR_HANDSHAKE", typing: "System handshaking...", log: "Initializing BP_SYSTEM core diagnostics..." },
    { percent: 12, status: "SCANNING_FINGERPRINT", typing: "Reading sensor data...", log: "Loading Neural Net credentials & protocols..." },
    { percent: 20, status: "SCANNING_FINGERPRINT", typing: "Resolving handshake...", log: "Bypassing security network firewalls... [SUCCESS]" },
    { percent: 28, status: "ANALYZING_BIOMETRICS", typing: "Analyzing user profiles...", log: "Establishing encrypted connection to Accenture Node... [ESTABLISHED]" },
    { percent: 38, status: "ANALYZING_BIOMETRICS", typing: "Mounting file blocks...", log: "Mounting local file systems /dev/sda1..." },
    { percent: 48, status: "VERIFYING_CLEARANCE", typing: "Checking credentials...", log: "Loading module: Java JDK 17 Backend Runtime..." },
    { percent: 58, status: "VERIFYING_CLEARANCE", typing: "Booting services...", log: "Loading module: Spring Boot v3.2.5 Enterprise Context..." },
    { percent: 68, status: "VERIFYING_CLEARANCE", typing: "Booting reactive engine...", log: "Loading module: Spring WebFlux Non-Blocking Reactive Engine..." },
    { percent: 78, status: "VERIFYING_CLEARANCE", typing: "Running agent nodes...", log: "Spawning Autonomous Agents for code quality evaluation..." },
    { percent: 85, status: "VERIFYING_CLEARANCE", typing: "Syncing vectors...", log: "Connecting SonarQube API parser & RAG document vectors..." },
    { percent: 92, status: "CLEARANCE_GRANTED", typing: "Authenticating identity...", log: "Authenticating Biometric Signature: BHARAT PYDISETTI..." },
    { percent: 97, status: "ACCESS_GRANTED", typing: "System handshake finished...", log: "Identity verified! [L4 Clearance Granted]" },
    { percent: 100, status: "ACCESS_GRANTED", typing: "Rendering HUD console...", log: "System Ready. Redirecting to GUI..." }
];

let bootTimer = null;

function handleBootKeydown(e) {
    if (e.key === "Escape") {
        skipBootSequence();
    }
}

function skipBootSequence() {
    if (bootTimer) clearTimeout(bootTimer);
    sessionStorage.setItem("sys_boot_skipped", "true");
    const bootScreen = document.getElementById("boot-screen");
    if (bootScreen) {
        bootScreen.style.transition = "opacity 0.5s ease-out, transform 0.5s ease-out";
        bootScreen.style.transform = "translateY(-100%)";
        bootScreen.style.opacity = "0";
        setTimeout(() => {
            bootScreen.classList.add("hidden");
            document.body.style.overflowY = "auto";
        }, 500);
    }
    window.removeEventListener("keydown", handleBootKeydown);
}

function runBootSequence(force = false) {
    if (!force && sessionStorage.getItem("sys_boot_skipped") === "true") {
        const bootScreen = document.getElementById("boot-screen");
        if (bootScreen) {
            bootScreen.classList.add("hidden");
        }
        document.body.style.overflowY = "auto";
        return;
    }
    
    // Register escape key bypass
    window.addEventListener("keydown", handleBootKeydown);
    
    const bootScreen = document.getElementById("boot-screen");
    const logContainer = document.getElementById("boot-terminal-log");
    
    const fill = document.getElementById("boot-progress-bar-fill");
    const pct = document.getElementById("boot-progress-percent");
    const statusVal = document.getElementById("boot-scanner-status");
    const typingVal = document.getElementById("boot-terminal-typing");
    const speedRating = document.getElementById("boot-speed-rating");
    
    // Disable body scroll
    document.body.style.overflowY = "hidden";
    
    let stageIndex = 0;
    
    function processStage() {
        if (stageIndex < BOOT_STAGES.length) {
            const stage = BOOT_STAGES[stageIndex];
            
            // Append log line
            const p = document.createElement("p");
            p.className = "mb-1 leading-relaxed opacity-90";
            
            let logText = stage.log;
            if (logText.includes("[SUCCESS]")) {
                logText = logText.replace("[SUCCESS]", "<span class='text-emerald-400'>[SUCCESS]</span>");
            } else if (logText.includes("[ESTABLISHED]")) {
                logText = logText.replace("[ESTABLISHED]", "<span class='text-cyan-400'>[ESTABLISHED]</span>");
            } else if (logText.includes("verified!")) {
                logText = logText.replace("verified!", "<span class='text-emerald-400 font-bold'>verified!</span>");
            }
            p.innerHTML = `&gt; ${logText}`;
            
            if (logContainer) {
                logContainer.appendChild(p);
                logContainer.scrollTop = logContainer.scrollHeight;
            }
            
            // Update HUD elements
            if (fill) fill.style.width = `${stage.percent}%`;
            if (pct) pct.textContent = `${stage.percent}%`;
            if (statusVal) statusVal.textContent = stage.status;
            if (typingVal) typingVal.textContent = stage.typing;
            if (speedRating) speedRating.textContent = `SYS_LOAD: ${stage.percent}.0%`;
            
            stageIndex++;
            bootTimer = setTimeout(processStage, 150 + Math.random() * 200);
        } else {
            // Completion sequence
            sessionStorage.setItem("sys_boot_skipped", "true");
            window.removeEventListener("keydown", handleBootKeydown);
            bootTimer = setTimeout(() => {
                if (bootScreen) {
                    bootScreen.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
                    bootScreen.style.transform = "translateY(-100%)";
                    bootScreen.style.opacity = "0";
                    setTimeout(() => {
                        bootScreen.classList.add("hidden");
                        document.body.style.overflowY = "auto";
                    }, 600);
                }
            }, 500);
        }
    }
    
    bootTimer = setTimeout(processStage, 300);
}

function rebootConsoleSystem() {
    sessionStorage.removeItem("sys_boot_skipped");
    
    // Sweeping boot sound effect
    playHapticSound(220, 'sawtooth', 0.15);
    setTimeout(() => playHapticSound(440, 'sawtooth', 0.12), 150);
    setTimeout(() => playHapticSound(880, 'sine', 0.2), 270);
    
    const bootScreen = document.getElementById("boot-screen");
    if (bootScreen) {
        bootScreen.classList.remove("hidden");
        bootScreen.style.transition = "";
        bootScreen.style.transform = "";
        bootScreen.style.opacity = "";
        
        // Clear log container
        const logContainer = document.getElementById("boot-terminal-log");
        if (logContainer) logContainer.innerHTML = "";
        
        // Reset loader UI
        const fill = document.getElementById("boot-progress-bar-fill");
        if (fill) fill.style.width = "0%";
        const pct = document.getElementById("boot-progress-percent");
        if (pct) pct.textContent = "0%";
        const statusVal = document.getElementById("boot-scanner-status");
        if (statusVal) statusVal.textContent = "WAITING_FOR_HANDSHAKE";
        const typingVal = document.getElementById("boot-terminal-typing");
        if (typingVal) typingVal.textContent = "Initializing...";
        const rating = document.getElementById("boot-speed-rating");
        if (rating) rating.textContent = "SYS_LOAD: 0.0%";
        
        runBootSequence(true); // force boot sequence even if session storage was set
    }
}

/* ==========================================================================
   2b. SYSTEM UPTIME TIMER (HUD INDICATOR)
   ========================================================================== */
function startUptimeTimer() {
    const uptimeEl = document.getElementById("uptime-counter");
    const currentTimeEl = document.getElementById("current-time");
    
    // Calculate a randomized system startup offset between 1 and 5 hours ago
    const startupHours = Math.floor(Math.random() * 4) + 1;
    const startupMins = Math.floor(Math.random() * 59);
    const startupSecs = Math.floor(Math.random() * 59);
    const bootOffsetMs = (startupHours * 3600 + startupMins * 60 + startupSecs) * 1000;
    const startTime = Date.now() - bootOffsetMs;
    
    const updateTime = () => {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0]; // Returns "HH:MM:SS"
        if (currentTimeEl) {
            currentTimeEl.textContent = `TIME: ${timeStr}`;
        }
        
        if (uptimeEl) {
            const diff = Date.now() - startTime;
            const hrs = Math.floor(diff / 3600000).toString().padStart(2, '0');
            const mins = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
            const secs = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
            uptimeEl.textContent = `UPTIME: ${hrs}:${mins}:${secs}`;
        }
    };
    
    updateTime();
    setInterval(updateTime, 1000);
}

/* ==========================================================================
   3. VIEW TOGGLE (GUI VS CLI)
   ========================================================================== */
function switchView(mode) {
    const guiView = document.getElementById("gui-view");
    const cliView = document.getElementById("cli-view");
    const guiBtn = document.getElementById("gui-toggle");
    const cliBtn = document.getElementById("cli-toggle");
    
    playHapticSound(500, 'sine', 0.05);
    
    if (mode === "dashboard") {
        guiView.classList.remove("hidden");
        cliView.classList.add("hidden");
        guiBtn.classList.add("active-tab-btn");
        guiBtn.classList.remove("text-slate-500", "hover:text-slate-300");
        cliBtn.classList.remove("active-tab-btn");
        cliBtn.classList.add("text-slate-500", "hover:text-slate-300");
    } else if (mode === "terminal") {
        guiView.classList.add("hidden");
        cliView.classList.remove("hidden");
        cliBtn.classList.add("active-tab-btn");
        cliBtn.classList.remove("text-slate-500", "hover:text-slate-300");
        guiBtn.classList.remove("active-tab-btn");
        guiBtn.classList.add("text-slate-500", "hover:text-slate-300");
        
        // Focus terminal input automatically
        setTimeout(() => {
            const input = document.getElementById("terminal-input");
            if (input) input.focus();
        }, 100);
    }
}

/* ==========================================================================
   4. INTERACTIVE CLI TERMINAL ENGINE
   ========================================================================== */
const CLI_HISTORY = [];
let cliHistoryIndex = -1;

const CLI_RESPONSES = {
    whoami: `
<div class="terminal-header-text">IDENTITY MANIFEST</div>
Name:         BHARAT PYDISETTI
Clearance:    L4_BACKEND_DEVELOPER
Specialties:  Java Enterprise API & AI-powered Automation Engineer
Base Location: Hyderabad, India
Experience:   4+ Years of Professional Engineering
Status:       OPERATIONAL // Seeking interesting new roles
`,
    skills: `
<div class="terminal-header-text">NEURAL CAPACITIES (SKILLS)</div>
<span class="terminal-info">Backend & Core Development:</span>
- Java (Standard Edition, J2EE)
- Spring Boot (Enterprise Application Framework)
- Spring WebFlux (Reactive Streams & Asynchronous Services)
- REST APIs & Microservices Architecture

<span class="terminal-info">AI & Workflow Automation:</span>
- Agentic AI (Multi-Agent Workflows, Tool Orchestration)
- Retrieval-Augmented Generation (RAG) Systems
- LLM Integrations (OpenAI, Anthropic, Open Source via Ollama)
- Prompt Engineering & Spring AI

<span class="terminal-info">Databases & Infrastructure Platforms:</span>
- PostgreSQL, MySQL, Oracle SQL Database
- CI/CD Automation Pipelines (Jenkins, Azure DevOps)
- Code Quality Automation (SonarQube API triggers)
- Git Version Control, Swagger API Docs, GitHub Copilot
`,
    experience: `
<div class="terminal-header-text">MISSION LOGS (EXPERIENCE TIMELINE)</div>
<span class="terminal-warn">[Feb 2022 - Present] Accenture - Software Prod & Plat Eng Analyst</span>

<span class="terminal-info">* Project 1: ALIP (Accenture Life Insurance Platform)</span>
  - Upgraded life insurance modules (Whole Life, Deferred/Immediate Annuity).
  - Customized configuration for client implementations & resolved platform defects.
  - Designed & developed Agentic AI SonarQube code issue tracking pipeline with RAG.

<span class="terminal-info">* Project 2: Rise – Jira Integration (Bank of America)</span>
  - Developed high-throughput REST APIs using Spring Boot for unified risk tracking.
  - Implemented extensive JUnit test coverage & resolved SonarQube code vulnerabilities.

<span class="terminal-info">* Project 3: Bringosphere (Case Study / Final Project)</span>
  - Designed & developed a microservices-based social networking portal (acc_userservice, admin-service, common context library).
  - Integrated JWT security token authorization (JJWT) with custom claims.
  - Wired database adapters with Spring Data JPA supporting MySQL and MS SQL Server.
`,
    projects: `
<div class="terminal-header-text">DEPLOYED ARTIFACTS (PROJECT WORK)</div>
<table class="terminal-table">
  <thead>
    <tr>
      <th>ID</th>
      <th>PROJECT NAME</th>
      <th>ROLE</th>
      <th>TECH STACK</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>001</td>
      <td class="terminal-info">ALIP (Core Framework)</td>
      <td>Backend Dev</td>
      <td>Java, JUnit, Jenkins</td>
    </tr>
    <tr>
      <td>002</td>
      <td class="terminal-info">SonarQube AI Bot</td>
      <td>AI Arch</td>
      <td>Agentic AI, RAG, LLM</td>
    </tr>
    <tr>
      <td>003</td>
      <td class="terminal-info">Rise Jira Integrator</td>
      <td>Backend Dev</td>
      <td>Spring Boot, REST, SQL</td>
    </tr>
    <tr>
      <td>004</td>
      <td class="terminal-info">Bringosphere</td>
      <td>System Arch</td>
      <td>JPA, JJWT, MySQL/SQL</td>
    </tr>
  </tbody>
</table>
`,
    certifications: `
<div class="terminal-header-text">VERIFIED SYSTEM CREDENTIALS</div>
1. Microsoft Azure Fundamentals (AZ-900)
   - Scope: Cloud concepts, Core Azure services, Security, Privacy, and Cost Mgmt.
   - Status: Active & Verified on LinkedIn
   
2. Google Cloud Gen AI Academy APAC Edition (Cohort 1)
   - Scope: Generative AI development, Vertex AI pipeline engineering, foundations of LLMs.
   - Status: Active & Verified on LinkedIn
   
3. Generative AI Leader Certification (Google Cloud)
   - Scope: Business alignment for generative AI apps, multi-agent frameworks.
   - Status: Active & Verified on LinkedIn
`,
    contact: `
<div class="terminal-header-text">COMMUNICATION UPLINKS</div>
Neural Mail:   <span class="terminal-info">bharat130899@gmail.com</span>
Voice Uplink:  <span class="terminal-info">+91 8500492542</span>
Hacker Node:   <a href="https://github.com/bharat130899" target="_blank" class="underline hover:text-cyan-400">github.com/bharat130899</a>
Base Location: Hyderabad, India
`
};

function initCliTerminal() {
    const screen = document.getElementById("terminal-screen");
    const form = document.getElementById("terminal-form");
    const input = document.getElementById("terminal-input");
    
    // Print terminal welcome message
    screen.innerHTML = `
<div class="text-slate-500 mb-2">BP_SYSTEM [Version 3.0.0]</div>
<div class="text-slate-500 mb-4">(c) Bharat Pydisetti Corporation. All rights reserved.</div>
<div class="terminal-info font-bold">Welcome, user. Type <span class="text-yellow-400 font-bold">'help'</span> for list of available terminal commands.</div>
`;
    
    // Manage Command Form Submissions
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const cmd = input.value.trim();
        input.value = "";
        
        if (cmd === "") return;
        
        playHapticSound(900, 'sine', 0.08);
        executeCommand(cmd);
    });
    
    // Typing keystroke sound
    input.addEventListener("keydown", (e) => {
        if (e.key !== "Enter") {
            playHapticSound(Math.random() * 150 + 600, 'triangle', 0.015);
        }
    });
    
    // Keep focus inside input when clicking the terminal screen
    screen.addEventListener("click", () => {
        input.focus();
    });
}

function executeCommand(rawCmd) {
    const screen = document.getElementById("terminal-screen");
    const cmd = rawCmd.toLowerCase().trim();
    
    // Log echoed command to screen
    const echoDiv = document.createElement("div");
    echoDiv.className = "terminal-command-echo";
    echoDiv.innerHTML = `
        <span class="text-green-500 mr-2">bharat@BP_SYSTEM</span>
        <span class="text-purple-400 mr-2">~</span>
        <span class="text-cyan-400 mr-2">$</span>
        <span>${rawCmd}</span>
    `;
    screen.appendChild(echoDiv);
    
    // Output container
    const outputDiv = document.createElement("div");
    outputDiv.className = "pl-4 mt-2 mb-4 leading-relaxed whitespace-pre-wrap";
    
    // Command Parser
    if (cmd === "help") {
        outputDiv.innerHTML = `
Available Commands:
  <span class="terminal-info">help</span>           - Displays list of terminal commands.
  <span class="terminal-info">whoami</span>         - Displays Bharat's core identity manifest.
  <span class="terminal-info">skills</span>         - Prints Java backend, databases, and AI skill capacities.
  <span class="terminal-info">experience</span>     - Displays Accenture employment mission logs.
  <span class="terminal-info">projects</span>       - Shows structured summary table of key projects.
  <span class="terminal-info">certifications</span> - Prints verified Microsoft & Google certifications.
  <span class="terminal-info">contact</span>        - Prints direct email and phone communication uplinks.
  <span class="terminal-info">clear</span>          - Clears the terminal terminal feed.
  <span class="terminal-info">gui</span>            - Switches system interface back to GUI Dashboard view.
`;
    } else if (cmd === "clear") {
        screen.innerHTML = "";
        return;
    } else if (cmd === "gui") {
        switchView("dashboard");
        outputDiv.innerHTML = "<span class='terminal-success'>System mode switched to GUI. Redirecting...</span>";
    } else if (CLI_RESPONSES[cmd]) {
        outputDiv.innerHTML = CLI_RESPONSES[cmd];
    } else {
        outputDiv.innerHTML = `<span class="text-red-400">bash: command not found: '${rawCmd}'. Type 'help' to see valid operations.</span>`;
    }
    
    screen.appendChild(outputDiv);
    
    // Auto Scroll to bottom
    screen.scrollTop = screen.scrollHeight;
    
    // Save to history
    CLI_HISTORY.push(rawCmd);
    cliHistoryIndex = CLI_HISTORY.length;
}

// Wrapper for quick click buttons
window.runCliCommand = function(cmd) {
    // Switch to terminal view if not already there
    switchView("terminal");
    
    // Delay slightly to allow the UI to render and scroll
    setTimeout(() => {
        executeCommand(cmd);
    }, 50);
};

/* ==========================================================================
   5. INTERACTIVE FLOATING AI ASSISTANT (COPILOT) ENGINE
   ========================================================================== */
const COPILOT_REPLIES = {
    hire: "Bharat offers a strong foundation of 4+ years of Java enterprise development (Spring Boot/WebFlux) coupled with advanced, hands-on Agentic AI capabilities. At Accenture, he demonstrated immediate ROI by building an autonomous SonarQube tracker that integrates RAG and LLMs to analyze code violations and assign them to respective developers, significantly improving developer productivity.",
    ai: "Bharat built a comprehensive Agentic AI pipeline inside Accenture: \n1. **SonarQube integration**: Automatically hooks code issues in the Jenkins CI/CD pipeline.\n2. **RAG implementation**: Dynamically fetches relevant Java code conventions and impact documents to generate context.\n3. **LLM Insights**: Passes issues and RAG chunks to an LLM to generate precise developer fixing guidelines.\n4. **Chatbot Interface**: Allows developers to chat with an AI regarding SonarQube code fixes.",
    backend: "Bharat's backend system expertise includes:\n- **Java Core / J2EE**: Strong object-oriented design and enterprise paradigms.\n- **Spring Boot**: Building RESTful APIs, MVC patterns, dependency injection.\n- **Spring WebFlux**: Architecting reactive, non-blocking asynchronous event microservices.\n- **Databases**: Highly proficient in schema architecture, index tuning, and sequences using PostgreSQL, MySQL, and Oracle.",
    certifications: "Bharat is a certified professional holding multiple industry credentials:\n\n1. **Microsoft Azure Fundamentals (AZ-900)**: Validating foundational cloud concepts, core Azure services, security, privacy, compliance, and cloud architecture integrations.\n2. **Google Cloud Gen AI Academy APAC Edition (Cohort 1)**: Specializing in generative AI engineering, foundations, and advanced LLM toolsets on Google Cloud.\n3. **Generative AI Leader Certification (Google Cloud)**: Demonstrating competency in leading and architecting Generative AI applications and business alignment.",
    bringosphere: "Bharat designed and developed **Bringosphere** (his Case Study/Final Project), which is a complete microservices-based social networking platform. Key architectural components include:\n- **acc_userservice**: Designed secure registration, login, and validation controllers using Spring Boot, Java 17, and Spring Data JPA.\n- **Secure Authentication**: Integrated JSON Web Tokens (JJWT) with custom claims and token validations.\n- **admin-service & common**: Engineered administrative tools and separated domain models into a shareable Maven dependency module.\n- **Dual Database Profiles**: Wired database adapters using Spring Data JPA supporting MySQL and Microsoft SQL Server.\n- **SonarQube Fixes**: Implemented an automated Agentic AI scanner simulating vulnerabilities detection and applying RAG-based hotfixes.",
    accenture: "At Accenture, Bharat served as a Software Product and Platform Engineering Analyst (Feb 2022 - Present). His key contributions include:\n\n1. **ALIP Upgrades**: Customizing, resolving platform defects, and executing version upgrades for major life insurance and annuity modules.\n2. **Rise (Bank of America)**: Developing high-throughput REST APIs using Spring Boot for unified risk tracking with robust unit test coverage.\n3. **AI Innovations**: Building an Agentic AI SonarQube assistant with Jenkins, RAG, and LLMs that saved dozens of developer hours by auto-assessing and explaining code issues.",
    alip: "The **Accenture Life Insurance Platform (ALIP)** is a flagship enterprise suite designed for life insurance and annuity administration. Bharat's work on ALIP involved:\n- Customizing core modules (Whole Life, Deferred/Immediate Annuity) for client-specific business rules.\n- Performing Java dependency upgrades and environment alignment.\n- Designing non-blocking reactive enhancements (Spring WebFlux) for key integration points.\n- Authoring comprehensive impact analysis documentation for release transitions.",
    awards: "Bharat has received several high-level awards and honors at Accenture:\n- **Accenture Ace Award**: Given for outstanding individual productivity, high code quality, and on-time delivery of client milestones.\n- **Pinnacle Award (FY24Q2)**: Awarded for being part of the 'Best Software Product Team' in recognition of team collaboration and delivery excellence.\n- **Great Quest Award**: Recognition for scoring top marks in Accenture's internal technical capabilities and Java engineering assessments.",
    contact: "You can reach Bharat directly through the following channels:\n- Email: **bharat130899@gmail.com**\n- Phone: **+91 8500492542**\n- Location: **Hyderabad, India**\nFeel free to connect regarding software engineering roles, Java projects, or AI automation consultations!"
};

function initAiChatbot() {
    const trigger = document.getElementById("ai-trigger");
    const chatbox = document.getElementById("ai-chatbox");
    const closeBtn = document.getElementById("ai-close");
    const messagesContainer = document.getElementById("ai-messages");
    const input = document.getElementById("ai-input");
    const sendBtn = document.getElementById("ai-send-btn");
    
    // Toggle Chat visibility
    trigger.addEventListener("click", (e) => {
        e.stopPropagation(); // Prevent propagation to document
        chatbox.classList.toggle("hidden");
        playHapticSound(550, 'sine', 0.07);
        // Focus chat input when opened
        if (!chatbox.classList.contains("hidden")) {
            input.focus();
            
            // Add initial welcome if empty
            if (messagesContainer.innerHTML.trim() === "") {
                addBotMessage("Hi! I'm Bharat's AI Copilot. Ask me anything about his Java backend skills, his Spring WebFlux expertise, or his SonarQube Agentic AI automation project!");
            }
        }
    });
    
    closeBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Prevent propagation to document
        playHapticSound(400, 'sine', 0.05);
        chatbox.classList.add("hidden");
    });

    // Close chatbox when clicking outside the widget container
    document.addEventListener("click", (e) => {
        const container = document.getElementById("ai-widget-container");
        if (container && !container.contains(e.target) && !chatbox.classList.contains("hidden")) {
            chatbox.classList.add("hidden");
        }
    });
    
    // Send Message Actions
    function handleSend() {
        const text = input.value.trim();
        if (text === "") return;
        
        input.value = "";
        addUserMessage(text);
        playHapticSound(880, 'sine', 0.08);
        
        // Process AI Reply with dynamic typing indicator
        showBotTyping();
        
        setTimeout(() => {
            hideBotTyping();
            replyToUser(text);
            playHapticSound(1100, 'sine', 0.06);
        }, 800 + Math.random() * 600);
    }
    
    sendBtn.addEventListener("click", handleSend);
    
    // Typing sound
    input.addEventListener("keydown", (e) => {
        if (e.key !== "Enter") {
            playHapticSound(Math.random() * 150 + 600, 'triangle', 0.015);
        }
    });
    
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            handleSend();
        }
    });
}

function addUserMessage(text) {
    const messagesContainer = document.getElementById("ai-messages");
    const bubble = document.createElement("div");
    bubble.className = "flex justify-end";
    bubble.innerHTML = `
        <div class="message-bubble message-user">
            ${text}
        </div>
    `;
    messagesContainer.appendChild(bubble);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addBotMessage(text) {
    const messagesContainer = document.getElementById("ai-messages");
    const bubble = document.createElement("div");
    bubble.className = "flex justify-start";
    bubble.innerHTML = `
        <div class="message-bubble message-bot">
            ${text.replace(/\n/g, "<br>")}
        </div>
    `;
    messagesContainer.appendChild(bubble);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showBotTyping() {
    const messagesContainer = document.getElementById("ai-messages");
    const bubble = document.createElement("div");
    bubble.id = "bot-typing-indicator";
    bubble.className = "flex justify-start";
    bubble.innerHTML = `
        <div class="message-bubble message-bot flex items-center gap-1 py-2.5 px-4">
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        </div>
    `;
    messagesContainer.appendChild(bubble);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideBotTyping() {
    const indicator = document.getElementById("bot-typing-indicator");
    if (indicator) {
        indicator.remove();
    }
}

function replyToUser(text) {
    const query = text.toLowerCase().trim();
    
    // Keyword Matching
    if (query.includes("hire") || query.includes("why should we")) {
        addBotMessage(COPILOT_REPLIES.hire);
    } else if (query.includes("agentic") || query.includes("sonar") || query.includes("rag") || query.includes("llm") || query.includes("automation")) {
        addBotMessage(COPILOT_REPLIES.ai);
    } else if (query.includes("backend") || query.includes("java") || query.includes("spring") || query.includes("flux") || query.includes("database") || query.includes("sql")) {
        addBotMessage(COPILOT_REPLIES.backend);
    } else if (query.includes("certification") || query.includes("credential") || query.includes("azure") || query.includes("az-900") || query.includes("certified") || query.includes("google") || query.includes("cloud") || query.includes("gen ai") || query.includes("leader")) {
        addBotMessage(COPILOT_REPLIES.certifications);
    } else if (query.includes("bringosphere") || query.includes("project 3") || query.includes("social networking") || query.includes("case study")) {
        addBotMessage(COPILOT_REPLIES.bringosphere);
    } else if (query.includes("accenture") && (query.includes("experience") || query.includes("work") || query.includes("role"))) {
        addBotMessage(COPILOT_REPLIES.accenture);
    } else if (query.includes("alip") || query.includes("insurance") || query.includes("annuity")) {
        addBotMessage(COPILOT_REPLIES.alip);
    } else if (query.includes("award") || query.includes("honor") || query.includes("ace") || query.includes("pinnacle") || query.includes("quest") || query.includes("trophy")) {
        addBotMessage(COPILOT_REPLIES.awards);
    } else if (query.includes("contact") || query.includes("email") || query.includes("phone") || query.includes("call") || query.includes("reach")) {
        addBotMessage(COPILOT_REPLIES.contact);
    } else {
        // General fallback
        addBotMessage("I'm analyzing your request. I can provide details about:\n- Bharat's Java backend & Spring WebFlux skills.\n- His SonarQube Agentic AI tracker at Accenture.\n- Accenture experience timeline & ALIP platform details.\n- Microsoft Azure AZ-900 & Google Cloud AI Certifications.\n- The Bringosphere Microservices Project.\n- Accenture System Honors (Ace, Pinnacle, Great Quest awards).\n- Direct contact information.\n\nWhich of these would you like to explore?");
    }
}

// Global hook for suggestion chips
window.askCopilot = function(promptText) {
    const chatbox = document.getElementById("ai-chatbox");
    if (chatbox.classList.contains("hidden")) {
        chatbox.classList.remove("hidden");
    }
    
    addUserMessage(promptText);
    showBotTyping();
    
    setTimeout(() => {
        hideBotTyping();
        replyToUser(promptText);
    }, 700 + Math.random() * 400);
};

/* ==========================================================================
   6. MOCK PDF RESUME DOWNLOAD HOOK
   ========================================================================== */
document.getElementById("download-resume-btn").addEventListener("click", () => {
    // Download local resume.pdf
    const anchor = document.createElement("a");
    anchor.href = "resume.pdf";
    anchor.download = "Bharat_Pydisetti_Resume.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
});

/* ==========================================================================
   7. INTERACTIVE SONARQUBE AI SCANNER SYSTEM
   ========================================================================== */
let sonarState = {
    currentFile: 'auth',
    isScanning: false,
    auth: { scanned: false },
    sched: { scanned: false }
};

const CODE_DATA = {
    auth: {
        title: "AuthService.java (Original vs RAG Refactored)",
        original: [
            { type: 'normal', text: 'package com.accenture.alip.service;' },
            { type: 'normal', text: '' },
            { type: 'normal', text: 'import org.springframework.jdbc.core.JdbcTemplate;' },
            { type: 'normal', text: 'import com.accenture.alip.model.User;' },
            { type: 'normal', text: '' },
            { type: 'normal', text: 'public class AuthService {' },
            { type: 'normal', text: '    private final JdbcTemplate jdbcTemplate;' },
            { type: 'normal', text: '' },
            { type: 'normal', text: '    public AuthService(JdbcTemplate jdbcTemplate) {' },
            { type: 'normal', text: '        this.jdbcTemplate = jdbcTemplate;' },
            { type: 'normal', text: '    }' },
            { type: 'normal', text: '' },
            { type: 'normal', text: '    public User findUser(String username) {' },
            { type: 'info', text: '        // SonarQube Code Smell: SQL Injection Vulnerability' },
            { type: 'normal', text: '        String sql = "SELECT * FROM users WHERE username = \'" + username + "\'";' },
            { type: 'normal', text: '        return jdbcTemplate.queryForObject(sql, (rs, rowNum) -> {' },
            { type: 'normal', text: '            return new User(rs.getLong("id"), rs.getString("username"));' },
            { type: 'normal', text: '        });' },
            { type: 'normal', text: '    }' },
            { type: 'normal', text: '}' }
        ],
        diff: [
            { type: 'normal', text: 'package com.accenture.alip.service;' },
            { type: 'normal', text: '' },
            { type: 'normal', text: 'import org.springframework.jdbc.core.JdbcTemplate;' },
            { type: 'normal', text: 'import com.accenture.alip.model.User;' },
            { type: 'normal', text: '' },
            { type: 'normal', text: 'public class AuthService {' },
            { type: 'normal', text: '    private final JdbcTemplate jdbcTemplate;' },
            { type: 'normal', text: '' },
            { type: 'normal', text: '    public AuthService(JdbcTemplate jdbcTemplate) {' },
            { type: 'normal', text: '        this.jdbcTemplate = jdbcTemplate;' },
            { type: 'normal', text: '    }' },
            { type: 'normal', text: '' },
            { type: 'normal', text: '    public User findUser(String username) {' },
            { type: 'removed', text: '        // SonarQube Code Smell: SQL Injection Vulnerability' },
            { type: 'removed', text: '        String sql = "SELECT * FROM users WHERE username = \'" + username + "\'";' },
            { type: 'removed', text: '        return jdbcTemplate.queryForObject(sql, (rs, rowNum) -> {' },
            { type: 'removed', text: '            return new User(rs.getLong("id"), rs.getString("username"));' },
            { type: 'removed', text: '        });' },
            { type: 'added', text: '        // RAG Patch: Parameterized query to prevent SQL Injection' },
            { type: 'added', text: '        String sql = "SELECT * FROM users WHERE username = ?";' },
            { type: 'added', text: '        return jdbcTemplate.queryForObject(sql, (rs, rowNum) -> {' },
            { type: 'added', text: '            return new User(rs.getLong("id"), rs.getString("username"));' },
            { type: 'added', text: '        }, username);' },
            { type: 'normal', text: '    }' },
            { type: 'normal', text: '}' }
        ],
        logs: [
            "Initializing SonarQube local vulnerability scan...",
            "Analyzing source code structures in AuthService.java...",
            "Found <span class='text-red-400 font-bold'>[HIGH SEVERITY]</span>: SQL Injection vulnerability in findUser().",
            "Invoking Agentic AI pipeline with Spring JDBC templates rule engine...",
            "Retrieving Context (RAG): Parameterized queries & PreparedStatement usage...",
            "Consulting accenture-alip-security-standards.pdf...",
            "LLM generated patch code. Verifying AST parsing... [OK]",
            "Applying patch details to local codebase workspace...",
            "Re-running SonarQube compiler analysis... <span class='text-emerald-400'>[0 VIOLATIONS FOUND]</span>",
            "Refactoring success! AuthService patch deployed."
        ]
    },
    sched: {
        title: "SchedulerService.java (Original vs RAG Refactored)",
        original: [
            { type: 'normal', text: 'package com.accenture.alip.scheduler;' },
            { type: 'normal', text: '' },
            { type: 'normal', text: 'import org.springframework.scheduling.annotation.Scheduled;' },
            { type: 'normal', text: 'import org.springframework.web.client.RestTemplate;' },
            { type: 'normal', text: '' },
            { type: 'normal', text: 'public class SchedulerService {' },
            { type: 'normal', text: '    private final RestTemplate restTemplate = new RestTemplate();' },
            { type: 'normal', text: '' },
            { type: 'normal', text: '    @Scheduled(fixedRate = 60000)' },
            { type: 'normal', text: '    public void executeSyncJob() {' },
            { type: 'info', text: '        // SonarQube Block: Blocking I/O in Reactive context / Scheduled loop' },
            { type: 'normal', text: '        String response = restTemplate.getForObject("https://api.accenture.com/v1/sync", String.class);' },
            { type: 'normal', text: '        System.out.println("Sync status: " + response);' },
            { type: 'normal', text: '    }' },
            { type: 'normal', text: '}' }
        ],
        diff: [
            { type: 'normal', text: 'package com.accenture.alip.scheduler;' },
            { type: 'normal', text: '' },
            { type: 'normal', text: 'import org.springframework.scheduling.annotation.Scheduled;' },
            { type: 'removed', text: 'import org.springframework.web.client.RestTemplate;' },
            { type: 'added', text: 'import org.springframework.web.reactive.function.client.WebClient;' },
            { type: 'added', text: 'import reactor.core.publisher.Mono;' },
            { type: 'normal', text: '' },
            { type: 'normal', text: 'public class SchedulerService {' },
            { type: 'removed', text: '    private final RestTemplate restTemplate = new RestTemplate();' },
            { type: 'added', text: '    private final WebClient webClient = WebClient.create("https://api.accenture.com");' },
            { type: 'normal', text: '' },
            { type: 'normal', text: '    @Scheduled(fixedRate = 60000)' },
            { type: 'normal', text: '    public void executeSyncJob() {' },
            { type: 'removed', text: '        // SonarQube Block: Blocking I/O in Reactive context / Scheduled loop' },
            { type: 'removed', text: '        String response = restTemplate.getForObject("https://api.accenture.com/v1/sync", String.class);' },
            { type: 'removed', text: '        System.out.println("Sync status: " + response);' },
            { type: 'removed', text: '    }' },
            { type: 'added', text: '        // RAG Patch: Asynchronous non-blocking API call via WebClient' },
            { type: 'added', text: '        webClient.get()' },
            { type: 'added', text: '            .uri("/v1/sync")' },
            { type: 'added', text: '            .retrieve()' },
            { type: 'added', text: '            .bodyToMono(String.class)' },
            { type: 'added', text: '            .subscribe(' },
            { type: 'added', text: '                response -> System.out.println("Sync status: " + response),' },
            { type: 'added', text: '                error -> System.err.println("Sync failed: " + error.getMessage())' },
            { type: 'added', text: '            );' },
            { type: 'added', text: '    }' },
            { type: 'normal', text: '}' }
        ],
        logs: [
            "Initializing SonarQube local vulnerability scan...",
            "Analyzing reactive microservice scheduler threads...",
            "Found <span class='text-yellow-400 font-bold'>[BLOCKING IO VIOLATION]</span>: RestTemplate block inside scheduler loop.",
            "Invoking Agentic AI pipeline with Spring WebFlux context guidelines...",
            "Retrieving Context (RAG): WebClient non-blocking calls & Mono publishers...",
            "Consulting spring-webflux-best-practices.pdf...",
            "LLM generated patch code. Checking WebFlux dependency tree... [OK]",
            "Applying patch details to local codebase workspace...",
            "Re-running SonarQube compiler analysis... <span class='text-emerald-400'>[0 VIOLATIONS FOUND]</span>",
            "Refactoring success! SchedulerService reactive patch deployed."
        ]
    }
};

function selectSonarFile(fileType) {
    if (sonarState.isScanning) return; // Prevent switching files during active scan
    
    sonarState.currentFile = fileType;
    
    // Toggle active button styling
    const btnAuth = document.getElementById("sonar-file-auth");
    const btnSched = document.getElementById("sonar-file-sched");
    
    if (!btnAuth || !btnSched) return;
    
    if (fileType === 'auth') {
        btnAuth.className = "px-3 py-2 rounded-lg text-xs font-mono text-left border border-cyan-500 bg-cyan-500/10 text-white transition-all";
        btnSched.className = "px-3 py-2 rounded-lg text-xs font-mono text-left border border-slate-800 bg-slate-950/50 text-slate-400 hover:border-slate-700 transition-all";
    } else {
        btnSched.className = "px-3 py-2 rounded-lg text-xs font-mono text-left border border-cyan-500 bg-cyan-500/10 text-white transition-all";
        btnAuth.className = "px-3 py-2 rounded-lg text-xs font-mono text-left border border-slate-800 bg-slate-950/50 text-slate-400 hover:border-slate-700 transition-all";
    }
    
    // Set filename
    const filenameEl = document.getElementById("sonar-diff-filename");
    if (filenameEl) {
        filenameEl.textContent = CODE_DATA[fileType].title;
    }
    
    // Update badge & log screen
    const badge = document.getElementById("sonar-status-badge");
    const logScreen = document.getElementById("sonar-log-screen");
    
    if (sonarState[fileType].scanned) {
        if (badge) {
            badge.textContent = "STATUS_COMPLETED";
            badge.className = "text-emerald-400 font-bold";
        }
        if (logScreen) {
            logScreen.innerHTML = `<p class="text-slate-500">// Vulnerability patched. Re-run scan if needed.</p>`;
        }
        renderCodeLines(CODE_DATA[fileType].diff);
    } else {
        if (badge) {
            badge.textContent = "STATUS_IDLE";
            badge.className = "text-slate-400 font-bold";
        }
        if (logScreen) {
            logScreen.innerHTML = `<p class="text-slate-600">// System ready. Click "Execute AI Fix" to begin...</p>`;
        }
        renderCodeLines(CODE_DATA[fileType].original);
    }
}

function renderCodeLines(lines) {
    const container = document.getElementById("sonar-diff-content");
    if (!container) return;
    container.innerHTML = "";
    lines.forEach(line => {
        const div = document.createElement("div");
        div.className = `sonar-diff-line ${line.type}`;
        
        let sign = " ";
        if (line.type === "added") sign = "+";
        else if (line.type === "removed") sign = "-";
        
        const safeText = line.text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
            
        div.innerHTML = `
            <span class="sonar-diff-sign">${sign}</span>
            <span class="sonar-diff-code">${safeText}</span>
        `;
        container.appendChild(div);
    });
}

function runSonarScan() {
    if (sonarState.isScanning) return;
    
    const fileType = sonarState.currentFile;
    sonarState.isScanning = true;
    
    // Update UI state to scanning
    const badge = document.getElementById("sonar-status-badge");
    if (badge) {
        badge.textContent = "STATUS_SCANNING";
        badge.className = "text-yellow-400 font-bold animate-pulse";
    }
    
    const scanBtn = document.getElementById("sonar-scan-btn");
    if (scanBtn) {
        scanBtn.disabled = true;
        scanBtn.classList.add("opacity-60", "cursor-not-allowed");
    }
    
    const logScreen = document.getElementById("sonar-log-screen");
    if (logScreen) {
        logScreen.innerHTML = "";
    }
    
    const logs = CODE_DATA[fileType].logs;
    let logIndex = 0;
    
    function printNextLog() {
        if (logIndex < logs.length) {
            const p = document.createElement("p");
            p.className = "mb-1 leading-relaxed opacity-95";
            p.innerHTML = `> ${logs[logIndex]}`;
            if (logScreen) {
                logScreen.appendChild(p);
                logScreen.scrollTop = logScreen.scrollHeight;
            }
            logIndex++;
            setTimeout(printNextLog, 300 + Math.random() * 200);
        } else {
            // Scan finished
            sonarState.isScanning = false;
            sonarState[fileType].scanned = true;
            
            if (badge) {
                badge.textContent = "STATUS_COMPLETED";
                badge.className = "text-emerald-400 font-bold";
            }
            
            if (scanBtn) {
                scanBtn.disabled = false;
                scanBtn.classList.remove("opacity-60", "cursor-not-allowed");
            }
            
            // Render diff view
            renderCodeLines(CODE_DATA[fileType].diff);
        }
    }
    
    setTimeout(printNextLog, 200);
}

// Make functions globally accessible (since they are referenced inline in index.html onclick properties)
window.selectSonarFile = selectSonarFile;
window.runSonarScan = runSonarScan;
window.setSystemTheme = setSystemTheme;
window.toggleScanlines = toggleScanlines;
window.rebootConsoleSystem = rebootConsoleSystem;
window.startLiveOpsLogger = startLiveOpsLogger;

/* ==========================================================================
   8. HUD SYSTEM OVERRIDES, THEMES & SCANLINES
   ========================================================================== */
function initThemeAndScanlines() {
    const savedTheme = localStorage.getItem("sys_theme") || "default";
    setSystemTheme(savedTheme);
    
    const savedScanlines = localStorage.getItem("sys_scanlines") || "on";
    const scanlineDiv = document.querySelector(".scanlines");
    const toggleDot = document.getElementById("scanline-toggle-dot");
    const toggleBtn = document.getElementById("scanline-toggle-btn");
    
    if (savedScanlines === "on") {
        if (scanlineDiv) scanlineDiv.classList.remove("hidden");
        if (toggleDot) toggleDot.style.transform = "translateX(16px)";
        if (toggleBtn) {
            toggleBtn.classList.remove("bg-slate-800");
            toggleBtn.classList.add("bg-cyan-500");
        }
    } else {
        if (scanlineDiv) scanlineDiv.classList.add("hidden");
        if (toggleDot) toggleDot.style.transform = "translateX(0px)";
        if (toggleBtn) {
            toggleBtn.classList.remove("bg-cyan-500");
            toggleBtn.classList.add("bg-slate-800");
        }
    }
    
    // Audio State Init
    const savedAudio = localStorage.getItem("sys_audio") || "off";
    const audioDot = document.getElementById("audio-toggle-dot");
    const audioBtn = document.getElementById("audio-toggle-btn");
    if (savedAudio === "on") {
        isSoundEnabled = true;
        if (audioDot) audioDot.style.transform = "translateX(16px)";
        if (audioBtn) {
            audioBtn.classList.remove("bg-slate-800");
            audioBtn.classList.add("bg-cyan-500");
        }
    } else {
        isSoundEnabled = false;
        if (audioDot) audioDot.style.transform = "translateX(0px)";
        if (audioBtn) {
            audioBtn.classList.remove("bg-cyan-500");
            audioBtn.classList.add("bg-slate-800");
        }
    }
}

function setSystemTheme(theme) {
    const body = document.body;
    body.classList.remove("theme-cyberpunk", "theme-sapphire", "theme-crimson");
    
    const btnIds = ["default", "cyberpunk", "sapphire", "crimson"];
    btnIds.forEach(id => {
        const btn = document.getElementById(`theme-btn-${id}`);
        if (btn) {
            btn.className = "px-3 py-2 rounded-xl text-left border border-slate-850 bg-slate-950/40 hover:border-cyan-500/60 transition-all font-mono text-xs flex items-center justify-between group";
        }
    });
    
    if (theme !== "default") {
        body.classList.add(`theme-${theme}`);
    }
    
    const activeBtn = document.getElementById(`theme-btn-${theme}`);
    if (activeBtn) {
        activeBtn.className = "px-3 py-2 rounded-xl text-left border border-cyan-500 bg-cyan-500/10 text-white transition-all font-mono text-xs flex items-center justify-between group";
    }
    
    localStorage.setItem("sys_theme", theme);
    
    // Play transition sound
    playHapticSound(580, 'sine', 0.08);
    
    generateDynamicFavicon();
}

function toggleScanlines() {
    const scanlineDiv = document.querySelector(".scanlines");
    const toggleDot = document.getElementById("scanline-toggle-dot");
    const toggleBtn = document.getElementById("scanline-toggle-btn");
    if (!scanlineDiv) return;
    
    const isHidden = scanlineDiv.classList.contains("hidden");
    
    playHapticSound(750, 'sine', 0.05);
    
    if (isHidden) {
        scanlineDiv.classList.remove("hidden");
        if (toggleDot) toggleDot.style.transform = "translateX(16px)";
        if (toggleBtn) {
            toggleBtn.classList.remove("bg-slate-800");
            toggleBtn.classList.add("bg-cyan-500");
        }
        localStorage.setItem("sys_scanlines", "on");
    } else {
        scanlineDiv.classList.add("hidden");
        if (toggleDot) toggleDot.style.transform = "translateX(0px)";
        if (toggleBtn) {
            toggleBtn.classList.remove("bg-cyan-500");
            toggleBtn.classList.add("bg-slate-800");
        }
        localStorage.setItem("sys_scanlines", "off");
    }
}

/* ==========================================================================
   9. DYNAMIC OPERATIONS LIVE LOGGER FEED
   ========================================================================== */
const LOGGER_MESSAGES = [
    "Gateway received GET /api/v1/auth/session - 200 OK (4ms)",
    "RAG Vector DB lookup: Query 'WebFlux blocking thread limits' -> 3 chunks fetched",
    "Agentic Code Refactoring Agent triggered: Analysing AuthService.java...",
    "Spring Boot task executor: Active threads 14/200, Task queue size 0",
    "Memory Monitor: Heap allocated 324MB, Max heap 2048MB (15.8% utilization)",
    "GC-AI Authentication callback: Session key validated successfully",
    "SonarQube PR Analysis cleared with 100% test coverage status",
    "Spring WebFlux Event Loop: Channel read complete on socket fd:482",
    "Admin Service: Synchronizing user privileges with acc_userservice...",
    "Database connection pool: Idle: 9, Active: 1, Total: 10",
    "Autonomously resolving blocking thread issue in SchedulerService...",
    "Spring AI: Embedding generated for code patch using model text-embedding-ada-002",
    "Accenture ALIP Engine: Triggered build sync pipeline. Status: COMPLETE",
    "Microservice discovery: Heartbeat sent to Consul register node...",
    "Secure JWT Token issued: client_id=BP-HUD-CLIENT, scopes=[read, patch]"
];

function startLiveOpsLogger() {
    const logContainer = document.getElementById("live-ops-log");
    if (!logContainer) return;
    
    // Initial seeds
    for (let i = 0; i < 5; i++) {
        appendLogLine(logContainer, false);
    }
    
    function scheduleNextLog() {
        const delay = 1500 + Math.random() * 2500;
        setTimeout(() => {
            appendLogLine(logContainer, true);
            scheduleNextLog();
        }, delay);
    }
    
    scheduleNextLog();
}

function appendLogLine(container, animate = true) {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${(now.getMilliseconds() % 1000).toString().padStart(3, '0')}`;
    const randomMsg = LOGGER_MESSAGES[Math.floor(Math.random() * LOGGER_MESSAGES.length)];
    const levels = ["INFO ", "INFO ", "DEBUG", "WARN "];
    const level = levels[Math.floor(Math.random() * levels.length)];
    
    let levelClass = "text-slate-450";
    if (level === "WARN ") levelClass = "text-yellow-450 font-bold";
    else if (level === "DEBUG") levelClass = "text-cyan-400";
    
    const p = document.createElement("p");
    p.className = `mb-0.5 leading-relaxed truncate ${animate ? 'animate-fade-in' : ''}`;
    p.innerHTML = `<span class="text-slate-550">[${timeStr}]</span> <span class="${levelClass}">${level}</span>: ${randomMsg}`;
    
    container.appendChild(p);
    
    while (container.childNodes.length > 50) {
        container.removeChild(container.firstChild);
    }
    
    container.scrollTop = container.scrollHeight;
}

/* ==========================================================================
   10. BRINGOSPHERE SERVICE TOPOLOGY CONTROLLER
   ========================================================================== */
const TOPO_NODES_DATA = {
    prompt: {
        id: "ingestion-prompt",
        type: "Input Ingestion Parser API",
        auth: "JSON Schema Context Validation",
        db: "N/A (Raw Prompt Ingest)",
        latency: "12ms",
        port: "8080 (REST Endpoint)",
        metric: "1.2k tokens / UTF-8",
        flowStatus: "READY",
        status: "STABLE"
    },
    embedding: {
        id: "spring-ai-embedding-client",
        type: "Text Vectorizer & Chunking",
        auth: "Secure Vertex API / Ollama Key",
        db: "bge-large-en Embedding Model",
        latency: "45ms",
        port: "N/A (Internal Call)",
        metric: "1536-Dimension Vector",
        flowStatus: "COMPLETED",
        status: "STABLE"
    },
    vectordb: {
        id: "pgvector-db-cluster",
        type: "Relational Vector Instance",
        auth: "Standard Database Connection Pool",
        db: "PostgreSQL with Cosine Similarity Index",
        latency: "5ms",
        port: "5432 (Postgres)",
        metric: "PGVector HNSW Index",
        flowStatus: "COMPLETED",
        status: "STABLE"
    },
    prompter: {
        id: "spring-ai-prompt-template",
        type: "Context Assembly Engine",
        auth: "Context-Aware System Constraint Engine",
        db: "N/A (In-Memory Templating)",
        latency: "2ms",
        port: "N/A (Local Context)",
        metric: "4.5k System Prompt Tokens",
        flowStatus: "READY",
        status: "STABLE"
    },
    llm: {
        id: "chat-model-client",
        type: "Vertex AI ChatClient",
        auth: "OAuth2 Bearer Token Authentication",
        db: "claude-3-5-sonnet / gemini-1.5-pro",
        latency: "1200ms",
        port: "443 (HTTPS Secure Gateway)",
        metric: "128k context window",
        flowStatus: "COMPLETED",
        status: "STABLE"
    },
    verifier: {
        id: "ast-syntax-compiler-verifier",
        type: "Dry-Run Compiler / AST Analyzer",
        auth: "Local Java Compiler Validation",
        db: "Self-Correction Loop Feed",
        latency: "85ms",
        port: "N/A (Verification Thread)",
        metric: "JavaParser AST verification",
        flowStatus: "VERIFIED",
        status: "STABLE"
    }
};

function selectTopologyNode(nodeName) {
    const data = TOPO_NODES_DATA[nodeName];
    if (!data) return;
    
    playHapticSound(800, 'sine', 0.07);
    
    // Update labels
    const idEl = document.getElementById("topo-node-id");
    const typeEl = document.getElementById("topo-node-type");
    const authEl = document.getElementById("topo-node-auth");
    const dbEl = document.getElementById("topo-node-db");
    const latencyEl = document.getElementById("topo-node-latency");
    const portEl = document.getElementById("topo-node-port");
    const statusEl = document.getElementById("topo-node-status");
    const metricEl = document.getElementById("topo-node-metric");
    const flowStatusEl = document.getElementById("topo-node-flow-status");
    
    if (idEl) idEl.textContent = data.id;
    if (typeEl) typeEl.textContent = data.type;
    if (authEl) authEl.textContent = data.auth;
    if (dbEl) dbEl.textContent = data.db;
    if (latencyEl) latencyEl.textContent = data.latency;
    if (portEl) portEl.textContent = data.port;
    if (metricEl) metricEl.textContent = data.metric;
    if (flowStatusEl) {
        flowStatusEl.textContent = data.flowStatus;
        if (data.flowStatus === "VERIFIED" || data.flowStatus === "COMPLETED") {
            flowStatusEl.className = "text-emerald-400 font-bold font-mono";
        } else {
            flowStatusEl.className = "text-cyan-400 font-bold font-mono";
        }
    }
    if (statusEl) {
        statusEl.textContent = data.status;
        if (data.status === "STABLE") {
            statusEl.className = "text-cyan-400 font-bold";
        } else {
            statusEl.className = "text-yellow-500 font-bold animate-pulse";
        }
    }
    
    // Highlight elements visually
    const nodes = ["prompt", "embedding", "vectordb", "prompter", "llm", "verifier"];
    nodes.forEach(n => {
        const el = document.getElementById(`node-${n}`);
        if (!el) return;
        
        if (n === nodeName) {
            // Select styles
            el.classList.remove("border-slate-800", "bg-slate-950");
            el.classList.add("border-cyan-400", "bg-cyan-950/20", "shadow-cyan-500/10");
        } else {
            // Reset styles
            el.classList.remove(
                "border-cyan-400", "bg-cyan-950/20", "shadow-cyan-500/10",
                "border-cyan-500/80", "shadow-cyan-500/5"
            );
            el.classList.add("border-slate-800", "bg-slate-950");
        }
    });
}

// Expose to window object
window.selectTopologyNode = selectTopologyNode;

/* ==========================================================================
   11. HUD SYNTHESIZED SOUND EFFECTS ENGINE
   ========================================================================== */
function toggleSystemAudio() {
    isSoundEnabled = !isSoundEnabled;
    localStorage.setItem("sys_audio", isSoundEnabled ? "on" : "off");
    
    const audioDot = document.getElementById("audio-toggle-dot");
    const audioBtn = document.getElementById("audio-toggle-btn");
    
    if (isSoundEnabled) {
        if (audioDot) audioDot.style.transform = "translateX(16px)";
        if (audioBtn) {
            audioBtn.classList.remove("bg-slate-800");
            audioBtn.classList.add("bg-cyan-500");
        }
        // Play success chime
        playHapticSound(880, 'sine', 0.12);
        setTimeout(() => playHapticSound(1760, 'sine', 0.08), 120);
    } else {
        if (audioDot) audioDot.style.transform = "translateX(0px)";
        if (audioBtn) {
            audioBtn.classList.remove("bg-cyan-500");
            audioBtn.classList.add("bg-slate-800");
        }
    }
}

function playHapticSound(freq = 800, type = 'sine', duration = 0.05) {
    if (!isSoundEnabled) return;
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = type;
        osc.frequency.value = freq;
        
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + duration);
    } catch (e) {
        console.warn("Audio Context blocked or unsupported:", e);
    }
}

// Expose to window
window.toggleSystemAudio = toggleSystemAudio;
window.playHapticSound = playHapticSound;

/* ==========================================================================
   12. CODE INSIGHT INTERACTIVE FILE SELECTOR
   ========================================================================== */
const CODE_TABS_DATA = {
    controller: `@RestController
@RequestMapping("/api/v1/scanner")
public class IssueScannerController {

    @Autowired
    private AgenticRAGService ragService;

    @PostMapping("/webhook")
    public Mono<ResponseEntity<FixResult>> handleSonarViolation(
        @RequestBody Violation violation
    ) {
        // Trigger Agentic RAG Pipeline for code self-correction
        return ragService.resolveCodeViolation(violation)
            .map(result -> ResponseEntity.ok(result))
            .defaultIfEmpty(ResponseEntity.noContent().build());
    }
}`,
    rag: `@Service
public class AgenticRAGService {

    @Autowired
    private VectorStore vectorStore; // Vector DB
    @Autowired
    private ChatClient chatClient;   // LLM Client

    public Mono<FixResult> resolveCodeViolation(Violation violation) {
        String query = violation.getDescription();
        
        // 1. Search Vector DB for relevant standards
        List<Document> docs = vectorStore.similaritySearch(
            SearchRequest.query(query).withTopK(3)
        );
        
        String context = docs.stream()
            .map(Document::getContent)
            .collect(Collectors.joining("\\n"));
        
        // 2. Build prompt context mapping
        Prompt prompt = new PromptTemplate(
            "Context:\\n {context}\\n Fix violation in: {code}"
        ).create(Map.of(
            "context", context,
            "code", violation.getCodeSnippet()
        ));
        
        // 3. Query LLM, verify patch, & return fix
        return chatClient.prompt(prompt)
            .call()
            .entity(FixResult.class);
    }
}`,
    verifier: `@Component
public class ASTVerifier {

    @Autowired
    private JavaCompiler compiler; // System compiler

    public boolean verifySyntax(String patchCode) {
        try {
            // 1. Parse patch code using abstract syntax tree parsing
            JavaParser parser = new JavaParser();
            ParseResult<CompilationUnit> result = parser.parse(patchCode);
            
            // 2. Validate syntactic correctness
            if (!result.isSuccessful() || !result.getResult().isPresent()) {
                return false;
            }
            
            // 3. Dry-run compile check against environment libs
            return compiler.compileDryRun(result.getResult().get());
        } catch (Exception e) {
            return false; // Loop back trigger on compilation failure
        }
    }
}`
};

function selectCodeTab(tabName) {
    const rawCode = CODE_TABS_DATA[tabName];
    if (!rawCode) return;
    
    playHapticSound(700, 'sine', 0.05);
    
    // Update active filename label
    const filenameEl = document.getElementById("active-code-filename");
    if (filenameEl) {
        if (tabName === 'controller') filenameEl.textContent = "IssueScannerController.java";
        else if (tabName === 'rag') filenameEl.textContent = "AgenticRAGService.java";
        else if (tabName === 'verifier') filenameEl.textContent = "ASTVerifier.java";
    }
    
    // Escape standard HTML chars
    let escaped = rawCode
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
        
    // Tokenizer regex matching strings, comments, annotations, keywords, and types in one pass
    const regex = /("[^"]*")|(\/\/.*)|(@\w+)|\b(public|class|private|protected|void|throws|return|new|implements|extends|import|package)\b|\b(Mono|Violation|VectorStore|ChatClient|String|List|Document|SearchRequest|Prompt|PromptTemplate|Map|Collectors|FixResult|Component|RestController|RequestMapping|PostMapping|RequestBody|Autowired|ResponseEntity|JavaParser|ParseResult|CompilationUnit|ASTVerifier|AgenticRAGService|IssueScannerController|JavaCompiler|Exception|Compiler)\b/g;
    
    let highlighted = escaped.replace(regex, (match, stringMatch, commentMatch, annotationMatch, keywordMatch, typeMatch) => {
        if (stringMatch) return `<span class="text-cyan-400">${match}</span>`;
        if (commentMatch) return `<span class="text-slate-550">${match}</span>`;
        if (annotationMatch) return `<span class="text-purple-400">${match}</span>`;
        if (keywordMatch) return `<span class="text-emerald-400">${match}</span>`;
        if (typeMatch) return `<span class="text-yellow-400">${match}</span>`;
        return match;
    });
        
    // Update code container
    const codeEl = document.getElementById("code-display-body");
    if (codeEl) {
        codeEl.innerHTML = highlighted;
    }
    
    // Toggle active tab buttons styling
    const tabs = ["controller", "rag", "verifier"];
    tabs.forEach(t => {
        const btn = document.getElementById(`code-tab-btn-${t}`);
        if (!btn) return;
        
        if (t === tabName) {
            btn.className = "px-2 py-0.5 border border-cyan-500 bg-cyan-500/10 text-white text-[8px] font-mono rounded font-bold transition-all shrink-0";
        } else {
            btn.className = "px-2 py-0.5 border border-slate-850 bg-slate-950/40 text-slate-500 hover:text-slate-350 text-[8px] font-mono rounded transition-all shrink-0";
        }
    });
}

// Expose to window
window.selectCodeTab = selectCodeTab;
