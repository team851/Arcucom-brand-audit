import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  BarChart3,
  Target,
  Layout,
  Megaphone,
} from "lucide-react";

const quizData = [
  {
    id: "section1",
    title: 'Brand Strategy & Core Identity (The "Why")',
    icon: <Target className="w-6 h-6 text-blue-600" />,
    description:
      "Solving public health and development challenges requires a clear picture of the problem. A typical corporate marketing strategy won’t cut it.",
    questions: [
      "The Core 'Why': Can everyone on your team articulate the exact problem you are solving, your mission, and the core 'Why' behind your organization?",
      "Theory of Change: Do you have a documented 'Theory of Change' that clearly maps how your daily activities lead to long-term societal impact using evidence-backed measures?",
      "Strategic Positioning: Do you know exactly how your organization is perceived in the sector, and do you have a clear strategy to reach the right people who are willing to act?",
      "Narrative Design: Do you have a messaging framework that successfully translates complex policies or data into compelling storytelling and behavior change?",
    ],
  },
  {
    id: "section2",
    title: "Visual Identity & Digital Systems (The Presence)",
    icon: <Layout className="w-6 h-6 text-blue-600" />,
    description:
      "When the tone is wrong, messages distort. You need a credible, global presence that resonates with key stakeholders instantly.",
    questions: [
      "Brand Guidelines: Do you have strict, documented brand guidelines (logo usage, specific colors, typography, tone of voice) that ensure harmonious communications across the board?",
      "Everyday Assets: Are your day-to-day business assets (10-page pitch decks, 1-page fact sheets, letterheads, email signatures) standardized and highly professional?",
      "Digital Templates: Do you have standardized, ready-to-use graphic design templates for social media, banners, and infographics so you don't have to reinvent the wheel?",
      "Web & SEO: Is your website an impact-driven hub (clear 'Donate' journey, optimized for search engines, integrated with email subscriptions) rather than just a digital brochure?",
    ],
  },
  {
    id: "section3",
    title: "Impact Storytelling & Publications (The Heart)",
    icon: <BarChart3 className="w-6 h-6 text-blue-600" />,
    description:
      "Stories, when told right, change hearts. We must humanize data through high-quality creative content that inspires donor action.",
    questions: [
      "Engaging Reports: Are your Annual and Impact Reports engaging, editorial-quality documents, or do they feel like numerically boring spreadsheets?",
      "Humanizing Data: Do you consistently use high-quality creative content to humanize your program data and leave a lasting impression on stakeholders?",
      "Video Presentations: Do you have high-impact video assets (like 2-minute kinetic text videos or full documentaries) that emotionally project your mission?",
      "Inspiring Action: When donors and stakeholders read your publications, do they feel an immediate, inspired urge to fund your work?",
    ],
  },
  {
    id: "section4",
    title: "Integrated Campaigns & Mobilization (The Movement)",
    icon: <Megaphone className="w-6 h-6 text-blue-600" />,
    description:
      "Organisations often overlook communication campaigns. You need human-centric online and on-ground campaigns that build trust and transform into movements.",
    questions: [
      "Campaign Strategy: Do you devote sufficient resources to planning measurable, vision-aligned communication campaigns, complete with clear concept notes?",
      "Digital Amplification: Are you successfully generating conversations online through integrated channels (Social Reels, Email Newsletters, Twitter/X trending campaigns)?",
      "Event Management: Do you successfully execute both virtual events (webinars) and on-ground events for advocacy and fundraising?",
      "Grassroots Action: Do you have a streamlined way to deploy volunteers on the ground (e.g., via platforms like Health Volunteers) to turn digital campaigns into real grassroots movements?",
    ],
  },
];

const scoringOptions = [
  { value: 0, label: "Not at all", desc: "We don't have this." },
  { value: 1, label: "Somewhat", desc: "Exists but rarely used/unclear." },
  { value: 2, label: "Mostly", desc: "Done well, room for improvement." },
  { value: 3, label: "Absolutely", desc: "Fully documented & effective." },
];

export default function BrandAuditTool() {
  const [started, setStarted] = useState(false);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [userData, setUserData] = useState({ name: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalQuestions = quizData.reduce(
    (acc, section) => acc + section.questions.length,
    0
  );
  const currentGlobalQuestion = answers.length + 1;
  const progressPercentage =
    ((currentGlobalQuestion - 1) / totalQuestions) * 100;

  const currentSection = quizData[currentSectionIndex];
  const currentQuestionText = currentSection.questions[currentQuestionIndex];

  const handleAnswer = (score) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);

    if (currentQuestionIndex < currentSection.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else if (currentSectionIndex < quizData.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
      setCurrentQuestionIndex(0);
    } else {
      setShowLeadForm(true);
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const totalScore = answers.reduce((a, b) => a + b, 0);

    const payload = {
      name: userData.name,
      email: userData.email,
      score: totalScore,
      answers: JSON.stringify(answers),
    };

    try {
      // ⚠️ RISHI: PASTE YOUR MAKE.COM WEBHOOK URL HERE BELOW ⚠️
      // Keep the single quotes around the link!
      await fetch(
        "https://hook.eu1.make.com/9964onk35kofrp6os0jtpnlab9a1qtdu",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
    } catch (error) {
      console.error("Error saving lead:", error);
    }

    // Show the results after form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowLeadForm(false);
      setIsCompleted(true);
    }, 1000);
  };

  const getResult = () => {
    const totalScore = answers.reduce((a, b) => a + b, 0);

    if (totalScore <= 16) {
      return {
        score: totalScore,
        tier: "The Foundation Building Stage",
        whereYouStand:
          "You are doing vital work on the ground, but your brand and digital presence are holding you back from the funding you deserve. Your messaging might be confusing to outsiders, and your visual identity lacks the credibility needed for major grants.",
        whatToDo:
          "Stop worrying about running campaigns or making documentaries just yet. You need to build a rock-solid foundation.",
        solutionTitle: "The Arcucom Solution",
        solutionText:
          "You need our Brand Strategy & Core Identity and Visual Identity & Digital Systems packages. We need to define your Theory of Change, build your 6-page impact website, and equip your team with professional brand guidelines and pitch decks.",
        color: "text-amber-600",
        bg: "bg-amber-50",
        border: "border-amber-200",
      };
    } else if (totalScore <= 32) {
      return {
        score: totalScore,
        tier: "The Growth & Storytelling Stage",
        whereYouStand:
          "You have a decent foundation and your team knows what they are doing. However, your data is likely getting lost in translation. Your annual reports might be a bit dry, and you aren't consistently moving donors to action because your storytelling lacks emotional punch and strategic digital amplification.",
        whatToDo:
          "It's time to humanize your data and start projecting your mission effectively to the outside world.",
        solutionTitle: "The Arcucom Solution",
        solutionText:
          "You need our Impact Storytelling & Publications services. Let us transform your data into beautifully editorialized Annual Reports and high-impact 2-minute video presentations that make donors want to write a check.",
        color: "text-blue-600",
        bg: "bg-blue-50",
        border: "border-blue-200",
      };
    } else {
      return {
        score: totalScore,
        tier: "The Scale & Movement Stage",
        whereYouStand:
          "Congratulations! You have a highly credible brand, a clear Theory of Change, and great storytelling assets. The only thing standing between you and massive scale is mobilization.",
        whatToDo:
          "It’s time to stop acting like a standard non-profit and start acting like a movement. You need to generate widespread conversations and mobilize the masses.",
        solutionTitle: "The Arcucom Solution",
        solutionText:
          "Let’s execute Integrated Campaigns & Mobilization. We will build end-to-end advocacy campaigns, handle your Twitter trending strategies, and use our Health Volunteers platform to deploy on-ground grassroots support.",
        color: "text-emerald-600",
        bg: "bg-emerald-50",
        border: "border-emerald-200",
      };
    }
  };

  const restartQuiz = () => {
    setStarted(false);
    setCurrentSectionIndex(0);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setIsCompleted(false);
    setShowLeadForm(false);
    setUserData({ name: "", email: "" });
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-900">
        <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-blue-600 p-8 text-white text-center">
            <h1 className="text-4xl font-bold mb-4 tracking-tight">
              The Arcucom Non-Profit Brand & Impact Audit
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Uncover the hidden bottlenecks in your non-profit's growth and
              fundraising in less than 3 minutes.
            </p>
          </div>
          <div className="p-8 md:p-12">
            <div className="space-y-6 text-lg text-slate-600 mb-10">
              <p>
                Are you struggling to scale your impact, secure major grants, or
                communicate your "why" to donors?
              </p>
              <p>
                This 16-question audit is designed specifically for public
                health and development NGOs. It evaluates your organization
                across 4 critical pillars:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <li className="flex items-center space-x-3">
                  <Target className="text-blue-600 w-5 h-5" />{" "}
                  <span className="font-medium text-slate-800">
                    Brand Strategy
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <Layout className="text-blue-600 w-5 h-5" />{" "}
                  <span className="font-medium text-slate-800">
                    Visual Identity
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <BarChart3 className="text-blue-600 w-5 h-5" />{" "}
                  <span className="font-medium text-slate-800">
                    Impact Storytelling
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <Megaphone className="text-blue-600 w-5 h-5" />{" "}
                  <span className="font-medium text-slate-800">
                    Campaigns & Mobilization
                  </span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setStarted(true)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 text-lg shadow-lg hover:shadow-blue-600/30"
            >
              <span>Start the Free Audit</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-center text-sm text-slate-400 mt-6">
              Takes approx. 3 minutes • Instant results
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (showLeadForm) {
    return (
      <div className="min-h-screen bg-slate-50 flex py-12 px-4 justify-center items-center font-sans">
        <div className="max-w-lg w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Audit Complete!
            </h2>
            <p className="text-slate-600 text-lg">
              Enter your details below to instantly unlock your score and custom
              action plan.
            </p>
          </div>

          <form onSubmit={handleLeadSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="Jane Doe"
                value={userData.name}
                onChange={(e) =>
                  setUserData({ ...userData, name: e.target.value })
                }
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Work Email
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="jane@nonprofit.org"
                value={userData.email}
                onChange={(e) =>
                  setUserData({ ...userData, email: e.target.value })
                }
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 text-lg shadow-lg"
            >
              <span>
                {isSubmitting ? "Analyzing Results..." : "See My Score"}
              </span>
              {!isSubmitting && <ArrowRight className="w-5 h-5" />}
            </button>
            <p className="text-center text-xs text-slate-400 mt-4">
              We respect your privacy. No spam, ever.
            </p>
          </form>
        </div>
      </div>
    );
  }

  if (isCompleted) {
    const result = getResult();
    return (
      <div className="min-h-screen bg-slate-50 flex py-12 px-4 justify-center font-sans">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-10">
            <h2 className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-2">
              Audit Complete
            </h2>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              Your Brand Impact Score
            </h1>
          </div>

          <div
            className={`bg-white rounded-3xl shadow-xl overflow-hidden border-2 ${result.border} mb-8`}
          >
            <div
              className={`${result.bg} p-8 text-center border-b ${result.border}`}
            >
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-sm mb-4">
                <span className={`text-4xl font-bold ${result.color}`}>
                  {result.score}
                </span>
                <span className="text-slate-400 text-xl">/48</span>
              </div>
              <h3 className={`text-2xl font-bold mb-2 ${result.color}`}>
                {result.tier}
              </h3>
            </div>

            <div className="p-8 md:p-10 space-y-8">
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-3 flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-2 text-slate-400" /> Where
                  you stand
                </h4>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {result.whereYouStand}
                </p>
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-3 flex items-center">
                  <Target className="w-5 h-5 mr-2 text-slate-400" /> What you
                  need to do
                </h4>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {result.whatToDo}
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h4 className="text-lg font-bold text-blue-600 mb-3 flex items-center">
                  <Layout className="w-5 h-5 mr-2" /> {result.solutionTitle}
                </h4>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {result.solutionText}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8 text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Ready to unlock your non-profit's potential?
            </h3>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
              Don't let poor messaging or design hold back your impact. Let's
              discuss your audit results and map out a tailored strategy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* ⚠️ RISHI: PASTE YOUR CALENDLY LINK HERE BELOW ⚠️ */}
              <a
                href="https://calendar.app.google/SJUeZB13am7vd1dF6"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 text-lg shadow-lg hover:shadow-blue-600/30 inline-flex items-center justify-center"
              >
                Book a Free Discovery Call
              </a>

              <button
                onClick={restartQuiz}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-4 px-8 rounded-xl transition-all duration-200 text-lg"
              >
                Retake Audit
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <div className="h-2 bg-slate-200 w-full fixed top-0 left-0 z-50">
        <div
          className="h-full bg-blue-600 transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <div className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-8 flex flex-col justify-center mt-8">
        <div className="mb-8 md:mb-12">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              {currentSection.icon}
            </div>
            <div>
              <p className="text-sm font-bold tracking-widest text-slate-400 uppercase">
                Section {currentSectionIndex + 1} of 4
              </p>
              <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                {currentSection.title}
              </h2>
            </div>
          </div>
          <p className="text-slate-600 italic border-l-4 border-blue-200 pl-4">
            {currentSection.description}
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 md:p-10">
          <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-semibold mb-4">
              Question {currentGlobalQuestion} of {totalQuestions}
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
              {currentQuestionText}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scoringOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className="group text-left p-6 rounded-2xl border-2 border-slate-100 hover:border-blue-600 hover:bg-blue-50 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-500 font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        {option.value}
                      </span>
                      <span className="font-bold text-slate-900 text-lg">
                        {option.label}
                      </span>
                    </div>
                    <p className="text-slate-500 text-sm group-hover:text-blue-700">
                      {option.desc}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 transform group-hover:translate-x-1 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
