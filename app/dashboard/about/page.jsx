import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  User,
  Sparkles,
} from "lucide-react";

function AboutDeveloper() {
  return (
    <div className="p-5 md:p-10 max-w-5xl mx-auto">

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="font-bold text-3xl md:text-4xl">
          About the Developer
        </h1>

        <p className="text-gray-500 mt-2">
          Get to know the developer behind AI Mock Interview
        </p>
      </div>

      {/* Developer Card */}
      <div className="border rounded-2xl p-6 md:p-10 shadow-sm">

        <div className="flex flex-col items-center text-center">

          {/* Photo */}
          <div className="w-28 h-28 rounded-full overflow-hidden mb-5 border-4 border-blue-100">
  <Image
    src="/pankaj.jpg"
    alt="Pankaj Shah"
    width={112}
    height={112}
    className="w-full h-full object-cover"
  />
</div>

          <h2 className="text-2xl font-bold">
            Pankaj Shah
          </h2>

          <p className="text-gray-500 mt-1">
            B.Tech Computer Science
          </p>

          <p className="text-blue-600 font-semibold mt-2">
            AI & Full-Stack Developer
          </p>

          <p className="text-gray-600 max-w-2xl mt-5 leading-7">
            I’m a Computer Science student interested in
            AI, web development, and software engineering.
            I enjoy building practical applications that
            combine modern web technologies with AI to solve
            real-world problems.
          </p>

        </div>

        {/* About Project */}
        <div className="border-t mt-10 pt-8">

          <div className="flex items-center gap-2">
            <Sparkles className="text-blue-600" />

            <h2 className="font-bold text-xl">
              About This Project
            </h2>
          </div>

          <p className="text-gray-600 mt-3 leading-7">
            AI Mock Interview is designed to help students
            and job seekers practice technical interviews
            through AI-powered mock interviews and technical
            assessments.
          </p>

          <p className="text-gray-600 mt-3 leading-7">
            The platform provides AI-generated interview
            questions, speech-based answers, AI evaluation,
            feedback, and technical MCQ assessments.
          </p>

        </div>

        {/* Technology */}
        <div className="border-t mt-8 pt-8">

          <div className="flex items-center gap-2">
            <Code2 className="text-blue-600" />

            <h2 className="font-bold text-xl">
              Technology
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 mt-5">

            {[
              "Next.js",
              "React",
              "MongoDB",
              "Gemini AI",
              "Clerk",
              "Tailwind CSS",
              "Vercel",
            ].map((technology) => (
              <span
                key={technology}
                className="px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium"
              >
                {technology}
              </span>
            ))}

          </div>

        </div>

        {/* Skills */}
        <div className="border-t mt-8 pt-8">

          <h2 className="font-bold text-xl">
            Skills
          </h2>

          <div className="flex flex-wrap gap-3 mt-5">

            {[
              "Java",
              "DSA",
              "JavaScript",
              "React",
              "Next.js",
              "MongoDB",
              "AI/ML",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium"
              >
                {skill}
              </span>
            ))}

          </div>

        </div>

        {/* Connect */}
        <div className="border-t mt-8 pt-8">

          <div className="flex items-center gap-2">
            <Mail className="text-blue-600" />

            <h2 className="font-bold text-xl">
              Connect With Me
            </h2>
          </div>

          <div className="flex flex-wrap gap-4 mt-5">

            <a
              href="https://github.com/Pankajshah00"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border rounded-lg px-5 py-3 hover:bg-gray-50 transition"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/pankajshah04"
              className="flex items-center gap-2 border rounded-lg px-5 py-3 hover:bg-gray-50 transition"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>

            <a
              href="mailto:pankaj92shah@gmail.com:"
              className="flex items-center gap-2 border rounded-lg px-5 py-3 hover:bg-gray-50 transition"
            >
              <Mail className="w-5 h-5" />
              Email
            </a>

          </div>

        </div>

      </div>

      {/* Back */}
      <div className="text-center mt-8">

        <Link
          href="/dashboard"
          className="text-blue-600 hover:underline"
        >
          ← Back to Dashboard
        </Link>

      </div>

    </div>
  );
}

export default AboutDeveloper;