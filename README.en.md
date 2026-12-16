<div align="center">

[Español](README.md) · **English**

</div>

<img src="https://capsule-render.vercel.app/api?type=venom&color=0:A78BFA,100:22D3EE&height=200&section=header&text=Ricardo%20Mendoza&fontSize=40&fontColor=FFFFFF&fontAlignY=35&desc=Junior%20Full%20Stack%20Developer%20%7C%20Systems%20Engineering&descSize=16&descAlignY=55&descColor=E2E8F0&animation=fadeIn" width="100%"/>

<div align="center">

<a href="https://git.io/typing-svg"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=22&duration=3000&pause=1000&color=A78BFA&center=true&vCenter=true&repeat=true&width=700&height=45&lines=Junior+Full+Stack+Developer;.NET+%7C+Angular+%7C+Node.js;Building+LLM-powered+assistants+with+tool-calling;Working+with+ERPs+%26+electronic+invoicing" alt="Typing SVG" /></a>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/ricardo-mendoza-marcacuzco)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:ricardor.mendozam@gmail.com)
![Lima](https://img.shields.io/badge/Lima,%20Per%C3%BA-1F2937?style=for-the-badge&logo=googlemaps&logoColor=22D3EE)

</div>

---

### About me

```yaml
name: Ricardo Mendoza
location: "Lima, Peru"
current_role: "Junior Full Stack Developer @ ARMATTURA S.A.C. (since Apr 2026)"
education: "BSc in Computer Systems Engineering - UPN"
languages: ["Spanish (Native)", "English (B2)"]
focus: ["ERP systems", "Applied AI / LLM agents", "Electronic invoicing (SUNAT)", "Automated testing & CI"]
```

I mainly use **Claude (Claude Code)** and **DeepSeek via OpenCode** as my main coding assistants, and occasionally try other models (GLM, Muse, Big Pickle, etc.). I choose the model for each task and review every proposed change with diff review, tests and security judgment before integrating it.

<table align="center">
  <thead>
    <tr>
      <th align="center">What to aim for</th>
      <th align="center">What to avoid</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">Pick the model based on the task</td>
      <td align="center">Accepting code without reading it</td>
    </tr>
    <tr>
      <td align="center">Review the diff and run tests</td>
      <td align="center">Delegating architecture decisions</td>
    </tr>
    <tr>
      <td align="center">Keep security and performance judgment</td>
      <td align="center">Shipping without human review</td>
    </tr>
  </tbody>
</table>

---

### Private contributions

I work in private company repositories; these are the real numbers of my contributions on `main`, accumulated across my experience. These commits do not show up in the contributions graph.

<table align="center">
  <thead>
    <tr>
      <th align="center"><!-- STATS_TOTAL -->1,746<!-- /STATS_TOTAL --></th>
      <th align="center"><!-- STATS_COMPANIES -->2<!-- /STATS_COMPANIES --></th>
      <th align="center"><!-- STATS_REPOS -->6<!-- /STATS_REPOS --></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center"><strong>private commits</strong> on <code>main</code><br/><sub>accumulated across private repos</sub></td>
      <td align="center"><strong>companies / projects</strong><br/><sub>included</sub></td>
      <td align="center"><strong>private repositories</strong><br/><sub>included</sub></td>
    </tr>
  </tbody>
</table>

> Counted as of **<!-- STATS_DATE -->December 15, 2026<!-- /STATS_DATE -->**.

### Current experience · Mining ERP

I work as a Junior Full Stack Developer on a **Peruvian mining ERP** with **100+ active users**, in a team of 5 developers. The code is private; this is a summary of my experience and the stack I use:

<table align="center">
  <thead>
    <tr>
      <th align="center">190</th>
      <th align="center">30,000+</th>
      <th align="center">100+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center"><strong>AI business tools</strong></td>
      <td align="center"><strong>automated test cases</strong></td>
      <td align="center"><strong>active ERP users</strong></td>
    </tr>
  </tbody>
</table>

**Ecosystem:** Angular 21 + PrimeNG frontend, Electron desktop app, .NET 9 + EF Core/SQL Server API, .NET 9 Windows workers, Python automations and a Node.js agent bridge.

- **AI assistant for the ERP**, from prototype to production: **190 business tools** over read-only SQL, per-profile access (admin, commercial, accounting), PDF reading, Excel/PDF export, emails with human approval, reminders, and cost per answer with spending alerts. Includes an evaluation suite with real regression questions run under each user's profile.
- **Agent bridge in Node.js (SSE + MCP)**: I maintain and extend the bridge that validates JWT against the API, runs Claude Code with MCP tools and 10-minute agent tokens; it includes a concurrency queue (5 simultaneous answers), memory across conversations and an admin/model console. Sanitized public version: [Vulpex Agent Bridge](https://github.com/rmm-01/vulpex-agent-bridge).
- **Desktop assistant app (Electron)**: I built the app with compact/expandable chat, floating orb with speech bubble and sound, Windows tray, native notifications, global shortcuts, drag-and-drop attachments, voice and automatic updates; integrated with the same ERP backend and frontend.
- **.NET 9 backend (ASP.NET Core, EF Core + SQL Server, Hangfire, SignalR)**: I work on commercial, logistics, warehouse, plant, production, geology, laboratory, transport, attendance and invoicing modules, with PDF/Excel, Azure Blob and role-based JWT; N+1 query optimization in critical processes.
- **Electronic invoicing and GRE for SUNAT**: I work with invoices, credit/debit notes, dispatch guides, withholdings/certificates, payment declarations and reports; independent .NET 9 Windows services for SUNAT SOL and SUNAFIL inboxes (retries and health monitoring), with Hangfire jobs in the API for notifications and scheduled syncs.
- **Occasional collaboration on Python laboratory automation**: helped with the watcher that reads emails containing external lab reports (SGS, AHK, Bureau Veritas), records them in the system and sets aside uncertain cases for a person to review. Sanitized public version: [Vulpex LabMail](https://github.com/rmm-01/vulpex-labmail).
- **Angular 21 + PrimeNG frontend**: I develop and evolve the web assistant (chat, voice/dictation, tables, proposals and admin panel), real-time integration with SignalR (chat and assistant streaming) and improvements in commercial, attendance and invoicing modules.
- **Quality**: automated backend (xUnit) and frontend (Karma/Jasmine) tests, an assistant regression suite with real questions and each user's profile/role, and tests for hidden instruction injection in data.

### Private project · Educational Android app

- **Kotlin Multiplatform + Compose Multiplatform**: multi-role Android client with attendance, schedules, grades, messaging/forum, offline content (Room), Ktor, Koin and SignalR; this private version was the base for the public [AulaFelis](https://github.com/rmm-01/aulafelis) release.

---

### Portfolio

Public, working projects with fictional data. The cards for **AulaFelis, Vulpex ERP, Vulpex Asistente and Vulpex Asistente ERP** are public versions of private projects; each card links to its repository with a demo and documentation.

<table>
<tr>
<td width="50%" valign="top">

<p align="center">
  <a href="https://github.com/rmm-01/aulafelis">
    <img src="https://raw.githubusercontent.com/rmm-01/aulafelis/main/docs/demo.gif" alt="AulaFelis demo" width="122"/>
  </a>
</p>

#### [AulaFelis](https://github.com/rmm-01/aulafelis)
Android academic management app built with **Kotlin Multiplatform + Compose Multiplatform**: role-based home, attendance, grades, schedule, course content, messaging/forum and a local demo mode without a backend.

![Kotlin](https://img.shields.io/badge/Kotlin-7F52FF?style=flat-square&logo=kotlin&logoColor=white)
![Compose](https://img.shields.io/badge/Compose%20Multiplatform-4285F4?style=flat-square&logo=jetpackcompose&logoColor=white)
![Ktor](https://img.shields.io/badge/Ktor-087CFA?style=flat-square&logo=ktor&logoColor=white)
![Room](https://img.shields.io/badge/Room%20KMP-3DDC84?style=flat-square&logo=android&logoColor=white)
[![Download APK](https://img.shields.io/badge/Download%20APK-Android-3DDC84?style=flat-square&logo=android&logoColor=white)](https://github.com/rmm-01/aulafelis/releases/latest)

</td>
<td width="50%" valign="top">

<p align="center">
  <a href="https://github.com/rmm-01/vulpex-erp">
    <img src="https://raw.githubusercontent.com/rmm-01/vulpex-erp/main/docs/demo.gif" alt="Vulpex ERP demo" width="100%"/>
  </a>
</p>

#### [Vulpex ERP](https://github.com/rmm-01/vulpex-erp)
Full-stack ERP built with **Angular 22 + .NET 10 + SQLite**: sales, purchasing, inventory, invoicing with simulated SUNAT, manufacturing, quality, fleet, HR, finance, auditing and executive dashboard; 6 months of demo data and CSV/Excel/PDF export.

![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white)
![.NET](https://img.shields.io/badge/.NET%2010-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-374151?style=flat-square&logo=jsonwebtokens&logoColor=white)

</td>
</tr>
<tr>
<td width="50%" valign="top">

<p align="center">
  <a href="https://github.com/rmm-01/vulpex-asistente">
    <img src="https://raw.githubusercontent.com/rmm-01/vulpex-asistente/main/docs/demo.gif" alt="Vulpex Asistente demo" width="100%"/>
  </a>
</p>

#### [Vulpex Asistente](https://github.com/rmm-01/vulpex-asistente)
**Windows + Electron** desktop assistant: chat with SSE streaming, dynamic tables, proposals with approval, **orb mode**, native notifications, voice dictation and read-aloud, and a local demo engine.

![Electron](https://img.shields.io/badge/Electron-47848F?style=flat-square&logo=electron&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![SSE](https://img.shields.io/badge/Streaming%20SSE-374151?style=flat-square)
[![Download demo](https://img.shields.io/badge/Download%20demo-Windows-2ea44f?style=flat-square&logo=windows&logoColor=white)](https://github.com/rmm-01/vulpex-asistente/releases/latest)
[![Live demo](https://img.shields.io/badge/Live%20demo-GitHub%20Pages-2F80ED?style=flat-square&logo=githubpages&logoColor=white)](https://rmm-01.github.io/vulpex-asistente/)

</td>
<td width="50%" valign="top">

<p align="center">
  <a href="https://github.com/rmm-01/vulpex-asistente-erp">
    <img src="https://raw.githubusercontent.com/rmm-01/vulpex-asistente-erp/main/docs/demo.gif" alt="Vulpex Asistente ERP demo" width="100%"/>
  </a>
</p>

#### [Vulpex Asistente ERP](https://github.com/rmm-01/vulpex-asistente-erp)
**ERP** assistant with a **.NET 10** backend and **Angular 22** frontend: tool-calling, **11 tools**, demo roles, voice, read-only SQL, SSE streaming and a proposal inbox with approval.

![.NET](https://img.shields.io/badge/.NET%2010-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![SSE](https://img.shields.io/badge/Streaming%20SSE-374151?style=flat-square)
[![Live demo](https://img.shields.io/badge/Live%20demo-GitHub%20Pages-2F80ED?style=flat-square&logo=githubpages&logoColor=white)](https://rmm-01.github.io/vulpex-asistente-erp/)

</td>
</tr>
</table>

### More projects

<table>
<tr>
<td colspan="2" valign="top">

#### [Vulpex Agent Bridge](https://github.com/rmm-01/vulpex-agent-bridge)
**SSE + MCP** agent bridge in Node.js: validates JWTs, queues runs with a concurrency limit, orchestrates LLM providers through APIs (**Anthropic, OpenRouter, OpenCode/OpenAI-compatible**) with a local demo mode, exposes MCP tools through 10-minute agent tokens, keeps memory and ships an admin console.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-38bdf8?style=flat-square)
![SSE](https://img.shields.io/badge/Streaming%20SSE-374151?style=flat-square)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![LLM API](https://img.shields.io/badge/LLM%20API-D97757?style=flat-square)

</td>
</tr>
<tr>
<td colspan="2" valign="top">

#### [Vulpex LabMail](https://github.com/rmm-01/vulpex-labmail)
**Python** automation for emailed laboratory reports: reads `.eml` files, extracts **PDF/XLSX/CSV** attachments, validates rules and internal limits, auto-registers clean reports and routes doubtful ones to a **human review queue** with correction, audit, idempotency and a web console.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![PDF](https://img.shields.io/badge/PDF-pypdf-DC2626?style=flat-square)
![Excel](https://img.shields.io/badge/Excel-openpyxl-217346?style=flat-square&logo=microsoft-excel&logoColor=white)

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### [gre-xml-pe](https://github.com/rmm-01/gre-xml-pe)
SUNAT Electronic Dispatch Guide XML generator (UBL 2.1) with XSD validation, digital signature and a simulated SUNAT that answers like the real one.

![.NET](https://img.shields.io/badge/.NET%209-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![UBL](https://img.shields.io/badge/UBL%202.1-374151?style=flat-square)
![SUNAT](https://img.shields.io/badge/SUNAT-374151?style=flat-square)

</td>
<td width="50%" valign="top">

#### [consulta-ruc-pe](https://github.com/rmm-01/consulta-ruc-pe)
RUC/DNI lookup API with local check-digit validation, caching, and clear errors when the upstream service fails.

![.NET](https://img.shields.io/badge/.NET%209-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![REST API](https://img.shields.io/badge/REST%20API-374151?style=flat-square)

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### [tipo-cambio-pe](https://github.com/rmm-01/tipo-cambio-pe)
Official PEN/USD exchange rate API from SUNAT with automatic BCRP fallback and a daily history in SQLite.

![.NET](https://img.shields.io/badge/.NET%209-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)

</td>
<td width="50%" valign="top">

#### [claude-code-limiter-custom](https://github.com/rmm-01/claude-code-limiter-custom)
Extended fork of [howincodes/claude-code-limiter](https://github.com/howincodes/claude-code-limiter): per-user quotas for a shared Claude Code subscription, uninstall verifier, real token tracking and Windows fixes.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Claude](https://img.shields.io/badge/Claude%20Code-D97757?style=flat-square&logo=anthropic&logoColor=white)

</td>
</tr>
</table>

---

### Tech stack

<div align="center">

<img src="https://skillicons.dev/icons?i=cs,ts,js,kotlin,py,dotnet,nodejs,angular&theme=dark" alt="Languages and frameworks"/>
<br/><br/>
<img src="https://skillicons.dev/icons?i=androidstudio,azure,githubactions,git,visualstudio,vscode,postman&theme=dark" alt="Tools and cloud"/>
<br/><br/>

![SQL Server](https://img.shields.io/badge/SQL%20Server-CC2927?style=flat-square&logo=microsoftsqlserver&logoColor=white)
![Oracle](https://img.shields.io/badge/Oracle-F80000?style=flat-square&logo=oracle&logoColor=white)
![Claude API](https://img.shields.io/badge/Claude%20API-D97757?style=flat-square&logo=anthropic&logoColor=white)
![Claude Code](https://img.shields.io/badge/Claude%20Code-D97757?style=flat-square&logo=anthropic&logoColor=white)
![DeepSeek](https://img.shields.io/badge/DeepSeek-4D6BFE?style=flat-square)
![OpenCode](https://img.shields.io/badge/OpenCode-1F2937?style=flat-square)
![MCP](https://img.shields.io/badge/MCP-374151?style=flat-square)
![Hangfire](https://img.shields.io/badge/Hangfire-374151?style=flat-square)
![xUnit](https://img.shields.io/badge/xUnit-374151?style=flat-square)
![Jira](https://img.shields.io/badge/Jira-0052CC?style=flat-square&logo=jira&logoColor=white)

</div>

---

### Activity

<div align="center">

<img src="https://raw.githubusercontent.com/rmm-01/rmm-01/main/github-metrics-base.svg" alt="GitHub Stats"/>

<img src="https://raw.githubusercontent.com/rmm-01/rmm-01/main/github-metrics-languages.svg" alt="Most Used Languages"/>

<img src="https://raw.githubusercontent.com/rmm-01/rmm-01/main/github-metrics-isocalendar.svg" alt="Isometric Contributions"/>

</div>

---

### Certifications

<div align="center">

![Claude](https://img.shields.io/badge/Claude%20with%20the%20Anthropic%20API-D97757?style=for-the-badge&logo=anthropic&logoColor=white)
![Azure AI](https://img.shields.io/badge/Azure%20AI%20Essentials-0078D4?style=for-the-badge)
![PCAP](https://img.shields.io/badge/PCAP%3A%20Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
<br/>
![Big Data](https://img.shields.io/badge/Big%20Data%20Analyst-FF6F00?style=for-the-badge&logo=databricks&logoColor=white)
![Cybersecurity](https://img.shields.io/badge/Intro%20to%20Cybersecurity-1BA0D7?style=for-the-badge&logo=cisco&logoColor=white)
![Cisco](https://img.shields.io/badge/CCNA%3A%20Intro%20to%20Networks-1BA0D7?style=for-the-badge&logo=cisco&logoColor=white)

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:22D3EE,100:A78BFA&height=100&section=footer" width="100%"/>
