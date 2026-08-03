const fs = require('fs');

const content = `import { Subject, Note, Task, Exam, Flashcard, PrayerTime, Goal90Day, UserProfile } from '../types';

export const initialProfile: UserProfile = {
  name: '',
  email: '',
  institution: '',
  examYear: '',
  avatarUrl: '',
  isLoggedIn: false,
  notifications: {
    master: true,
    studyReminder: true,
    revisionReminder: true,
    prayerReminder: true,
    upcomingTarget: true,
    dailySummary: true,
  },
};

export const initialSubjects: Subject[] = [];
export const initialNotes: Note[] = [];
export const initialTasks: Task[] = [];
export const initialExams: Exam[] = [];
export const initialFlashcards: Flashcard[] = [];
export const initialPrayerTimes: PrayerTime[] = [
  { id: 'fajr', name: 'Fajr', nameBn: 'ফজর', time: '04:18 AM', time24: '04:18', completed: false },
  { id: 'sunrise', name: 'Sunrise', nameBn: 'সূর্যোদয়', time: '05:35 AM', time24: '05:35', completed: false },
  { id: 'dhuhr', name: 'Dhuhr', nameBn: 'জোহর', time: '12:12 PM', time24: '12:12', completed: false },
  { id: 'asr', name: 'Asr', nameBn: 'আসর', time: '04:42 PM', time24: '16:42', completed: false },
  { id: 'maghrib', name: 'Maghrib', nameBn: 'মাগরিব', time: '06:48 PM', time24: '18:48', completed: false },
  { id: 'isha', name: 'Isha', nameBn: 'এশা', time: '08:06 PM', time24: '20:06', completed: false },
];
export const initial30_60_90Goals: Goal90Day[] = [];
`;

fs.writeFileSync('src/data/initialData.ts', content);
