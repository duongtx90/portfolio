/**
 * Interactive Terminal Emulator for Duong Tran Xuan's Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');

  if (!terminalInput || !terminalOutput) return;

  const commands = {
    help: `
<span class="gradient-text" style="font-weight:bold;">Available Terminal Commands:</span>
  <span style="color:#00f2fe;">about</span>     - View executive bio & leadership summary
  <span style="color:#00f2fe;">skills</span>    - List core backend, AI, IoT, & game technologies
  <span style="color:#00f2fe;">exp</span>       - Display professional experience timeline
  <span style="color:#00f2fe;">projects</span>  - Show list of major enterprise & R&D projects
  <span style="color:#00f2fe;">contact</span>   - Get direct contact details (Email, Phone, LinkedIn)
  <span style="color:#00f2fe;">cv</span>        - Download / View CV reference info
  <span style="color:#00f2fe;">clear</span>     - Clear the terminal console screen
    `,

    about: `
<span style="color:#00f2fe; font-weight:bold;">Duong Tran Xuan (Trần Xuân Dương)</span>
  Role: Technical Leader & CTO | AI & Real-Time Architect
  Location: Ha Noi, Vietnam
  Experience: 10+ Years in Digital Transformation, Gov-Tech, AI/IoT Platforms, & Game Development.
  Summary: Proven track record leading engineering teams (15+ devs), delivering smart meeting room systems for the State Audit Office of Vietnam, VAIM AI enterprise management, and blockchain games.
    `,

    skills: `
<span style="color:#00f2fe; font-weight:bold;">Core Technical Stack:</span>
  [Backend & Cloud]  Node.js, FastAPI, NestJS, Express, .NET Core, Docker, Linux, Nginx, Redis
  [Databases]        PostgreSQL, MySQL, MongoDB, SQL Server
  [Languages]        C/C++, C#, Java, JavaScript/TypeScript, Python, Solidity, SQL, Bash
  [AI / ML & IoT]    AI Transcription, Computer Vision, Edge Computing, MQTT, Protobuf, gRPC
  [Real-Time & Web]  WebRTC, Nakama, Next.js, Angular, VueJS, Unity, AR/VR
    `,

    exp: `
<span style="color:#00f2fe; font-weight:bold;">Career Highlights:</span>
  • <span style="color:#fff;">PTHub</span> (Technical Leader | Jun 2025 - Present) -> Phú Thọ Gov-Tech, VAIM AI, Smart Meeting Rooms.
  • <span style="color:#fff;">Brew Monster Studio</span> (Technical Leader | Jul 2021 - May 2025) -> AR/VR, Doji VTO, Legal AI Bot.
  • <span style="color:#fff;">VGS</span> (CTO | Jun 2021 - Oct 2022) -> Managed 15+ devs, Web3/Blockchain Games (Galaxy Survivor, Metamate).
  • <span style="color:#fff;">IVY Tech</span> (Technical Director | Apr 2019 - Dec 2024) -> Telecom services for VNPT & Metfone (Voice Brandname).
  • <span style="color:#fff;">VGC Game Publisher</span> (Technical Lead | 2018 - 2021) -> MMORPG backend operations & load scaling.
  • <span style="color:#fff;">Zinza Tech & Elcom</span> (2013 - 2019) -> C++, Ethereum, ETC, Smart OBU systems.
    `,

    projects: `
<span style="color:#00f2fe; font-weight:bold;">Featured Projects:</span>
  1. <span style="color:#fff;">VAIM (Virtual Assistant & Intelligent Management)</span> - AI enterprise automation platform.
  2. <span style="color:#fff;">State Audit Office Smart Meeting Room</span> - IoT, WebRTC real-time collab & AI transcription.
  3. <span style="color:#fff;">Doji VTO</span> - Virtual Try-On API backend built with FastAPI.
  4. <span style="color:#fff;">Blockchain Games (Galaxy Survivor, Metamate, Plant Exodus)</span> - Nakama multiplayer & Solidity Web3.
  5. <span style="color:#fff;">Legal Chatbot AI</span> - Legal tech assistant built with Next.js & FastAPI.
  6. <span style="color:#fff;">Crypto Trading Bot</span> - Telegram bot connected to Binance & Bittrex APIs.
    `,

    contact: `
<span style="color:#00f2fe; font-weight:bold;">Contact Details:</span>
  Email:    <a href="mailto:duongtx90@gmail.com" style="color:#00f2fe;">duongtx90@gmail.com</a>
  Phone:    +84-774-26-7127
  LinkedIn: <a href="https://linkedin.com/in/duongtx90" target="_blank" style="color:#00f2fe;">linkedin.com/in/duongtx90</a>
  Address:  5b, 55 Huynh Thuc Khang, Dong Da, Ha Noi
    `,

    cv: `
<span style="color:#00f2fe; font-weight:bold;">Resume Summary:</span>
  Bachelor of Engineering (BE) - Mathematics & Computer Science
  Certifications: CCNA & CCNP, Middle Manager Certification
  Status: Available for CTO / Technical Leadership / System Architect roles.
    `
  };

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const inputVal = terminalInput.value.trim().toLowerCase();
      terminalInput.value = '';

      if (!inputVal) return;

      // Echo command line
      const line = document.createElement('div');
      line.className = 'terminal-line';
      line.innerHTML = `<p><span class="prompt">duongtx@portfolio ~ %</span> ${escapeHtml(inputVal)}</p>`;
      terminalOutput.appendChild(line);

      // Execute command
      if (inputVal === 'clear') {
        terminalOutput.innerHTML = '';
        return;
      }

      const response = document.createElement('div');
      response.className = 'terminal-response';

      if (commands[inputVal]) {
        response.innerHTML = commands[inputVal];
      } else {
        response.innerHTML = `<p style="color:#ff5f56;">zsh: command not found: ${escapeHtml(inputVal)}. Type <span style="color:#00f2fe;">help</span> for available commands.</p>`;
      }

      terminalOutput.appendChild(response);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
  });

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
});
