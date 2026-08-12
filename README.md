# AI Mock Interview

AI Mock Interview is a web-based platform that helps users prepare for technical interviews through AI-powered mock interviews and technical MCQ assessments.

Users can create a customized mock interview by selecting their job role, experience, interview type, and difficulty level. The application generates interview questions using Google Gemini and provides AI-based evaluation and feedback on submitted answers.

The platform also includes a separate MCQ assessment section with AI-generated technical questions.

## Features

### AI Mock Interview

- Create customized mock interviews
- Select job role and experience
- Choose interview type and difficulty
- AI-generated interview questions
- Answer questions using microphone-based speech recognition
- Webcam support during interviews
- Speech-to-text answer transcription
- AI-based answer evaluation
- Rating and feedback for each answer
- Interview history

### MCQ Assessment

- Separate MCQ testing section
- Select job role and technical topics
- Choose difficulty level
- Generate 20 AI-based multiple-choice questions
- 1 mark for each question
- Automatic score calculation
- Percentage and performance result
- MCQ test history

## Technology Stack

### Frontend

- Next.js
- React
- Tailwind CSS
- Lucide React
- React Webcam
- Web Speech API

### Backend

- Next.js API Routes
- Node.js
- MongoDB

### AI

- Google Gemini API

### Authentication

- Clerk Authentication

### Deployment

- Vercel

## How It Works

1. User signs up or logs in.
2. User creates a mock interview by entering the required details.
3. AI generates interview questions based on the selected role and difficulty.
4. User answers the questions using speech input.
5. The answer is converted to text.
6. Google Gemini evaluates the answer.
7. The result and feedback are stored in MongoDB.
8. Users can review their previous interviews from the dashboard.
9. Users can also take a separate 20-question MCQ assessment.
10. MCQ results can be stored and displayed in the dashboard.

## Project Structure

```text
AI-MOCK-INTERVIEW/
│
├── app/
│   ├── api/
│   │   ├── ai/
│   │   ├── answers/
│   │   ├── interviews/
│   │   └── mcq/
│   │
│   ├── dashboard/
│   │   ├── interview/
│   │   ├── mcq/
│   │   └── _components/
│   │
│   ├── sign-in/
│   ├── sign-up/
│   ├── layout.js
│   └── page.js
│
├── components/
│   └── ui/
│
├── lib/
│   ├── db.js
│   └── mongodb.js
│
├── public/
│
├── middleware.js
├── package.json
└── README.md