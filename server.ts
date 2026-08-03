import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI client if API key is present
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey
    ? new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      })
    : null;

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      hasApiKey: !!apiKey,
      timestamp: new Date().toISOString(),
    });
  });

  // 1. AI Explain Topic
  app.post('/api/ai/explain', async (req, res) => {
    const { topic, context, level = 'detailed', language = 'en' } = req.body;

    if (!topic) {
      return res.status(400).json({ error: 'Topic is required' });
    }

    if (!ai) {
      // High-quality fallback explanation if no API key is provided
      const isBn = language === 'bn';
      return res.json({
        explanation: isBn
          ? `### ${topic} এর বিস্তারিত পয়েন্টভিত্তিক ব্যাখ্যা\n\n1. **মূল ধারণা:** ${topic} হলো একটি অত্যন্ত গুরুত্বপূর্ণ শিক্ষণীয় বিষয়।\n2. **গাণিতিক/পদার্থবৈজ্ঞানিক প্রয়োগ:** এই বিষয়টি সমস্যা সমাধানের মূল ভিত্তি নির্দেশ করে।\n3. **বাস্তব উদাহরণ:** বাস্তব জীবনে ইঞ্জিনিয়ারিং, ডেটা সায়েন্স এবং গবেষণায় এর ব্যপক প্রয়োগ রয়েছে।`
          : `### Comprehensive Explanation of ${topic}\n\n1. **Core Concept:** ${topic} plays a pivotal role in understanding fundamental principles.\n2. **Key Formulas & Theorems:** Focus on the step-by-step derivation and boundary conditions.\n3. **Real-world Application:** Widely used in engineering, physics modeling, and algorithmic computation.`,
      });
    }

    try {
      const prompt = `You are a world-class student-focused tutor. Explain the topic "${topic}" to a high-school / university entrance student.
Additional Context: ${context || 'General curriculum'}
Explanation Style: ${level} (Clear, engaging, structured markdown with bullet points and bold key terms).
Language requested: ${language === 'bn' ? 'Bangla (বাংলা)' : 'English'}.
Format the output cleanly in Markdown.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      res.json({ explanation: response.text || 'Unable to generate explanation.' });
    } catch (err: any) {
      console.error('Error in /api/ai/explain:', err);
      res.status(500).json({ error: err.message || 'AI generation failed' });
    }
  });

  // 2. AI Summarize Notes
  app.post('/api/ai/summarize', async (req, res) => {
    const { noteContent, language = 'en' } = req.body;

    if (!noteContent) {
      return res.status(400).json({ error: 'Note content is required' });
    }

    if (!ai) {
      const isBn = language === 'bn';
      return res.json({
        summary: isBn
          ? `### নোট সংক্ষেপন:\n- **প্রধান পয়েন্ট ১:** সূত্রের সঠিক প্রয়োগ নিশ্চিত করুন।\n- **প্রধান পয়েন্ট ২:** সীমান্ত মান ও শর্তাবলি মনে রাখুন।\n- **পরীক্ষার টিপস:** বিগত বছরের প্রশ্নগুলো সমাধান করুন।`
          : `### Note Summary:\n- **Core Takeaway 1:** Master the underlying principles and edge conditions.\n- **Core Takeaway 2:** Focus on formula derivations and step-by-step problem solving.\n- **Exam Strategy:** Solve past board exam papers to test recall speed.`,
      });
    }

    try {
      const prompt = `Summarize the following study notes for quick revision prior to exams:
Note Content:
"${noteContent}"

Language requested: ${language === 'bn' ? 'Bangla (বাংলা)' : 'English'}.
Provide:
1. Executive Summary (2-3 sentences)
2. 3-5 Bullet Point Key Takeaways
3. Common Exam Pitfalls / Formula Shortcuts.
Use Markdown formatting.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      res.json({ summary: response.text || 'Unable to generate summary.' });
    } catch (err: any) {
      console.error('Error in /api/ai/summarize:', err);
      res.status(500).json({ error: err.message || 'AI summarization failed' });
    }
  });

  // 3. AI Generate MCQs
  app.post('/api/ai/generate-mcqs', async (req, res) => {
    const { topic, count = 3, language = 'en' } = req.body;

    if (!ai) {
      return res.json({
        mcqs: [
          {
            id: 'mcq-1',
            question:
              language === 'bn'
                ? `${topic} সংক্রান্ত প্রধান সমীকরণটির আউটপুট কোনটি?`
                : `Which of the following holds true for ${topic || 'Matrices'}?`,
            options:
              language === 'bn'
                ? ['D = 0 হলে কোনো একক সমাধান থাকে না', 'D != 0 হলে অসীম সমাধান থাকে', 'সকল মান সমান', 'কোনোটিই নয়']
                : [
                    'If determinant D = 0, no unique solution exists',
                    'If D != 0, infinite solutions exist',
                    'It is always symmetric',
                    'None of the above',
                  ],
            correctAnswerIndex: 0,
            explanation:
              language === 'bn'
                ? 'যখন নির্ণায়কের মান ০ হয়, তখন ক্রেমারের নিয়মে অননুপাতিক সম্পর্ক তৈরি হয়।'
                : 'A non-zero determinant is required for a unique inverse matrix and unique solution.',
          },
          {
            id: 'mcq-2',
            question:
              language === 'bn'
                ? `বাস্তব ক্ষেত্রে ${topic} প্রয়োগের মূল সুবিধা কোনটি?`
                : `What is a primary real-world application of ${topic || 'Vectors'}?`,
            options:
              language === 'bn'
                ? ['দ্রুত হিসাব সম্পন্ন করা', 'দিক ও মান একসাথে হিসাব করা', 'শুধুমাত্র গ্রাফ তৈরি', 'ডিভাইস ঠাণ্ডা রাখা']
                : [
                    'Analyzing directional quantities in physics & graphics',
                    'Purely scalar addition',
                    'Storing simple integers',
                    'None of the above',
                  ],
            correctAnswerIndex: 0,
            explanation:
              language === 'bn'
                ? 'ভেক্টর একই সাথে মান ও দিক প্রকাশ করে।'
                : 'Vectors represent both magnitude and direction, essential for physics and 3D graphics.',
          },
        ],
      });
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Generate ${count} high-quality multiple choice practice questions for the topic: "${topic}".
Language: ${language === 'bn' ? 'Bangla' : 'English'}.
Ensure question options are realistic and explanation is accurate.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                correctAnswerIndex: { type: Type.INTEGER },
                explanation: { type: Type.STRING },
              },
              required: ['id', 'question', 'options', 'correctAnswerIndex', 'explanation'],
            },
          },
        },
      });

      const mcqs = JSON.parse(response.text || '[]');
      res.json({ mcqs });
    } catch (err: any) {
      console.error('Error in /api/ai/generate-mcqs:', err);
      res.status(500).json({ error: err.message || 'MCQ generation failed' });
    }
  });

  // 4. AI Generate Flashcards
  app.post('/api/ai/generate-flashcards', async (req, res) => {
    const { topic, count = 4, language = 'en' } = req.body;

    if (!ai) {
      return res.json({
        flashcards: [
          {
            id: `fc-gen-1`,
            question:
              language === 'bn'
                ? `${topic} এর মূল সংজ্ঞা কী?`
                : `What is the core definition of ${topic}?`,
            answer:
              language === 'bn'
                ? `${topic} হলো সেই গাণিতিক বা বৈজ্ঞানিক ধারণা যা নির্দিষ্ট নিয়ম মেনে চলে।`
                : `${topic} refers to the foundational principle governing this domain under defined boundary conditions.`,
          },
          {
            id: `fc-gen-2`,
            question:
              language === 'bn'
                ? `কীভাবে ${topic} সমীকরণ সমাধান করা হয়?`
                : `How do you approach solving a problem involving ${topic}?`,
            answer:
              language === 'bn'
                ? '১. প্রদত্ত মান চিহ্নিতকরণ, ২. সঠিক সূত্র প্রয়োগ, ৩. এককের সামঞ্জস্যতা বজায় রাখা।'
                : '1. Identify given variables, 2. Apply the correct formula, 3. Verify units and boundary conditions.',
          },
        ],
      });
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Generate ${count} flashcard question-answer pairs for active recall study on topic: "${topic}".
Language: ${language === 'bn' ? 'Bangla' : 'English'}. Keep answers concise and punchy.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                question: { type: Type.STRING },
                answer: { type: Type.STRING },
              },
              required: ['id', 'question', 'answer'],
            },
          },
        },
      });

      const flashcards = JSON.parse(response.text || '[]');
      res.json({ flashcards });
    } catch (err: any) {
      console.error('Error in /api/ai/generate-flashcards:', err);
      res.status(500).json({ error: err.message || 'Flashcard generation failed' });
    }
  });

  // 5. AI Suggest Revision Plan
  app.post('/api/ai/revision-plan', async (req, res) => {
    const { examName, daysRemaining, subjects, language = 'en' } = req.body;

    if (!ai) {
      return res.json({
        plan:
          language === 'bn'
            ? `### ${daysRemaining} দিনের স্মার্ট রিভিশন রোডম্যাপ:\n- **দিন ১-৩:** কঠিনতম টপিকগুলোর মূল সূত্র ও গাণিতিক সমস্যা সমাধান।\n- **দিন ৪-৬:** মিডিয়াম ডিফিকাল্টি টপিকগুলোর বিগত বছরের বোর্ড প্রশ্ন প্র্যাকটিস।\n- **দিন ৭:** পুরো সিলেবাসের উপর ২টি ফুল লেংথ মক টেস্ট ও ফ্ল্যাশকার্ড অ্যাক্টিভ রিকল।`
            : `### ${daysRemaining}-Day Optimized Revision Roadmap for ${examName || 'Upcoming Exams'}:\n- **Phase 1 (Days 1-${Math.ceil(daysRemaining * 0.4)}):** Focus on highest difficulty topics & core formula derivations.\n- **Phase 2 (Days ${Math.ceil(daysRemaining * 0.4) + 1}-${Math.ceil(daysRemaining * 0.8)}):** Solve past 5 years board question sets under timed conditions.\n- **Phase 3 (Final Days):** Lightweight flashcard active recall, key equations review, and rest.`,
      });
    }

    try {
      const prompt = `Create an optimized spaced repetition revision plan for a student taking exam "${examName}" in ${daysRemaining} days.
Subjects involved: ${JSON.stringify(subjects || ['Math', 'Physics', 'Chemistry'])}.
Language: ${language === 'bn' ? 'Bangla' : 'English'}.
Structure the response with time phases, daily focus recommendations, and active recall tips in clean Markdown.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      res.json({ plan: response.text || 'Unable to generate revision plan.' });
    } catch (err: any) {
      console.error('Error in /api/ai/revision-plan:', err);
      res.status(500).json({ error: err.message || 'Revision plan generation failed' });
    }
  });

  // Vite Dev Server Middleware or Production Static Serve
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
