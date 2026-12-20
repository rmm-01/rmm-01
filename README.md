<div align="center">

**Español** · [English](README.en.md)

</div>

<img src="https://capsule-render.vercel.app/api?type=venom&color=0:A78BFA,100:22D3EE&height=200&section=header&text=Ricardo%20Mendoza&fontSize=40&fontColor=FFFFFF&fontAlignY=35&desc=Junior%20Full%20Stack%20Developer%20%7C%20Systems%20Engineering&descSize=16&descAlignY=55&descColor=E2E8F0&animation=fadeIn" width="100%"/>

<div align="center">

<a href="https://git.io/typing-svg"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=22&duration=3000&pause=1000&color=A78BFA&center=true&vCenter=true&repeat=true&width=700&height=45&lines=Junior+Full+Stack+Developer;.NET+%7C+Angular+%7C+Node.js;Building+LLM-powered+assistants+with+tool-calling;Working+with+ERPs+%26+electronic+invoicing" alt="Typing SVG" /></a>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/ricardo-mendoza-marcacuzco)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:ricardor.mendozam@gmail.com)
![Lima](https://img.shields.io/badge/Lima,%20Per%C3%BA-1F2937?style=for-the-badge&logo=googlemaps&logoColor=22D3EE)

</div>

---

### Sobre mí

```yaml
name: Ricardo Mendoza
location: "Lima, Perú"
current_role: "Junior Full Stack Developer @ ARMATTURA S.A.C. (since Apr 2026)"
education: "Bachiller en Ingeniería de Sistemas Computacionales - UPN"
languages: ["Spanish (Native)", "English (B2)"]
focus: ["ERP systems", "Applied AI / LLM agents", "Electronic invoicing (SUNAT)", "Automated testing & CI"]
```

Uso **Claude (Claude Code)** y **DeepSeek vía OpenCode** como mis asistentes principales de programación; a veces pruebo otros modelos (GLM, Muse, Big Pickle, etc.). Elijo el modelo según la tarea y reviso cada cambio propuesto con lectura del diff, pruebas y criterio de seguridad antes de integrarlo.

<table align="center">
  <thead>
    <tr>
      <th align="center">Lo que se busca</th>
      <th align="center">Lo que se evita</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">Elegir el modelo según la tarea</td>
      <td align="center">Aceptar código sin leerlo</td>
    </tr>
    <tr>
      <td align="center">Revisar el diff y ejecutar pruebas</td>
      <td align="center">Delegar decisiones de arquitectura</td>
    </tr>
    <tr>
      <td align="center">Mantener criterio de seguridad y rendimiento</td>
      <td align="center">Publicar sin revisión humana</td>
    </tr>
  </tbody>
</table>

---

### Contribución privada

Trabajo en repositorios privados de empresas; estos son los números reales de mi contribución en `main`, acumulados a lo largo de mi experiencia. Estos commits no se reflejan en el gráfico de contribuciones.

<table align="center">
  <thead>
    <tr>
      <th align="center"><!-- STATS_TOTAL -->1,808<!-- /STATS_TOTAL --></th>
      <th align="center"><!-- STATS_COMPANIES -->2<!-- /STATS_COMPANIES --></th>
      <th align="center"><!-- STATS_REPOS -->6<!-- /STATS_REPOS --></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center"><strong>commits privados</strong> en <code>main</code><br/><sub>acumulados en repos privados</sub></td>
      <td align="center"><strong>empresas / proyectos</strong><br/><sub>incluidos</sub></td>
      <td align="center"><strong>repositorios privados</strong><br/><sub>incluidos</sub></td>
    </tr>
  </tbody>
</table>

> Contabilizado al **<!-- STATS_DATE -->20 de diciembre de 2026<!-- /STATS_DATE -->**.

### Experiencia actual · ERP minero

Trabajo como Junior Full Stack Developer en un **ERP peruano para operaciones mineras** con **100+ usuarios activos**, dentro de un equipo de 5 desarrolladores. El código es privado; este es el resumen de mi experiencia y del stack que uso:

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
      <td align="center"><strong>herramientas de negocio</strong> de IA</td>
      <td align="center"><strong>casos de prueba automatizados</strong></td>
      <td align="center"><strong>usuarios activos</strong> en el ERP</td>
    </tr>
  </tbody>
</table>

**Ecosistema:** frontend Angular 21 + PrimeNG, app de escritorio Electron, API .NET 9 + EF Core/SQL Server, workers Windows en .NET 9, automatizaciones Python y puente Node.js para agentes.

- **Asistente de IA para el ERP**, de prototipo a producción: **190 herramientas de negocio** sobre SQL de solo lectura, acceso por perfil (administración, comercial, contabilidad), lectura de PDFs, exportación a Excel/PDF, correos con aprobación humana, recordatorios y costo por respuesta con alertas de gasto. Incluye una batería de evaluación con preguntas reales de regresión ejecutadas con el perfil de cada usuario.
- **Puente de agentes en Node.js (SSE + MCP)**: mantengo y amplío el puente que valida el JWT contra la API, ejecuta Claude Code con herramientas MCP y tokens de agente de 10 minutos; incluye cola de concurrencia (5 respuestas simultáneas), memoria entre conversaciones y consola de administración/modelos. Versión pública sanitizada: [Vulpex Agent Bridge](https://github.com/rmm-01/vulpex-agent-bridge).
- **App de escritorio del asistente (Electron)**: construí la app con chat compacto/expandible, orbe flotante con globo y sonido, bandeja de Windows, notificaciones nativas, atajos globales, adjuntos por arrastre, voz y actualización automática; integrada con el mismo backend y frontend del ERP.
- **Backend .NET 9 (ASP.NET Core, EF Core + SQL Server, Hangfire, SignalR)**: trabajo en módulos de comercial, logística, almacén, planta, producción, geología, laboratorio, transporte, asistencia y facturación, con PDF/Excel, Azure Blob y JWT por roles; optimización de consultas N+1 en procesos críticos.
- **Facturación electrónica y GRE SUNAT**: trabajo con comprobantes, notas, guías de remisión, detracciones/constancias, declaraciones de pagos y reportes; servicios Windows independientes en .NET 9 para los buzones SUNAT SOL y SUNAFIL (reintentos y vigilancia de salud), con jobs de Hangfire en la API para notificaciones y sincronizaciones programadas.
- **Colaboración puntual en automatización de laboratorio (Python)**: ayudé con el vigilante que lee correos con informes de laboratorios externos (SGS, AHK, Bureau Veritas), los registra en el sistema y deja aparte los casos dudosos para que una persona los revise. Versión pública sanitizada: [Vulpex LabMail](https://github.com/rmm-01/vulpex-labmail).
- **Frontend Angular 21 + PrimeNG**: desarrollo y hago evolucionar el asistente en la web (chat, dictado/voz, tablas, propuestas y panel de administración), integración en tiempo real con SignalR (chat y streaming del asistente) y mejoras en módulos de comercial, asistencia y facturación.
- **Calidad**: pruebas automatizadas en backend (xUnit) y frontend (Karma/Jasmine), batería de regresión del asistente con preguntas reales y el perfil/rol de cada usuario, y pruebas de inyección de instrucciones ocultas en datos.

### Proyecto privado · App Android educativa

- **Kotlin Multiplatform + Compose Multiplatform**: cliente Android multirol con asistencia, horarios, calificaciones, mensajería/foro, contenido offline (Room), Ktor, Koin y SignalR; esta versión privada fue la base de la versión pública [AulaFelis](https://github.com/rmm-01/aulafelis).

---

### Portafolio

Proyectos públicos, funcionales y con datos ficticios. Las tarjetas de **AulaFelis, Vulpex ERP, Vulpex Asistente y Vulpex Asistente ERP** corresponden a versiones públicas de proyectos privados; cada tarjeta enlaza al repositorio con su demo y documentación.

<table>
<tr>
<td width="50%" valign="top">

<p align="center">
  <a href="https://github.com/rmm-01/aulafelis">
    <img src="https://raw.githubusercontent.com/rmm-01/aulafelis/main/docs/demo.gif" alt="Demo de AulaFelis" width="122"/>
  </a>
</p>

#### [AulaFelis](https://github.com/rmm-01/aulafelis)
App Android de gestión académica con **Kotlin Multiplatform + Compose Multiplatform**: inicio por rol, asistencia, calificaciones, horario, contenido, mensajería/foro y modo demo local sin backend.

![Kotlin](https://img.shields.io/badge/Kotlin-7F52FF?style=flat-square&logo=kotlin&logoColor=white)
![Compose](https://img.shields.io/badge/Compose%20Multiplatform-4285F4?style=flat-square&logo=jetpackcompose&logoColor=white)
![Ktor](https://img.shields.io/badge/Ktor-087CFA?style=flat-square&logo=ktor&logoColor=white)
![Room](https://img.shields.io/badge/Room%20KMP-3DDC84?style=flat-square&logo=android&logoColor=white)
[![Descargar APK](https://img.shields.io/badge/Descargar%20APK-Android-3DDC84?style=flat-square&logo=android&logoColor=white)](https://github.com/rmm-01/aulafelis/releases/latest)

</td>
<td width="50%" valign="top">

<p align="center">
  <a href="https://github.com/rmm-01/vulpex-erp">
    <img src="https://raw.githubusercontent.com/rmm-01/vulpex-erp/main/docs/demo.gif" alt="Demo de Vulpex ERP" width="100%"/>
  </a>
</p>

#### [Vulpex ERP](https://github.com/rmm-01/vulpex-erp)
ERP full-stack **Angular 22 + .NET 10 + SQLite**: ventas, compras, inventario, facturación con SUNAT simulada, manufactura, calidad, flota, RRHH, finanzas, auditoría y dashboard ejecutivo; datos demo de 6 meses y exportación CSV/Excel/PDF.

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
    <img src="https://raw.githubusercontent.com/rmm-01/vulpex-asistente/main/docs/demo.gif" alt="Demo de Vulpex Asistente" width="100%"/>
  </a>
</p>

#### [Vulpex Asistente](https://github.com/rmm-01/vulpex-asistente)
Asistente de escritorio **Windows + Electron**: chat con streaming SSE, tablas dinámicas, propuestas con aprobación, **modo orbe**, notificaciones nativas, dictado y lectura en voz alta, y motor de demostración local.

![Electron](https://img.shields.io/badge/Electron-47848F?style=flat-square&logo=electron&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![SSE](https://img.shields.io/badge/Streaming%20SSE-374151?style=flat-square)
[![Descargar demo](https://img.shields.io/badge/Descargar%20demo-Windows-2ea44f?style=flat-square&logo=windows&logoColor=white)](https://github.com/rmm-01/vulpex-asistente/releases/latest)
[![Demo web](https://img.shields.io/badge/Demo%20web-GitHub%20Pages-2F80ED?style=flat-square&logo=githubpages&logoColor=white)](https://rmm-01.github.io/vulpex-asistente/)

</td>
<td width="50%" valign="top">

<p align="center">
  <a href="https://github.com/rmm-01/vulpex-asistente-erp">
    <img src="https://raw.githubusercontent.com/rmm-01/vulpex-asistente-erp/main/docs/demo.gif" alt="Demo de Vulpex Asistente ERP" width="100%"/>
  </a>
</p>

#### [Vulpex Asistente ERP](https://github.com/rmm-01/vulpex-asistente-erp)
Asistente **ERP** con backend **.NET 10** y frontend **Angular 22**: tool-calling, **11 herramientas**, roles de demostración, voz, SQL de solo lectura, streaming SSE y bandeja de propuestas con aprobación.

![.NET](https://img.shields.io/badge/.NET%2010-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![SSE](https://img.shields.io/badge/Streaming%20SSE-374151?style=flat-square)
[![Demo web](https://img.shields.io/badge/Demo%20web-GitHub%20Pages-2F80ED?style=flat-square&logo=githubpages&logoColor=white)](https://rmm-01.github.io/vulpex-asistente-erp/)

</td>
</tr>
</table>

### Más proyectos

<table>
<tr>
<td colspan="2" valign="top">

#### [Vulpex Agent Bridge](https://github.com/rmm-01/vulpex-agent-bridge)
Puente de agentes **SSE + MCP** en Node.js: valida JWT, encola ejecuciones con límite de concurrencia, orquesta proveedores LLM por API (**Anthropic, OpenRouter, OpenCode/OpenAI-compatible**) con modo demo local, expone herramientas MCP con tokens de agente de 10 minutos, conserva memoria y agrega consola de administración.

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
Automatización en **Python** de informes de laboratorio por correo: lee `.eml`, extrae adjuntos **PDF/XLSX/CSV**, valida reglas y límites internos, registra los informes correctos y deja los dudosos en una **cola de revisión humana** con corrección, auditoría, idempotencia y consola web.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![PDF](https://img.shields.io/badge/PDF-pypdf-DC2626?style=flat-square)
![Excel](https://img.shields.io/badge/Excel-openpyxl-217346?style=flat-square&logo=microsoft-excel&logoColor=white)

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### [gre-xml-pe](https://github.com/rmm-01/gre-xml-pe)
Generador de XML UBL 2.1 para la Guía de Remisión Electrónica (SUNAT) con validación XSD, firma digital y SUNAT simulada que responde como la real.

![.NET](https://img.shields.io/badge/.NET%209-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![UBL](https://img.shields.io/badge/UBL%202.1-374151?style=flat-square)
![SUNAT](https://img.shields.io/badge/SUNAT-374151?style=flat-square)

</td>
<td width="50%" valign="top">

#### [consulta-ruc-pe](https://github.com/rmm-01/consulta-ruc-pe)
API de consulta de RUC y DNI con validación local de dígito verificador, caché y errores claros cuando falla el servicio upstream.

![.NET](https://img.shields.io/badge/.NET%209-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![REST API](https://img.shields.io/badge/REST%20API-374151?style=flat-square)

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### [tipo-cambio-pe](https://github.com/rmm-01/tipo-cambio-pe)
API del tipo de cambio oficial PEN/USD desde SUNAT con respaldo automático en BCRP e historial diario en SQLite.

![.NET](https://img.shields.io/badge/.NET%209-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)

</td>
<td width="50%" valign="top">

#### [claude-code-limiter-custom](https://github.com/rmm-01/claude-code-limiter-custom)
Fork extendido de [howincodes/claude-code-limiter](https://github.com/howincodes/claude-code-limiter): cuotas por usuario para una suscripción compartida de Claude Code, verificador de desinstalación, medición real de tokens y correcciones para Windows.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Claude](https://img.shields.io/badge/Claude%20Code-D97757?style=flat-square&logo=anthropic&logoColor=white)

</td>
</tr>
</table>

---

### Stack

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

### Actividad

<div align="center">

<img src="https://raw.githubusercontent.com/rmm-01/rmm-01/main/github-metrics-base.svg" alt="GitHub Stats"/>

<img src="https://raw.githubusercontent.com/rmm-01/rmm-01/main/github-metrics-languages.svg" alt="Most Used Languages"/>

<img src="https://raw.githubusercontent.com/rmm-01/rmm-01/main/github-metrics-isocalendar.svg" alt="Isometric Contributions"/>

</div>

---

### Certificaciones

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
