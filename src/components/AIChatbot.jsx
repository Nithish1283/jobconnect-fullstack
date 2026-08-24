import React, { useState, useEffect, useRef } from "react";
import { useJobs } from "../context/JobContext";

function AIChatbot() {
  const { jobs } = useJobs();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [chatState, setChatState] = useState(null); // 'awaiting_resume' or null
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! I am your JobConnect AI Career Coach. Ask me about active jobs, resume tips, or run an **ATS resume compatibility scan**!"
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messageEndRef = useRef(null);

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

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
      // Split the job's skills string/array into keywords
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
      return `📊 **ATS Analysis Results**\n\nMatch Score: **0%**\n\nWe couldn't find a strong match with our active job postings. \n\n💡 *Tip*: Make sure to list specific technical skills like **React, Node.js, SQL, Excel, or Figma** in your resume text!`;
    }

    // Build visual response
    let response = `📊 **ATS Compatibility Check Results**\n\nTarget Role: **${bestJob.title}** at *${bestJob.company}*\n\n🎯 Compatibility Score: **${highestScore}%**\n\n✅ **Matched Skills**: ${maxMatchedSkills.join(", ") || "None"}\n❌ **Missing Keywords (Add these to pass ATS)**: ${maxMissingSkills.join(", ") || "None"}\n\n📝 **Career Coach Feedback**:\n${highestScore >= 80 
      ? "🌟 Your resume is highly optimized for this role! Go ahead and apply."
      : highestScore >= 50
      ? "👍 Good match, but you should add the missing keywords to improve your chances."
      : "⚠️ Low match. We recommend editing your skills section to include the missing keywords before submitting."}`;

    return response;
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

      if (chatState === "awaiting_resume") {
        responseText = runATSAnalysis(userMsg);
        setChatState(null);
      } else {
        const query = userMsg.toLowerCase();
        if (query.includes("ats") || query.includes("checker") || query.includes("scan")) {
          responseText = "📊 **ATS Resume Optimizer Activated!**\n\nPlease paste your resume text (or list your core skills, e.g. *'React, SQL, Python, Excel'*) into the chat. I will instantly run an ATS scan against our database jobs, calculate your compatibility score, and show you missing keywords!";
          setChatState("awaiting_resume");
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

    // 1. Resume Helper
    if (query.includes("resume") || query.includes("cv") || query.includes("profile")) {
      return `📝 Here are 3 quick tips to make your resume recruiter-ready:
1. **Focus on Achievements**: Instead of listing tasks, write "Increased conversions by 20% by restructuring React routes".
2. **Tailor Keywords**: Match keywords from the job description directly (e.g. SQL, Figma, AWS).
3. **Include Active Links**: Ensure your LinkedIn and Github links are clickable and clean.

Would you like help preparing for a mock interview? Type 'interview' to start!`;
    }

    // 2. Interview Prep Helper
    if (query.includes("interview") || query.includes("prep") || query.includes("mock")) {
      return `🎙️ Let's practice! Here are 3 common interview questions you should prepare:
1. **Behavioral**: "Tell me about a time you handled a conflict in a development sprint."
2. **Technical**: "What are the performance differences between stateful components and caching strategies?"
3. **General**: "Why do you want to work at this specific company?"

Try drafting a response, or ask me to find jobs by typing 'find React jobs'!`;
    }

    // 3. Job Search Helper
    if (query.includes("job") || query.includes("find") || query.includes("search") || query.includes("vacancy") || 
        query.includes("react") || query.includes("developer") || query.includes("marketing") || 
        query.includes("analyst") || query.includes("design") || query.includes("product") || 
        query.includes("success") || query.includes("admin")) {
      
      // Look for matches in seeded database jobs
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

    // 4. Greetings
    if (query.includes("hello") || query.includes("hi") || query.includes("hey") || query.includes("greet")) {
      return "Hi there! I am your Career Assistant. How can I help you today? You can ask me to 'find React jobs', 'give resume tips', or click the 'ATS Checker' to optimize your CV!";
    }

    // 5. Default Fallback
    return `🤖 Interesting question! As your career coach, I suggest focusing on these areas:
- Search for active roles (e.g. type "developer jobs" or "design jobs")
- Request resume feedback (type "resume guide")
- Practice for applications (type "interview questions")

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
            <button className="prompt-btn" onClick={() => handleSend("Find developer jobs")}>🔍 Tech Jobs</button>
            <button className="prompt-btn" onClick={() => handleSend("ATS Resume Checker")}>📊 ATS Checker</button>
            <button className="prompt-btn" onClick={() => handleSend("Mock interview questions")}>🎙️ Interview Prep</button>
          </div>

          {/* Input Footer */}
          <div className="chatbot-input-area" onSubmit={(e) => { e.preventDefault(); handleSend(input); }}>
            <input 
              type="text" 
              className="chatbot-input" 
              placeholder={chatState === "awaiting_resume" ? "Paste resume text here..." : "Ask career coach a question..."}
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
