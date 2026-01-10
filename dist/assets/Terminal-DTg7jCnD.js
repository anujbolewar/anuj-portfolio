import{r as o,j as e,m as l,w as P,A as _,h as R,x as H}from"./index-907wZEVi.js";const c={name:"Anuj Bolewar",role:"Software Engineer & Cybersecurity Enthusiast",education:"B.Tech CSE (AI/ML) at YCCE Nagpur",educationYears:"2023-2027",location:"Nagpur, Maharashtra, India",email:"bolewara@gmail.com",github:"https://github.com/anujbolewar",linkedin:"https://www.linkedin.com/in/anujbolewar/",twitter:"https://x.com/Anuj_11_11",resumeLink:"/resume.pdf"},u={languages:["Python","JavaScript","TypeScript","HTML5","CSS3"],frameworks:["React","Node.js","Express.js","FastAPI","Tailwind CSS"],databases:["MongoDB","MySQL","PostgreSQL"],ml_ai:["Machine Learning","NLP","scikit-learn","Pandas","NumPy"],tools:["Git","Docker","Vite","JWT","WebSockets","RESTful APIs"],concepts:["Full Stack Development","Microservices","Cybersecurity","Web Scraping"]},F=[{name:"Anti-India Campaign Detection",desc:"ML-powered threat detection with 90%+ accuracy",tech:"Python, NLP, FastAPI",link:"https://github.com/anujbolewar/Cyber_shield_hackathon"},{name:"Help Desk Platform",desc:"Real-time MERN stack communication system",tech:"MongoDB, Express, React, Node.js",link:"https://github.com/anujbolewar/Help-Desk"},{name:"CodeAB Editor",desc:"Browser-based collaborative IDE",tech:"TypeScript, Docker, ML",link:"https://github.com/anujbolewar/Code_AB"},{name:"PhyPhone Dashboard",desc:"Premium sensor visualization dashboard",tech:"HTML5, CSS3, JavaScript",link:"https://github.com/anujbolewar/phyphone-dashboard"}],m={help:()=>`
<span class="text-accent">Available Commands:</span>

  <span class="text-arch">help</span>         Show all available commands
  <span class="text-arch">whoami</span>       Display identity and role
  <span class="text-arch">about</span>        Detailed background and bio
  <span class="text-arch">skills</span>       List technical skills by category
  <span class="text-arch">projects</span>     Showcase top projects
  <span class="text-arch">education</span>    Academic background
  <span class="text-arch">experience</span>   Work and internship history
  <span class="text-arch">contact</span>      Get in touch
  <span class="text-arch">social</span>       Social media links
  <span class="text-arch">resume</span>       Download resume
  <span class="text-arch">neofetch</span>     System info (Arch style)
  <span class="text-arch">clear</span>        Clear terminal

<span class="text-muted">Tip: Try 'neofetch' for a surprise! 🐧</span>
`,whoami:()=>`
<span class="text-accent">${c.name}</span>
<span class="text-muted">${c.role}</span>

Building intelligent systems with ML, full-stack development, 
and a passion for cybersecurity. Currently pursuing B.Tech 
in CSE (AI/ML) at YCCE Nagpur.

<span class="text-arch">→</span> Type <span class="text-arch">'about'</span> for more details
`,about:()=>`
<span class="text-accent">About Me</span>

I'm a software engineer passionate about building scalable, intelligent 
systems that solve real-world problems. My work spans machine learning, 
full-stack web development, and cybersecurity research.

<span class="text-arch">Core Strengths:</span>
• ML/NLP: Real-time threat detection systems with 90%+ accuracy
• Full Stack: MERN applications with WebSocket integration
• DevTools: Browser-based IDEs with collaborative features
• Security: Ethical hacking and vulnerability research

Currently pursuing B.Tech in Computer Science (AI/ML specialization) 
at YCCE Nagpur while building production-ready applications and 
contributing to open-source projects.

<span class="text-muted">Philosophy:</span> Clean code, scalable architecture, and user-first design.
`,skills:()=>`
<span class="text-accent">Technical Skills</span>

<span class="text-arch">Languages:</span>
  ${u.languages.join(" • ")}

<span class="text-arch">Frameworks & Libraries:</span>
  ${u.frameworks.join(" • ")}

<span class="text-arch">Databases:</span>
  ${u.databases.join(" • ")}

<span class="text-arch">ML & AI:</span>
  ${u.ml_ai.join(" • ")}

<span class="text-arch">Tools & Technologies:</span>
  ${u.tools.join(" • ")}

<span class="text-arch">Core Concepts:</span>
  ${u.concepts.join(" • ")}
`,projects:()=>{let t=`
<span class="text-accent">Featured Projects</span>

`;return F.forEach((n,r)=>{t+=`<span class="text-arch">${r+1}. ${n.name}</span>
   ${n.desc}
   <span class="text-muted">Tech:</span> ${n.tech}
   <span class="text-muted">Link:</span> <a href="${n.link}" target="_blank" class="text-accent hover:underline">${n.link}</a>

`}),t+=`<span class="text-muted">View all projects on GitHub: <a href="${c.github}" target="_blank" class="text-accent">${c.github}</a></span>`,t},education:()=>`
<span class="text-accent">Education</span>

<span class="text-arch">B.Tech in Computer Science & Engineering</span>
<span class="text-muted">Specialization: Artificial Intelligence & Machine Learning</span>
Yeshwantrao Chavan College of Engineering (YCCE), Nagpur
${c.educationYears} | Currently Pursuing

<span class="text-arch">Focus Areas:</span>
• Machine Learning & Deep Learning
• Natural Language Processing
• Full Stack Web Development
• Cybersecurity & Ethical Hacking
• Data Structures & Algorithms
`,experience:()=>`
<span class="text-accent">Experience & Achievements</span>

<span class="text-arch">Key Projects & Contributions:</span>

• <span class="text-arch">Cyber Shield Hackathon</span> - Built ML-powered threat detection
  Achieved 90%+ accuracy in real-time social media analysis

• <span class="text-arch">Help Desk Platform</span> - Investor pitch ready
  Full-stack MERN application with real-time features

• <span class="text-arch">Open Source</span> - Active contributor
  Building developer tools and educational security projects

<span class="text-muted">Looking for internship/collaboration opportunities in:</span>
Full Stack Development | Machine Learning | Cybersecurity
`,contact:()=>`
<span class="text-accent">Get In Touch</span>

<span class="text-arch">Email:</span>      <a href="mailto:${c.email}" class="text-accent">${c.email}</a>
<span class="text-arch">Location:</span>   ${c.location}

<span class="text-muted">Or use the contact form on this site!</span>
Type <span class="text-arch">'social'</span> for social media links.
`,social:()=>`
<span class="text-accent">Social Links</span>

<span class="text-arch">GitHub:</span>    <a href="${c.github}" target="_blank" class="text-accent hover:underline">${c.github}</a>
<span class="text-arch">LinkedIn:</span>  <a href="${c.linkedin}" target="_blank" class="text-accent hover:underline">${c.linkedin}</a>
<span class="text-arch">Twitter:</span>   <a href="${c.twitter}" target="_blank" class="text-accent hover:underline">${c.twitter}</a>

<span class="text-muted">Let's connect and build something amazing!</span>
`,resume:()=>`
<span class="text-accent">Resume</span>

<span class="text-arch">→</span> Download: <a href="${c.resumeLink}" target="_blank" class="text-accent hover:underline">resume.pdf</a>

<span class="text-muted">Note: Update the resume link in terminalCommands.js</span>
`,neofetch:()=>`
<span class="text-arch">                   -\`                    </span><span class="text-accent">${c.name}</span>
<span class="text-arch">                  .o+\`                   </span>──────────────────────────
<span class="text-arch">                 \`ooo/                   </span><span class="text-arch">OS:</span> Arch Linux btw 🐧
<span class="text-arch">                \`+oooo:                  </span><span class="text-arch">Role:</span> ${c.role}
<span class="text-arch">               \`+oooooo:                 </span><span class="text-arch">Education:</span> ${c.education}
<span class="text-arch">               -+oooooo+:                </span><span class="text-arch">Location:</span> ${c.location}
<span class="text-arch">             \`/:-:++oooo+:               </span><span class="text-arch">Shell:</span> portfolio.sh
<span class="text-arch">            \`/++++/+++++++:              </span><span class="text-arch">Theme:</span> Arch Blue
<span class="text-arch">           \`/++++++++++++++:             </span><span class="text-arch">Uptime:</span> Building amazing projects
<span class="text-arch">          \`/+++ooooooooooooo/\`           </span><span class="text-arch">Packages:</span> React, FastAPI, ML
<span class="text-arch">         ./ooosssso++osssssso+\`          </span><span class="text-arch">Terminal:</span> Interactive Portfolio
<span class="text-arch">        .oossssso-\`\`\`\`/ossssss+\`         </span><span class="text-arch">GitHub:</span> anujbolewar
<span class="text-arch">       -osssssso.      :ssssssso.        </span>
<span class="text-arch">      :osssssss/        osssso+++.       </span><span class="text-muted">Fun fact: I use Arch... in my terminal!</span>
<span class="text-arch">     /ossssssss/        +ssssooo/-       </span>
<span class="text-arch">   \`/ossssso+/:-        -:/+osssso+-     </span>
<span class="text-arch">  \`+sso+:-\`                 \`.-/+oso:    </span>
<span class="text-arch"> \`++:.                           \`-/+/   </span>
<span class="text-arch"> .\`                                 \`/   </span>
`,clear:()=>"__CLEAR__"},B=t=>{const n=t.trim().toLowerCase();return n?m[n]?m[n]():`
<span class="text-red-400">Command not found: ${t}</span>

Type <span class="text-arch">'help'</span> to see available commands.
`:""},z=()=>Object.keys(m),C=t=>{const n=t.toLowerCase();return Object.keys(m).filter(r=>r.startsWith(n))},O=()=>`
<span class="text-accent">Welcome to Anuj's Interactive Terminal</span>

Type <span class="text-arch">'help'</span> to see available commands.
Type <span class="text-arch">'neofetch'</span> for a cool surprise!

<span class="text-muted">Portfolio v1.0.0 | Built with React + Vite</span>
`;Object.keys(m).map(t=>{var n;return{command:t,description:((n=m[t]().split(`
`)[1])==null?void 0:n.trim())||""}});const Y=()=>{const[t,n]=o.useState(""),[r,g]=o.useState([]),[h,N]=o.useState([]),[b,f]=o.useState(-1),[d,j]=o.useState(!1),[v,S]=o.useState(!1),[L,k]=o.useState(null),[x,i]=o.useState(""),y=o.useRef(null),w=o.useRef(null),T=o.useRef(null);o.useEffect(()=>{const s=O();g([{type:"output",content:s}])},[]),o.useEffect(()=>{!d&&y.current&&y.current.focus()},[d]),o.useEffect(()=>{w.current&&(w.current.scrollTop=w.current.scrollHeight)},[r]);const I=s=>{if(s.preventDefault(),!t.trim())return;const a=[...r,{type:"command",content:t}];N([...h,t]),f(-1);const p=B(t);g(p==="__CLEAR__"?[]:[...a,{type:"output",content:p}]),n(""),i("")},$=s=>{if(s.key==="ArrowUp"&&(s.preventDefault(),h.length>0)){const a=b===-1?h.length-1:Math.max(0,b-1);f(a),n(h[a])}if(s.key==="ArrowDown"&&(s.preventDefault(),b>=0)){const a=b+1;a<h.length?(f(a),n(h[a])):(f(-1),n(""))}if(s.key==="Tab")if(s.preventDefault(),t){const a=C(t);a.length===1?(n(a[0]),i("")):a.length>1&&i(a.join(", "))}else i(z().join(", "));s.ctrlKey&&s.key==="l"&&(s.preventDefault(),g([]))},E=s=>{const a=s.target.value;if(n(a),a){const p=C(a);p.length>0?i(p[0].substring(a.length)):i("")}else i("")},A=(s,a)=>{const p=s.replace(/<[^>]*>/g,"");navigator.clipboard.writeText(p),k(a),setTimeout(()=>k(null),2e3)},M=()=>{j(!d)},D=()=>{S(!v)};return e.jsxs("section",{id:"terminal",className:"section-spacing relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"}),e.jsxs("div",{className:"container-page relative z-10",children:[e.jsxs(l.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},className:"mb-12 text-center",children:[e.jsx("h2",{className:"text-4xl sm:text-5xl font-bold mb-4",children:e.jsx("span",{className:"text-gradient-arch",children:"Interactive Terminal"})}),e.jsx("p",{className:"text-lg text-muted max-w-2xl mx-auto",children:"Explore my portfolio through a Linux-style terminal interface"}),e.jsx("div",{className:"w-24 h-1 bg-gradient-to-r from-arch to-accent rounded-full mx-auto mt-4"})]}),e.jsxs(l.div,{ref:T,initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},className:`mx-auto transition-all duration-300 ${v?"fixed inset-4 z-50 max-w-none":"max-w-4xl"}`,children:[e.jsxs("div",{className:"terminal overflow-hidden rounded-lg shadow-2xl",children:[e.jsxs("div",{className:"terminal-header bg-panel/90 backdrop-blur px-4 py-3 flex items-center justify-between border-b border-slate-700/50",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(l.button,{onClick:M,whileHover:{scale:1.2},whileTap:{scale:.9},className:"w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors","aria-label":"Minimize"}),e.jsx(l.button,{onClick:D,whileHover:{scale:1.2},whileTap:{scale:.9},className:"w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors","aria-label":"Maximize"}),e.jsx(l.button,{whileHover:{scale:1.2},whileTap:{scale:.9},className:"w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors","aria-label":"Close",onClick:()=>j(!0)})]}),e.jsxs("div",{className:"flex items-center gap-2 font-mono text-sm text-accent",children:[e.jsx(P,{size:16}),e.jsx("span",{children:"anuj@arch:~$"})]}),e.jsx("div",{className:"w-20"})," "]}),e.jsx(_,{children:!d&&e.jsx(l.div,{initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},transition:{duration:.3},className:"overflow-hidden",children:e.jsxs("div",{ref:w,onClick:()=>{var s;return(s=y.current)==null?void 0:s.focus()},className:`font-mono text-sm bg-surface/95 backdrop-blur p-6 overflow-y-auto cursor-text ${v?"h-[calc(100vh-8rem)]":"h-96"}`,children:[r.map((s,a)=>e.jsx("div",{className:"mb-4 group",children:s.type==="command"?e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"terminal-prompt select-none",children:"visitor@anuj:~$"}),e.jsx("span",{className:"text-snow",children:s.content})]}):e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"text-green-400 leading-relaxed whitespace-pre-wrap",dangerouslySetInnerHTML:{__html:s.content}}),e.jsx(l.button,{onClick:()=>A(s.content,a),className:"absolute top-0 right-0 p-2 glass rounded opacity-0 group-hover:opacity-100 transition-opacity",whileHover:{scale:1.1},whileTap:{scale:.9},"aria-label":"Copy output",children:L===a?e.jsx(R,{size:14,className:"text-green-400"}):e.jsx(H,{size:14,className:"text-muted"})})]})},a)),e.jsxs("form",{onSubmit:I,className:"flex items-start gap-2",children:[e.jsx("span",{className:"terminal-prompt select-none",children:"visitor@anuj:~$"}),e.jsxs("div",{className:"flex-1 relative",children:[e.jsx("input",{ref:y,type:"text",value:t,onChange:E,onKeyDown:$,className:"w-full bg-transparent text-snow outline-none font-mono",spellCheck:"false",autoComplete:"off",autoFocus:!0}),x&&t&&e.jsxs("span",{className:"absolute left-0 top-0 text-muted pointer-events-none",children:[t,e.jsx("span",{className:"opacity-50",children:x})]}),e.jsx("span",{className:"terminal-cursor"})]})]}),x&&!t.includes(x)&&e.jsx(l.div,{initial:{opacity:0,y:-5},animate:{opacity:1,y:0},className:"mt-2 text-muted text-xs",children:e.jsxs("span",{className:"opacity-70",children:["Suggestions: ",x]})})]})})})]}),!d&&e.jsx(l.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.5},className:"mt-4 text-center text-sm text-muted font-mono",children:e.jsxs("p",{children:["Type ",e.jsx("span",{className:"text-arch",children:"'help'"})," for commands •"," ",e.jsx("span",{className:"text-arch",children:"↑↓"})," for history •"," ",e.jsx("span",{className:"text-arch",children:"Tab"})," for suggestions •"," ",e.jsx("span",{className:"text-arch",children:"Ctrl+L"})," to clear"]})})]})]})]})};export{Y as default};
