import { motion } from "framer-motion";
import { BookOpen, CheckCircle2, Clock, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

const translations = {
  en: {
    heading: "Our Korean Language Course",
    description:
      "Start your Korean learning journey here. Interactive lessons and practical exercises will take you from zero to mastery.",
    features: [
      "Interactive lessons",
      "3 sessions per week",
      "Topic preparation",
      "Practical conversations",
    ],
    button: "🚀 Enroll Now",
    duration: "12-Month Program",
  },
  uz: {
    heading: "Bizning Koreys Tili Kursimiz",
    description:
      "Sizning koreys tilini o‘rganish sayohatingiz shu yerdan boshlanadi. Interaktiv darslar va amaliy mashg‘ulotlar bilan 0 dan mukammal darajaga o‘ring.",
    features: [
      "Interaktiv darslar",
      "Haftasiga 3 marotaba",
      "Topic uchun tayyorlov",
      "Amaliy suhbatlar",
    ],
    button: "🚀 Kursga yozilish",
    duration: "12 Oylik Dastur",
  },
  ru: {
    heading: "Наш курс корейского языка",
    description:
      "Начните ваше путешествие в изучении корейского здесь. Интерактивные уроки и практические задания доведут вас до мастерства.",
    features: [
      "Интерактивные уроки",
      "3 раза в неделю",
      "Подготовка по темам",
      "Практические разговоры",
    ],
    button: "🚀 Записаться",
    duration: "12-месячная программа",
  },
  kr: {
    heading: "우리의 한국어 과정",
    description:
      "여기서 한국어 학습 여정을 시작하세요. 인터랙티브 수업과 실습으로 초급에서 완전 숙달까지.",
    features: ["인터랙티브 수업", "주 3회 수업", "주제 준비", "실전 대화"],
    button: "🚀 지금 등록",
    duration: "12개월 과정",
  },
};

export default function CourseSection({ darkMode = false, lang = "en" }) {
  const navigate = useNavigate();

  const featuresIcons = [
    <BookOpen className="w-6 h-6 text-indigo-400" />,
    <Clock className="w-6 h-6 text-pink-400" />,
    <Award className="w-6 h-6 text-yellow-300" />,
    <CheckCircle2 className="w-6 h-6 text-green-400" />,
  ];

  return (
    <section
      id="courses"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden py-20 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-black to-gray-950 text-white"
          : "bg-gradient-to-r from-indigo-100 via-purple-200 to-pink-200 text-gray-900"
      }`}
    >
      {/* ✨ Fon nurlari */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-[900px] h-[900px] bg-indigo-400/20 blur-[200px] rounded-full animate-pulse -top-40 -left-40"></div>
        <div className="absolute w-[700px] h-[700px] bg-pink-400/20 blur-[180px] rounded-full animate-spin-slow bottom-0 right-0"></div>
        <div className="absolute w-[600px] h-[600px] bg-yellow-300/20 blur-[160px] rounded-full animate-bounce-slow top-1/3 left-1/2"></div>
      </div>

      {/* Container */}
      <div className="relative container mx-auto px-6 lg:px-20 grid lg:grid-cols-2 gap-16 items-center z-10">
        {/* Text qismi */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <motion.h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight leading-snug bg-gradient-to-r from-indigo-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent animate-text-shine">
            {translations[lang].heading}
          </motion.h2>

          <motion.p className="text-lg text-gray-200/90 max-w-xl leading-relaxed">
            {translations[lang].description}
          </motion.p>

          {/* Afzalliklar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {translations[lang].features.map((title, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.2 }}
                className="flex items-center gap-3 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md px-4 py-3 rounded-xl border border-gray-400/30 shadow-lg hover:shadow-[0_0_30px_rgba(180,120,255,0.6)] hover:translate-x-2 transition-all group"
              >
                <span className="group-hover:scale-125 transition-transform">
                  {featuresIcons[i]}
                </span>
                <span className="font-medium">{title}</span>
              </motion.div>
            ))}
          </div>

          {/* Kursga yozilish button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/register")}
            className="mt-6 px-10 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white font-bold text-lg shadow-[0_0_20px_rgba(200,100,255,0.6)] hover:shadow-[0_0_40px_rgba(200,100,255,0.9)] transition animate-glow"
          >
            {translations[lang].button}
          </motion.button>
        </motion.div>

        {/* Video qismi */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(200,100,255,0.4)] border border-purple-400/40"
        >
          <video
            src="/courses.mov"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-[420px] lg:h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"></div>
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute top-6 right-6 bg-purple-600/40 px-4 py-2 rounded-xl shadow-md font-semibold text-purple-200"
          >
            {translations[lang].duration}
          </motion.div>
        </motion.div>
      </div>

      {/* 🔥 Custom animatsiyalar */}
      <style>{`
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(200,100,255,0.6), 0 0 40px rgba(200,100,255,0.8); }
          50% { box-shadow: 0 0 30px rgba(200,100,255,0.8), 0 0 60px rgba(200,100,255,1); }
        }
        .animate-glow {
          animation: glow 3s infinite;
        }
        @keyframes text-shine {
          0% { background-position: -200%; }
          100% { background-position: 200%; }
        }
        .animate-text-shine {
          background-size: 200% auto;
          animation: text-shine 6s linear infinite;
        }
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-40px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
