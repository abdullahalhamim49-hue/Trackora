const fs = require('fs');
let content = fs.readFileSync('src/types.ts', 'utf8');

const targetProfile = `  notifications: {
    master: boolean;
    studyReminder: boolean;
    revisionReminder: boolean;
    prayerReminder: boolean;
    upcomingTarget: boolean;
    dailySummary: boolean;
  };
}`;

const newProfile = `  notifications: {
    master: boolean;
    studyReminder: boolean;
    revisionReminder: boolean;
    prayerReminder: boolean;
    upcomingTarget: boolean;
    dailySummary: boolean;
  };
  gamificationOffsets?: {
    tasks: number;
    targets: number;
  };
}`;

content = content.replace(targetProfile, newProfile);
fs.writeFileSync('src/types.ts', content);
