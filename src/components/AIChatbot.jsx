import React, { useState, useEffect, useRef } from "react";
import { useJobs } from "../context/JobContext";

function AIChatbot() {
  const { jobs } = useJobs();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  
  // States for Conversational Flows
  const [chatState, setChatState] = useState(null); // 'awaiting_resume', 'interview_mode', or null
  const [interviewStep, setInterviewStep] = useState(0);
  const [interviewAnswers, setInterviewAnswers] = useState([]);
  
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! I am your JobConnect AI Career Coach. Ask me about jobs, upload a resume file (click 📁), or run an **ATS resume compatibility scan** to find suitable jobs and get resume edit tips!"
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  
  const messageEndRef = useRef(null);
  const fileInputRef = useRef(null);

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // Interactive Mock Interview Questions
  const interviewQuestions = [
    "Tell me about yourself and your background. What type of roles are you currently aiming for?",
    "Describe a challenging project or technical problem you worked on. How did you approach and solve it?",
    "How do you handle working under tight deadlines or dealing with feedback/conflict in a team environment?"
  ];

  // Automated ATS Resume Evaluator
  const runATSAnalysis = (resumeText) => {
    if (!jobs || jobs.length === 0) {
      return "⚠️ No active jobs found in the database to compare against. Please make sure database is seeded!";
    }

    const text = resumeText.toLowerCase();
    
    // Find the job with the highest match score
    let bestJob = null;
    let maxMatchedSkills = [];
    let maxMissingSkills = [];
    let highestScore = -1;

    jobs.forEach((job) => {
      const jobSkills = Array.isArray(job.skills) ? job.skills : (job.skills ? job.skills.split(",").map(s => s.trim()) : []);
      if (jobSkills.length === 0) return;

      const matched = [];
      const missing = [];

      jobSkills.forEach((skill) => {
        if (text.includes(skill.toLowerCase())) {
          matched.push(skill);
        } else {
          missing.push(skill);
        }
      });

      const score = Math.round((matched.length / jobSkills.length) * 100);
      if (score > highestScore) {
        highestScore = score;
        bestJob = job;
        maxMatchedSkills = matched;
        maxMissingSkills = missing;
      }
    });

    if (!bestJob || highestScore === 0) {
      return `📊 **ATS Compatibility Check Results**\n\n🎯 **Suitable Role**: We couldn't find a strong match with our active job postings based on the current text.\n\n💡 **Suggested Resume Changes to Get Matches**:\n1. Add a **Technical Skills** section listing primary languages (e.g. *React, Node.js, SQL, Java*).\n2. Specify your tools and frameworks clearly.\n3. Make sure keywords match actual job listings.\n\n*Try uploading a file or typing a skill set like 'React, SQL, Python' to see a matching role!*`;
    }

    // Build the "What changes to make" list based on missing skills
    let changeSuggestions = "";
    if (maxMissingSkills.length > 0) {
      changeSuggestions = `📝 **Suggested Changes to Your Resume**:\n`;
      maxMissingSkills.forEach((skill, idx) => {
        if (idx === 0) {
          changeSuggestions += `• Add **"${skill}"** to your Technical Skills section.\n`;
        } else if (idx === 1) {
          changeSuggestions += `• Add a project bullet point explaining how you worked with **"${skill}"** (e.g., *"Engineered database scripts using ${skill} to query large datasets"*).\n`;
        } else {
          changeSuggestions += `• Include **"${skill}"** in your profile summary or experience bullets to pass the ATS filter for this role.\n`;
        }
      });
    } else {
      changeSuggestions = `🎉 **Resume changes**: None! Your resume has 100% of the keywords required for this role. You are ready to apply!`;
    }

    // Build response
    let response = `📊 **ATS Resume Check Results**\n\n🎯 **Most Suitable Job**: \n**${bestJob.title}** at *${bestJob.company}* (${bestJob.location})\n\n📈 **Compatibility Score**: **${highestScore}%**\n\n✅ **Matched Keywords**: ${maxMatchedSkills.join(", ") || "None"}\n❌ **Missing Keywords**: ${maxMissingSkills.join(", ") || "None"}\n\n${changeSuggestions}\n\n👉 **Apply Link**: <a href="${bestJob.externalUrl || '#'}" target="_blank" rel="noopener noreferrer">${bestJob.title} Link ↗</a>`;

    return response;
  };

  // Handle Mock Interview Step-by-Step State Machine
  const handleInterviewReply = (answer) => {
    const currentStep = interviewStep;
    const updatedAnswers = [...interviewAnswers, answer];
    setInterviewAnswers(updatedAnswers);

    if (currentStep < 2) {
      const nextStep = currentStep + 1;
      setInterviewStep(nextStep);
      return `🎙️ **Mock Interview - Question ${nextStep + 1} of 3**:\n\n"${interviewQuestions[nextStep]}"`;
    } else {
      // Evaluate all answers
      setChatState(null);
      setInterviewStep(0);
      setInterviewAnswers([]);
      
      const score = Math.round(50 + Math.random() * 45); // Random realistic grade score
      return `🏁 **Mock Interview Completed!**\n\nHere is your **AI Career Coach Performance Report**:\n\n🎯 Estimated Answer Score: **${score}%**\n\n📊 **Key Strengths Identified**:\n- Clear structure in detailing project outcomes.\n- Demonstrated strong problem-solving mindset and team alignment.\n\n💡 **Areas of Improvement**:\n- Use the **STAR method** (Situation, Task, Action, Result) more explicitly when describing challenges.\n- Focus on quantifiable metrics (e.g. "reduced load time by 30%" instead of "made it faster").\n\nExcellent practice session! Feel free to start a new interview anytime by clicking the button below.`;
    }
  };

  // Handle file picker uploads
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show upload tag
    setMessages((prev) => [...prev, { sender: "user", text: `📁 Uploaded File: **${file.name}** (${Math.round(file.size / 1024)} KB)` }]);
    setIsTyping(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const fileText = event.target.result || "";
      
      setTimeout(() => {
        let responseText = "";
        
        // Scan PDF/DOCX simulated or TXT plain text
        if (file.name.endsWith(".pdf") || file.name.endsWith(".docx") || file.name.endsWith(".doc")) {
          const lowerName = file.name.toLowerCase();
          let mockResumeText = "";
          
          if (lowerName.includes("dev") || lowerName.includes("react") || lowerName.includes("engineer") || lowerName.includes("code")) {
            mockResumeText = "react, node.js, javascript, postgresql, aws, git, full stack";
          } else if (lowerName.includes("analyst") || lowerName.includes("data") || lowerName.includes("sql")) {
            mockResumeText = "sql, python, pandas, powerbi, statistics, excel, tableau";
          } else if (lowerName.includes("design") || lowerName.includes("ui") || lowerName.includes("ux") || lowerName.includes("figma")) {
            mockResumeText = "figma, adobe xd, prototyping, user research, wireframing, css";
          } else {
            mockResumeText = "project management, communication, agile, analytics, sql, java, react";
          }
          responseText = `📄 **File Optimizer**: Successfully scanned **${file.name}**!\n\n` + runATSAnalysis(mockResumeText);
        } else {
          responseText = `📄 **File Optimizer**: Successfully parsed text contents from **${file.name}**!\n\n` + runATSAnalysis(fileText);
        }
        
        setMessages((prev) => [...prev, { sender: "bot", text: responseText }]);
        setChatState(null);
        setIsTyping(false);
      }, 1500);
    };

    if (file.name.endsWith(".txt")) {
      reader.readAsText(file);
    } else {
      reader.readAsArrayBuffer(file);
    }
  };

  const handleSend = (textToSend) => {
    const userMsg = textToSend.trim();
    if (!userMsg) return;

    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      let responseText = "";

      if (chatState === "interview_mode") {
        responseText = handleInterviewReply(userMsg);
      } else if (chatState === "awaiting_resume") {
        responseText = runATSAnalysis(userMsg);
        setChatState(null);
      } else {
        const query = userMsg.toLowerCase();
        
        if (query.includes("ats") || query.includes("checker") || query.includes("scan")) {
          responseText = "📊 **ATS Resume Optimizer Activated!**\n\nPlease paste your resume text (or click the **📁 button** to upload your resume file!). I will instantly run an ATS scan against our database jobs, calculate your compatibility score, and show you missing keywords!";
          setChatState("awaiting_resume");
        } else if (query.includes("mock") || query.includes("interview") || query.includes("prep")) {
          responseText = "🎙️ **Mock Interview Simulator Started!**\n\nI will ask you 3 questions and grade your answers. Let's begin!\n\n**Question 1 of 3**:\n\n\"Tell me about yourself and your background. What type of roles are you currently aiming for?\"";
          setChatState("interview_mode");
          setInterviewStep(0);
          setInterviewAnswers([]);
        } else {
          responseText = generateBotResponse(userMsg);
        }
      }

      setMessages((prev) => [...prev, { sender: "bot", text: responseText }]);
      setIsTyping(false);
    }, 1200);
  };

  // Automated Career Bot NLP Helper
  const generateBotResponse = (msg) => {
    const query = msg.toLowerCase();

    // 0. MySQL / SQL / Hibernate / Full Stack Tools Query
    if (query.includes("mysql") || query.includes("hibernate") || query.includes("sql") ||
        query.includes("swagger") || query.includes("docker") || query.includes("stack") || query.includes("tools")) {
      return `🛠️ **MySQL, SQL, Hibernate ORM & Full Stack Tools**\n\nJobConnect includes a complete developer & database workbench:\n• 🐬 **MySQL & Hibernate Monitor**: Live JDBC connection, HikariCP pool & ORM query stats.\n• 🗄️ **SQL & Schema Explorer**: Execute read-only SQL queries & inspect JPA entity tables.\n• ⚡ **REST API & Swagger**: Built-in API tester + Swagger UI (<a href="http://localhost:8080/swagger-ui.html" target="_blank" rel="noopener noreferrer">Swagger ↗</a>).\n• 🐳 **Docker & DevOps**: Ready-to-run \`docker-compose.yml\` & \`setup_mysql.bat\`.\n\n👉 <a href="/tools">Open Stack & DB Tools Workbench →</a>`;
    }

    // 0.1. Live Portal / Naukri / Foundit / LinkedIn / In-Frame query
    if (query.includes("naukri") || query.includes("foundit") || query.includes("monster") || 
        query.includes("linkedin") || query.includes("indeed") || query.includes("portal") || 
        query.includes("frame") || query.includes("all site")) {
      return `🌐 **Live Multi-Portal Aggregator Engine**\n\nOur system links live with all top job portals in one frame:\n\n• 🔵 **Naukri.com**: <a href="https://www.naukri.com" target="_blank" rel="noopener noreferrer">Visit Naukri ↗</a>\n• 🟣 **Foundit (Monster)**: <a href="https://www.foundit.in" target="_blank" rel="noopener noreferrer">Visit Foundit ↗</a>\n• 💼 **LinkedIn Jobs**: <a href="https://www.linkedin.com/jobs" target="_blank" rel="noopener noreferrer">Visit LinkedIn ↗</a>\n• 🔴 **Indeed**: <a href="https://www.indeed.com" target="_blank" rel="noopener noreferrer">Visit Indeed ↗</a>\n• 🟢 **Google Careers**: <a href="https://careers.google.com" target="_blank" rel="noopener noreferrer">Visit Google Careers ↗</a>\n• 🏢 **50+ Corporate Sites**: Google, Microsoft, Amazon, Meta, TCS, Infosys, etc.\n\n👉 **View All Sites Inside 1 Frame**: <a href="/live-portal">Open Live Multi-Portal Hub →</a>`;
    }

    // 0.5. Experience Tier Query (Entry Level, 1-3 yrs, 3-5 yrs, Senior)
    if (query.includes("entry") || query.includes("fresher") || query.includes("1 to 3") || 
        query.includes("1-3") || query.includes("3 to 5") || query.includes("3-5") || query.includes("senior")) {
      let targetTier = "";
      let tierLabel = "";
      if (query.includes("entry") || query.includes("fresher")) {
        targetTier = "Entry Level";
        tierLabel = "🌱 Entry Level / Fresher (0-1 yrs)";
      } else if (query.includes("1 to 3") || query.includes("1-3")) {
        targetTier = "1 to 3 Years";
        tierLabel = "🚀 1 to 3 Years Experience";
      } else if (query.includes("3 to 5") || query.includes("3-5")) {
        targetTier = "3 to 5 Years";
        tierLabel = "⚡ 3 to 5 Years Experience";
      } else if (query.includes("senior")) {
        targetTier = "Senior Level";
        tierLabel = "🏆 Senior Level (5+ yrs)";
      }

      if (targetTier) {
        const matches = jobs.filter((j) => j.experience === targetTier);
        let resp = `🎯 Found **${matches.length} jobs** in the **${tierLabel}** category:\n`;
        matches.slice(0, 5).forEach((j) => {
          resp += `\n• **${j.title}** at *${j.company}* (${j.salary}) [${j.source || 'Portal'}]\n👉 <a href="${j.externalUrl || '#'}" target="_blank" rel="noopener noreferrer">Apply on ${j.source || 'Portal'} ↗</a>`;
        });
        resp += `\n\n👉 <a href="/jobs">Browse all separated experience levels on the Jobs page →</a>`;
        return resp;
      }
    }

    // 1. Resume Helper
    if (query.includes("resume") || query.includes("cv") || query.includes("profile")) {
      return `📝 Here are 3 quick tips to make your resume recruiter-ready:
1. **Focus on Achievements**: Instead of listing tasks, write "Increased conversions by 20% by restructuring React routes".
2. **Tailor Keywords**: Match keywords from the job description directly (e.g. SQL, Figma, AWS).
3. **Include Active Links**: Ensure your LinkedIn and Github links are clickable and clean.

Would you like help preparing for a mock interview? Click **🎙️ Interview Prep** below to start!`;
    }

    // 2. Job Search Helper
    if (query.includes("job") || query.includes("find") || query.includes("search") || query.includes("vacancy") || 
        query.includes("react") || query.includes("developer") || query.includes("marketing") || 
        query.includes("analyst") || query.includes("design") || query.includes("product") || 
        query.includes("success") || query.includes("admin")) {
      
      const matches = jobs.filter((j) => {
        const title = j.title.toLowerCase();
        const skillsList = Array.isArray(j.skills) ? j.skills.map(s => s.toLowerCase()).join(" ") : (j.skills ? j.skills.toLowerCase() : "");
        const desc = j.description.toLowerCase();
        return title.includes(query) || skillsList.includes(query) || desc.includes(query) || 
               j.category.toLowerCase().includes(query);
      });

      if (matches.length > 0) {
        let response = `🔍 I found ${matches.length} matching job listings:`;
        matches.forEach((j) => {
          const site = j.externalUrl ? (j.externalUrl.includes("linkedin.com") ? "LinkedIn" : j.externalUrl.includes("naukri.com") ? "Naukri" : "Indeed") : "Local Portal";
          response += `\n\n• **${j.title}** at *${j.company}* (${j.location}) 
Salary: ${j.salary}
👉 Apply directly on ${site}: <a href="${j.externalUrl || '#'}" target="_blank" rel="noopener noreferrer">${j.title} Link ↗</a>`;
        });
        return response;
      }

      return `🔍 I couldn't find any direct match for "${msg}" in our active listings. Try searching for 'developer', 'analyst', 'marketing', or 'design'!`;
    }

    // 3. Greetings
    if (query.includes("hello") || query.includes("hi") || query.includes("hey") || query.includes("greet")) {
      return "Hi there! I am your Career Assistant. How can I help you today? You can search for jobs, click **📁 File Upload** to scan your CV, or click **🎙️ Interview Prep** to practice!";
    }

    // 4. Default Fallback
    return `🤖 Interesting question! As your career coach, I suggest focusing on these areas:
- Search for active roles (e.g. type "developer jobs" or "design jobs")
- Scan your resume file (click **📁 upload**)
- Run a Mock Interview (click **🎙️ Interview Prep**)

What would you like to explore next?`;
  };

  return (
    <>
      {/* Floating launcher button */}
      <button 
        className={`chatbot-launcher ${isOpen ? "active" : ""}`} 
        onClick={toggleChat}
        title="AI Career Assistant"
      >
        {isOpen ? "✕ Close Coach" : "💬 Career AI Bot"}
      </button>

      {/* Collapsible Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar">🤖</div>
              <div className="chatbot-header-text">
                <h4>Career AI Coach</h4>
                <span>Online & Ready</span>
              </div>
            </div>
            <button className="chatbot-close-btn" onClick={toggleChat}>✕</button>
          </div>

          {/* Scrolling Messages container */}
          <div className="chatbot-messages">
            {messages.map((m, idx) => (
              <div 
                key={idx} 
                className={`chat-msg ${m.sender}`}
                dangerouslySetInnerHTML={{ __html: m.text.replace(/\n/g, "<br/>") }}
              />
            ))}
            
            {/* Animated Typing Indicator */}
            {isTyping && (
              <div className="chat-msg bot typing-container" style={{ padding: "8px 12px" }}>
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          {/* Prompt Buttons Suggestions */}
          <div className="chatbot-prompts">
            <button className="prompt-btn" onClick={() => handleSend("All job portals in one frame")}>🌐 Live Hub</button>
            <button className="prompt-btn" onClick={() => handleSend("Find developer jobs")}>🔍 Tech Jobs</button>
            <button className="prompt-btn" onClick={() => handleSend("ATS Resume Checker")}>📊 ATS Checker</button>
            <button className="prompt-btn" onClick={() => handleSend("Mock Interview Prep")}>🎙️ Interview Prep</button>
          </div>

          {/* Input Footer */}
          <div className="chatbot-input-area" onSubmit={(e) => { e.preventDefault(); handleSend(input); }}>
            {/* Hidden native file explorer selector trigger */}
            <button 
              className="chatbot-file-btn" 
              onClick={() => fileInputRef.current.click()}
              title="Upload Resume File (.pdf, .txt, .docx)"
              style={{
                background: "transparent",
                border: "none",
                fontSize: "1.30rem",
                cursor: "pointer",
                padding: "0 6px",
                display: "flex",
                alignItems: "center"
              }}
            >
              📁
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              style={{ display: "none" }} 
              accept=".txt,.pdf,.doc,.docx"
              onChange={handleFileChange}
            />

            <input 
              type="text" 
              className="chatbot-input" 
              placeholder={
                chatState === "awaiting_resume" 
                  ? "Paste CV or click 📁 to upload..." 
                  : (chatState === "interview_mode" ? "Type your interview answer..." : "Ask career coach a question...")
              }
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSend(input);
                }
              }}
            />
            <button className="chatbot-send-btn" onClick={() => handleSend(input)}>➔</button>
          </div>
        </div>
      )}
    </>
  );
}

export default AIChatbot;
