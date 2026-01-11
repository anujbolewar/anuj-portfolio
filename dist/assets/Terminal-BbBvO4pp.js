import{P as i,r as h,j as e,m as j,f as _,A as F,c as z,g as H}from"./index-dZFbYhmV.js";const A=[`<span class="text-accent">👋 Hey there! Welcome to my terminal.</span>

Type <span class="text-arch">'help'</span> to see what I can do, or try <span class="text-arch">'neofetch'</span> for something cool!

<span class="text-muted">Pro tip: I respond to typos with grace 😄</span>`,`<span class="text-accent">🚀 Terminal initialized successfully!</span>

Ready to explore? Type <span class="text-arch">'help'</span> for available commands.
Feeling adventurous? Try <span class="text-arch">'neofetch'</span>!

<span class="text-muted">Built with caffeine and React ☕</span>`,`<span class="text-accent">💻 Welcome aboard, fellow developer!</span>

New here? Start with <span class="text-arch">'help'</span> to see all commands.
Want the full experience? Run <span class="text-arch">'neofetch'</span>!

<span class="text-muted">This terminal has personality (I hope) ✨</span>`,`<span class="text-accent">🎉 Terminal v1.0 - Now with 100% more personality!</span>

Lost? Type <span class="text-arch">'help'</span> for guidance.
Curious? Type <span class="text-arch">'neofetch'</span> for a surprise!

<span class="text-muted">No commands were harmed in the making of this terminal</span>`],D=[`<span class="text-yellow-400">🤔 Hmm, I don't know that command...</span>

But I won't judge! Try <span class="text-arch">'help'</span> to see what I can actually do.`,`<span class="text-yellow-400">😅 Oops! That's not a valid command.</span>

No worries though! Type <span class="text-arch">'help'</span> for a list of my superpowers.`,`<span class="text-yellow-400">🔍 Command not found!</span>

Either you're testing me, or you need <span class="text-arch">'help'</span>. (It's probably the latter)`,`<span class="text-yellow-400">💡 Nice try, but that's not a command I know.</span>

Want to see what I can do? Type <span class="text-arch">'help'</span>!`],I={languages:["Python","JavaScript","TypeScript","HTML5","CSS3"],frameworks:["React","Node.js","Express.js","FastAPI","Tailwind CSS"],databases:["MongoDB","MySQL","PostgreSQL"],ml_ai:["Machine Learning","NLP","scikit-learn","Pandas","NumPy"],tools:["Git","Docker","Vite","JWT","WebSockets","RESTful APIs"],concepts:["Full Stack Development","Microservices","Cybersecurity","Web Scraping"]},W=[{name:"Anti-India Campaign Detection",desc:"ML-powered threat detection with 90%+ accuracy",tech:"Python, NLP, FastAPI",link:"https://github.com/anujbolewar/Cyber_shield_hackathon"},{name:"Help Desk Platform",desc:"Real-time MERN stack communication system",tech:"MongoDB, Express, React, Node.js",link:"https://github.com/anujbolewar/Help-Desk"},{name:"CodeAB Editor",desc:"Browser-based collaborative IDE",tech:"TypeScript, Docker, ML",link:"https://github.com/anujbolewar/Code_AB"},{name:"PhyPhone Dashboard",desc:"Premium sensor visualization dashboard",tech:"HTML5, CSS3, JavaScript",link:"https://github.com/anujbolewar/phyphone-dashboard"}],T={help:()=>`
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
<span class="text-accent">${i.name}</span>
<span class="text-muted">${i.role}</span>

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
  ${I.languages.join(" • ")}

<span class="text-arch">Frameworks & Libraries:</span>
  ${I.frameworks.join(" • ")}

<span class="text-arch">Databases:</span>
  ${I.databases.join(" • ")}

<span class="text-arch">ML & AI:</span>
  ${I.ml_ai.join(" • ")}

<span class="text-arch">Tools & Technologies:</span>
  ${I.tools.join(" • ")}

<span class="text-arch">Core Concepts:</span>
  ${I.concepts.join(" • ")}
`,projects:()=>{let n=`
<span class="text-accent">Featured Projects</span>

`;return W.forEach((t,s)=>{n+=`<span class="text-arch">${s+1}. ${t.name}</span>
   ${t.desc}
   <span class="text-muted">Tech:</span> ${t.tech}
   <span class="text-muted">Link:</span> <a href="${t.link}" target="_blank" class="text-accent hover:underline">${t.link}</a>

`}),n+=`<span class="text-muted">View all projects on GitHub: <a href="${i.github}" target="_blank" class="text-accent">${i.github}</a></span>`,n},education:()=>`
<span class="text-accent">Education</span>

<span class="text-arch">B.Tech in Computer Science & Engineering</span>
<span class="text-muted">Specialization: Artificial Intelligence & Machine Learning</span>
Yeshwantrao Chavan College of Engineering (YCCE), Nagpur
${i.educationYears} | Currently Pursuing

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

<span class="text-arch">Email:</span>      <a href="mailto:${i.email}" class="text-accent">${i.email}</a>
<span class="text-arch">Location:</span>   ${i.location}

<span class="text-muted">Or use the contact form on this site!</span>
Type <span class="text-arch">'social'</span> for social media links.
`,social:()=>`
<span class="text-accent">Social Links</span>

<span class="text-arch">GitHub:</span>    <a href="${i.github}" target="_blank" class="text-accent hover:underline">${i.github}</a>
<span class="text-arch">LinkedIn:</span>  <a href="${i.linkedin}" target="_blank" class="text-accent hover:underline">${i.linkedin}</a>
<span class="text-arch">Twitter:</span>   <a href="${i.twitter}" target="_blank" class="text-accent hover:underline">${i.twitter}</a>

<span class="text-muted">Let's connect and build something amazing!</span>
`,resume:()=>`
<span class="text-accent">Resume</span>

<span class="text-arch">→</span> Download: <a href="${i.resumeLink}" target="_blank" class="text-accent hover:underline">resume.pdf</a>

<span class="text-muted">Note: Resume link is managed in shared constants.</span>
`,neofetch:()=>`
<span class="text-arch">                   -\`                    </span><span class="text-accent">${i.name}</span>
<span class="text-arch">                  .o+\`                   </span>──────────────────────────
<span class="text-arch">                 \`ooo/                   </span><span class="text-arch">OS:</span> Arch Linux btw 🐧
<span class="text-arch">                \`+oooo:                  </span><span class="text-arch">Role:</span> ${i.role}
<span class="text-arch">               \`+oooooo:                 </span><span class="text-arch">Education:</span> ${i.education}
<span class="text-arch">               -+oooooo+:                </span><span class="text-arch">Location:</span> ${i.location}
<span class="text-arch">             \`/:-:++oooo+:               </span><span class="text-arch">Shell:</span> portfolio.sh
<span class="text-arch">            \`/++++/+++++++:              </span><span class="text-arch">Theme:</span> Arch Blue
<span class="text-arch">           \`/++++++++++++++:             </span><span class="text-arch">Uptime:</span> Building amazing projects
<span class="text-arch">          \`/+++ooooooooooooo/\`           </span><span class="text-arch">Packages:</span> React, FastAPI, ML
<span class="text-arch">         ./ooosssso++osssssso+\`          </span><span class="text-arch">Terminal:</span> Interactive Portfolio
<span class="text-arch">        .oossssso-\`\`\`\`/ossssss+\`         </span><span class="text-arch">GitHub:</span> ${i.github.replace("https://github.com/","")}
<span class="text-arch">       -osssssso.      :ssssssso.        </span>
<span class="text-arch">      :osssssss/        osssso+++.       </span><span class="text-muted">Fun fact: I use Arch... in my terminal!</span>
<span class="text-arch">     /ossssssss/        +ssssooo/-       </span>
<span class="text-arch">   \`/ossssso+/:-        -:/+osssso+-     </span>
<span class="text-arch">  \`+sso+:-\`                 \`.-/+oso:    </span>
<span class="text-arch"> \`++:.                           \`-/+/   </span>
<span class="text-arch"> .\`                                 \`/   </span>
`,clear:()=>"__CLEAR__"},O=n=>{const t=n.trim().toLowerCase();return t?T[t]?T[t]():D[Math.floor(Math.random()*D.length)]:""},B=()=>Object.keys(T),R=n=>{const t=n.toLowerCase();return Object.keys(T).filter(s=>s.startsWith(t))},G=()=>A[Math.floor(Math.random()*A.length)];Object.keys(T).map(n=>{var t;return{command:n,description:((t=T[n]().split(`
`)[1])==null?void 0:t.trim())||""}});const Y=()=>{const n=h.useRef(null);return h.useEffect(()=>{const t=n.current;if(!t)return;const s=t.getContext("2d"),x=300,S=x/2,E=x/2,c=120;t.width=x,t.height=x;let m=0;const k=()=>{s.clearRect(0,0,x,x),s.save(),s.translate(S,E),m+=.003;const C=s.createRadialGradient(0,0,c*.5,0,0,c*1.5);C.addColorStop(0,"rgba(6, 182, 212, 0.05)"),C.addColorStop(.5,"rgba(6, 182, 212, 0.02)"),C.addColorStop(1,"rgba(6, 182, 212, 0)"),s.fillStyle=C,s.beginPath(),s.arc(0,0,c*1.5,0,Math.PI*2),s.fill();const N=8;for(let l=0;l<N;l++){const p=Math.PI/N*l-Math.PI/2,r=Math.cos(p)*c,d=Math.sin(p)*c;s.beginPath(),s.strokeStyle=`rgba(6, 182, 212, ${.3+Math.sin(m*2+l)*.1})`,s.lineWidth=1;for(let u=0;u<=Math.PI*2;u+=.1){const g=u+m,b=Math.cos(g)*r,w=Math.sin(g)*r,f=1/(1+w/(c*2)),y=b*f,v=d*f;w>0?s.lineTo(y,v):s.moveTo(y,v)}s.stroke()}const P=16;for(let l=0;l<P;l++){const p=Math.PI*2/P*l;s.beginPath(),s.strokeStyle=`rgba(6, 182, 212, ${.4+Math.sin(m+l*.5)*.15})`,s.lineWidth=1;for(let r=-Math.PI/2;r<=Math.PI/2;r+=.05){const d=p+m,u=Math.cos(r)*c,g=Math.cos(d)*u,b=Math.sin(d)*u,w=Math.sin(r)*c,f=1/(1+b/(c*2)),y=g*f,v=w*f;b>0?s.lineTo(y,v):s.moveTo(y,v)}s.stroke()}s.beginPath(),s.strokeStyle=`rgba(6, 182, 212, ${.6+Math.sin(m*3)*.2})`,s.lineWidth=2;for(let l=0;l<=Math.PI*2;l+=.05){const p=l+m,r=Math.cos(p)*c,d=Math.sin(p)*c,u=1/(1+d/(c*2)),g=r*u,b=0;d>0?s.lineTo(g,b):s.moveTo(g,b)}s.stroke();const $=40;for(let l=0;l<$;l++){const p=Math.random()*Math.PI-Math.PI/2,r=Math.random()*Math.PI*2+m*.5,d=Math.cos(p)*c,u=Math.cos(r)*d,g=Math.sin(r)*d,b=Math.sin(p)*c;if(g>0){const w=1/(1+g/(c*2)),f=u*w,y=b*w,L=.3+(.5+Math.sin(m*5+l)*.5)*.4,a=s.createRadialGradient(f,y,0,f,y,4);a.addColorStop(0,`rgba(6, 182, 212, ${L})`),a.addColorStop(1,"rgba(6, 182, 212, 0)"),s.fillStyle=a,s.beginPath(),s.arc(f,y,4,0,Math.PI*2),s.fill(),s.fillStyle=`rgba(255, 255, 255, ${L*.8})`,s.beginPath(),s.arc(f,y,1,0,Math.PI*2),s.fill()}}s.restore(),requestAnimationFrame(k)};return k(),()=>{s.clearRect(0,0,x,x)}},[]),e.jsxs(j.div,{initial:{opacity:0,scale:.8},whileInView:{opacity:1,scale:1},viewport:{once:!0},transition:{duration:.8,ease:"easeOut"},className:"relative",children:[e.jsx("div",{className:"absolute inset-0 blur-xl opacity-30",children:e.jsx("div",{className:"w-full h-full rounded-full bg-cyan-500/20"})}),e.jsxs("div",{className:"relative",children:[e.jsx("canvas",{ref:n,className:"relative z-10",style:{filter:"drop-shadow(0 0 20px rgba(6, 182, 212, 0.3))"}}),e.jsx("div",{className:"absolute inset-0 pointer-events-none overflow-hidden rounded-full opacity-20",children:e.jsx("div",{className:"scanline-effect"})}),e.jsx("div",{className:"absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400/40"}),e.jsx("div",{className:"absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400/40"}),e.jsx("div",{className:"absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400/40"}),e.jsx("div",{className:"absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400/40"})]}),e.jsx(j.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.5},className:"absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap",children:e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono text-cyan-400/60",children:[e.jsx("span",{className:"w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"}),e.jsx("span",{children:"NETWORK STATUS: ACTIVE"})]})}),e.jsx("div",{className:"absolute inset-0 pointer-events-none",children:[...Array(5)].map((t,s)=>e.jsx(j.div,{className:"absolute w-1 h-1 bg-cyan-400/40 rounded-full",style:{left:`${20+s*15}%`,top:`${10+s*20}%`},animate:{y:[-20,20,-20],opacity:[.2,.6,.2],scale:[.5,1,.5]},transition:{duration:3+s*.5,repeat:1/0,ease:"easeInOut",delay:s*.3}},s))}),e.jsx("style",{jsx:!0,children:`
        .scanline-effect {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            transparent 50%,
            rgba(6, 182, 212, 0.1) 50%
          );
          background-size: 100% 4px;
          animation: scanline 8s linear infinite;
        }

        @keyframes scanline {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
      `})]})},K=()=>{const[n,t]=h.useState(""),[s,x]=h.useState([]),[S,E]=h.useState([]),[c,m]=h.useState(-1),[k,C]=h.useState(!1),[N,P]=h.useState(!1),[$,l]=h.useState(null),[p,r]=h.useState(""),d=h.useRef(null),u=h.useRef(null),g=h.useRef(null);h.useEffect(()=>{const a=G();x([{type:"output",content:a}])},[]),h.useEffect(()=>{!k&&d.current&&d.current.focus()},[k]),h.useEffect(()=>{u.current&&(u.current.scrollTop=u.current.scrollHeight)},[s]);const b=a=>{if(a.preventDefault(),!n.trim())return;const o=[...s,{type:"command",content:n}];E([...S,n]),m(-1);const M=O(n);x(M==="__CLEAR__"?[]:[...o,{type:"output",content:M}]),t(""),r("")},w=a=>{if(a.key==="ArrowUp"&&(a.preventDefault(),S.length>0)){const o=c===-1?S.length-1:Math.max(0,c-1);m(o),t(S[o])}if(a.key==="ArrowDown"&&(a.preventDefault(),c>=0)){const o=c+1;o<S.length?(m(o),t(S[o])):(m(-1),t(""))}if(a.key==="Tab")if(a.preventDefault(),n){const o=R(n);o.length===1?(t(o[0]),r("")):o.length>1&&r(o.join(", "))}else r(B().join(", "));a.ctrlKey&&a.key==="l"&&(a.preventDefault(),x([]))},f=a=>{const o=a.target.value;if(t(o),o){const M=R(o);M.length>0?r(M[0].substring(o.length)):r("")}else r("")},y=(a,o)=>{const M=a.replace(/<[^>]*>/g,"");navigator.clipboard.writeText(M),l(o),setTimeout(()=>l(null),2e3)},v=()=>{C(!k)},L=()=>{P(!N)};return e.jsx("section",{id:"terminal",className:"py-8 px-4",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs(j.div,{initial:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!0},className:"mb-6 text-center",children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-2",children:"Interactive Terminal"}),e.jsx("p",{className:"text-sm text-gray-400",children:"Explore my portfolio through commands"})]}),e.jsxs("div",{className:"flex flex-col lg:flex-row items-start justify-center gap-6 lg:gap-12",children:[e.jsxs(j.div,{ref:g,initial:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!0},className:`transition-all duration-300 flex-shrink-0 w-full ${N?"fixed inset-4 z-50 max-w-none":"lg:w-auto lg:max-w-3xl"}`,children:[e.jsxs("div",{className:"bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden shadow-lg",children:[e.jsxs("div",{className:"bg-[#0f0f0f] px-4 py-3 flex items-center justify-between border-b border-white/5",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:v,className:"w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 active:scale-90 transition-all","aria-label":"Close"}),e.jsx("button",{onClick:v,className:"w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 active:scale-90 transition-all","aria-label":"Minimize"}),e.jsx("button",{onClick:L,className:"w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 active:scale-90 transition-all","aria-label":"Maximize"})]}),e.jsxs("div",{className:"flex items-center gap-2 font-mono text-xs text-gray-400",children:[e.jsx(_,{size:14}),e.jsx("span",{children:"terminal"})]}),e.jsx("div",{className:"w-20"})," "]}),e.jsx(F,{children:!k&&e.jsx(j.div,{initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},transition:{duration:.3},className:"overflow-hidden",children:e.jsxs("div",{ref:u,onClick:()=>{var a;return(a=d.current)==null?void 0:a.focus()},className:`font-mono text-xs bg-black/90 p-4 overflow-y-auto overflow-x-hidden cursor-text leading-relaxed ${N?"h-[calc(100vh-8rem)]":"h-64 sm:h-80"}`,style:{WebkitOverflowScrolling:"touch"},children:[s.map((a,o)=>e.jsx("div",{className:"mb-2 group",children:a.type==="command"?e.jsxs("div",{className:"flex items-center gap-2",style:{height:"1.5rem"},children:[e.jsx("span",{className:"terminal-prompt select-none",children:"visitor@anuj:~$"}),e.jsx("span",{className:"text-snow",style:{fontFamily:"ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace",fontSize:"0.75rem",lineHeight:"1.5rem",height:"1.5rem",padding:0,margin:0,display:"inline-flex",alignItems:"center"},children:a.content})]}):e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"text-green-400 leading-relaxed whitespace-pre-wrap",dangerouslySetInnerHTML:{__html:a.content}}),e.jsx(j.button,{onClick:()=>y(a.content,o),className:"absolute top-0 right-0 p-2 glass rounded opacity-0 group-hover:opacity-100 transition-opacity",whileHover:{scale:1.1},whileTap:{scale:.9},"aria-label":"Copy output",children:$===o?e.jsx(z,{size:14,className:"text-green-400"}):e.jsx(H,{size:14,className:"text-muted"})})]})},o)),e.jsxs("form",{onSubmit:b,className:"flex items-center gap-2",style:{height:"1.5rem"},children:[e.jsx("span",{className:"terminal-prompt select-none",children:"visitor@anuj:~$"}),e.jsxs("div",{className:"flex-1 flex items-center",style:{height:"1.5rem"},children:[e.jsx("input",{ref:d,type:"text",value:n,onChange:f,onKeyDown:w,className:"w-full bg-transparent text-snow outline-none",style:{fontFamily:"ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace",fontSize:"0.75rem",lineHeight:"1.5rem",height:"1.5rem",padding:0,margin:0,border:"none"},spellCheck:"false",autoComplete:"off",autoFocus:!0}),p&&n&&e.jsxs("span",{className:"absolute left-0 top-0 text-muted pointer-events-none",style:{fontFamily:"ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace",fontSize:"0.75rem",lineHeight:"1.5rem"},children:[n,e.jsx("span",{className:"opacity-50",children:p})]})]})]}),p&&!n.includes(p)&&e.jsx(j.div,{initial:{opacity:0,y:-5},animate:{opacity:1,y:0},className:"mt-2 text-muted text-xs",children:e.jsxs("span",{className:"opacity-70",children:["Suggestions: ",p]})})]})})})]}),!k&&e.jsx(j.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:.3},className:"mt-3 text-xs text-gray-500 font-mono px-1",children:e.jsxs("p",{className:"leading-relaxed",children:["Type ",e.jsx("span",{className:"text-emerald-400",children:"'help'"})," for commands •"," ",e.jsx("span",{className:"text-emerald-400 hidden sm:inline",children:"↑↓"}),e.jsx("span",{className:"text-emerald-400 sm:hidden",children:"swipe"})," history •"," ",e.jsx("span",{className:"text-emerald-400",children:"Tab"})," suggestions"]})})]}),!N&&e.jsx("div",{className:"hidden lg:flex items-center justify-center flex-shrink-0",children:e.jsx(Y,{})})]})]})})};export{K as default};
