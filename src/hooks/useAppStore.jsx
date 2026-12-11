import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_ARTICLES,
  INITIAL_MAGAZINES,
  INITIAL_VOICE_SUBMISSIONS,
  INITIAL_POLLS,
  INITIAL_EVENTS,
  INITIAL_ALUMNI,
  INITIAL_PROBLEMS,
  INITIAL_FAQS,
  INITIAL_LEADERBOARD,
  INITIAL_DISPLAY_CONFIG,
} from '../data/seedData';
import { generateId } from '../utils/helpers';

const STORAGE_KEY = 'techno_njr_news_v9_state';

function loadPersisted(key, fallback) {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}_${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function savePersisted(key, value) {
  try {
    localStorage.setItem(`${STORAGE_KEY}_${key}`, JSON.stringify(value));
  } catch {
    // Handle localStorage quota gracefully for large media/PDF payloads
  }
}

const AppStoreContext = createContext(null);

export function AppStoreProvider({ children }) {
  const [articles, setArticles] = useState(() => loadPersisted('articles', INITIAL_ARTICLES));
  const [magazines, setMagazines] = useState(() => loadPersisted('magazines', INITIAL_MAGAZINES));
  const [voiceSubmissions, setVoiceSubmissions] = useState(() =>
    loadPersisted('voiceSubmissions', INITIAL_VOICE_SUBMISSIONS)
  );
  const [polls, setPolls] = useState(() => loadPersisted('polls', INITIAL_POLLS));
  const [votedPolls, setVotedPolls] = useState(() => loadPersisted('votedPolls', {}));
  const [events, setEvents] = useState(() => loadPersisted('events', INITIAL_EVENTS));
  const [eventReminders, setEventReminders] = useState(() => loadPersisted('eventReminders', ['evt-1']));
  const [alumni, setAlumni] = useState(() => loadPersisted('alumni', INITIAL_ALUMNI));
  const [problems, setProblems] = useState(() => loadPersisted('problems', INITIAL_PROBLEMS));
  const [faqs, setFaqs] = useState(() => loadPersisted('faqs', INITIAL_FAQS));
  const [leaderboard, setLeaderboard] = useState(() => loadPersisted('leaderboard', INITIAL_LEADERBOARD));
  const [displayConfig, setDisplayConfig] = useState(() =>
    loadPersisted('displayConfig', INITIAL_DISPLAY_CONFIG)
  );
  const [bookmarks, setBookmarks] = useState(() => loadPersisted('bookmarks', ['art-1']));
  const [magazineBookmarks, setMagazineBookmarks] = useState(() =>
    loadPersisted('magazineBookmarks', {})
  );
  const [magazineProgress, setMagazineProgress] = useState(() =>
    loadPersisted('magazineProgress', { 'mag-vol-12': 2 })
  );
  const [readingHistory, setReadingHistory] = useState(() =>
    loadPersisted('readingHistory', [
      { articleId: 'art-1', visitedAt: '2026-12-09T10:15:00Z', progress: 100 },
      { articleId: 'art-3', visitedAt: '2026-12-09T14:20:00Z', progress: 75 },
    ])
  );
  const [language, setLanguage] = useState(() => loadPersisted('language', 'en'));
  const [currentUser, setCurrentUser] = useState(() =>
    loadPersisted('currentUser', {
      name: 'Vineet Kumar Prajapat',
      email: 'vineet.prajapat@technonjr.org',
      department: 'B.Tech CSE • II Year',
      role: 'editor',
      points: 780,
      loggedIn: true,
    })
  );
  const [dismissedPopupId, setDismissedPopupId] = useState(() =>
    loadPersisted('dismissedPopupId', '')
  );
  const [notifications, setNotifications] = useState(() =>
    loadPersisted('notifications', [
      {
        id: 'n-1',
        text: 'Techno Chronicle Vol. 12 is now live in the 3D Digital Magazine Library.',
        time: '2h ago',
        read: false,
      },
      {
        id: 'n-2',
        text: 'Your Editorial Studio workspace is ready for Winter 2026 submissions.',
        time: '5h ago',
        read: false,
      },
    ])
  );
  const [quizScores, setQuizScores] = useState(() => loadPersisted('quizScores', []));
  const [documentDrafts, setDocumentDrafts] = useState(() =>
    loadPersisted('documentDrafts', [
      {
        id: 'doc-1',
        name: 'Winter-Editorial-Brief.md',
        format: 'markdown',
        content: `# TECHNO NJR NEWS — Winter 2026 Editorial Brief\n\n## Lead Package\nCover the ₹45L autonomous drone fleet grant with quotes from faculty and student flight-controller leads.\n\n## Deadlines\n- Draft lock: Dec 11, 2026\n- Magazine 3D flipbook export: Dec 13, 2026\n`,
        updatedAt: '2026-12-09T09:00:00Z',
        versions: [
          {
            id: 'v-1',
            timestamp: '2026-12-08T18:00:00Z',
            label: 'Initial outline',
            content: '# TECHNO NJR NEWS — Winter 2026 Editorial Brief\n\nInitial planning notes for Winter edition.',
          },
        ],
      },
    ])
  );
  const [globalSearch, setGlobalSearch] = useState('');

  // Persist to localStorage
  useEffect(() => savePersisted('articles', articles), [articles]);
  useEffect(() => savePersisted('magazines', magazines), [magazines]);
  useEffect(() => savePersisted('voiceSubmissions', voiceSubmissions), [voiceSubmissions]);
  useEffect(() => savePersisted('polls', polls), [polls]);
  useEffect(() => savePersisted('votedPolls', votedPolls), [votedPolls]);
  useEffect(() => savePersisted('events', events), [events]);
  useEffect(() => savePersisted('eventReminders', eventReminders), [eventReminders]);
  useEffect(() => savePersisted('alumni', alumni), [alumni]);
  useEffect(() => savePersisted('problems', problems), [problems]);
  useEffect(() => savePersisted('faqs', faqs), [faqs]);
  useEffect(() => savePersisted('leaderboard', leaderboard), [leaderboard]);
  useEffect(() => savePersisted('displayConfig', displayConfig), [displayConfig]);
  useEffect(() => savePersisted('bookmarks', bookmarks), [bookmarks]);
  useEffect(() => savePersisted('magazineBookmarks', magazineBookmarks), [magazineBookmarks]);
  useEffect(() => savePersisted('magazineProgress', magazineProgress), [magazineProgress]);
  useEffect(() => savePersisted('readingHistory', readingHistory), [readingHistory]);
  useEffect(() => savePersisted('language', language), [language]);
  useEffect(() => savePersisted('currentUser', currentUser), [currentUser]);
  useEffect(() => savePersisted('dismissedPopupId', dismissedPopupId), [dismissedPopupId]);
  useEffect(() => savePersisted('notifications', notifications), [notifications]);
  useEffect(() => savePersisted('quizScores', quizScores), [quizScores]);
  useEffect(() => savePersisted('documentDrafts', documentDrafts), [documentDrafts]);

  const addNotification = useCallback((text) => {
    setNotifications((prev) => [
      { id: generateId('notif'), text, time: 'Just now', read: false },
      ...prev.slice(0, 14),
    ]);
  }, []);

  const toggleBookmark = useCallback((articleId) => {
    setBookmarks((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [articleId, ...prev]
    );
  }, []);

  const recordReadingHistory = useCallback((articleId) => {
    setReadingHistory((prev) => {
      const filtered = prev.filter((item) => item.articleId !== articleId);
      return [{ articleId, visitedAt: new Date().toISOString(), progress: 100 }, ...filtered].slice(0, 30);
    });
  }, []);

  const upsertArticle = useCallback((articleData) => {
    setArticles((prev) => {
      const exists = prev.some((a) => a.id === articleData.id);
      if (exists) {
        return prev.map((a) => (a.id === articleData.id ? { ...a, ...articleData } : a));
      }
      return [{ ...articleData, id: articleData.id || generateId('art'), views: 1 }, ...prev];
    });
    addNotification(`Article saved: "${articleData.title}"`);
  }, [addNotification]);

  const deleteArticle = useCallback((id) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    addNotification('Article removed from portal.');
  }, [addNotification]);

  const upsertMagazine = useCallback((mag) => {
    setMagazines((prev) => {
      const exists = prev.some((m) => m.id === mag.id);
      if (exists) {
        return prev.map((m) => (m.id === mag.id ? mag : m));
      }
      return [mag, ...prev];
    });
  }, []);

  const deleteMagazine = useCallback((id) => {
    setMagazines((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const submitVoiceEntry = useCallback((entry) => {
    const words = (entry.content || '').trim().split(/\s+/).filter(Boolean).length;
    const newSubmission = {
      id: generateId('cv'),
      ...entry,
      date: new Date().toISOString().slice(0, 10),
      status: 'Submitted',
      featured: false,
      likes: 0,
      screening: {
        stage: 'Text extraction',
        extractedWords: words,
        originalityNote: 'Simulated local check only — third-party originality API not connected.',
        writingIndicator: words > 40 ? 'Standard student prose length (advisory only).' : 'Short creative entry — manual review advised.',
        suitability: 'Queued for human editorial desk review.',
        aiDisclaimer: 'AI indicators are never proof of plagiarism and never auto-reject submissions. Human editors make all decisions.',
      },
      reviewerNotes: '',
      revisionMessage: '',
    };
    setVoiceSubmissions((prev) => [newSubmission, ...prev]);
    setCurrentUser((u) => ({ ...u, points: (u.points || 0) + 25 }));
    addNotification(`Campus Voice submitted: "${entry.title}" (+25 pts)`);
    return newSubmission;
  }, [addNotification]);

  const updateSubmissionWorkflow = useCallback((id, patch) => {
    setVoiceSubmissions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
    addNotification(`Submission workflow updated to ${patch.status || 'updated'}.`);
  }, [addNotification]);

  const voteInPoll = useCallback((pollId, optionId) => {
    if (votedPolls[pollId]) return false;
    setPolls((prev) =>
      prev.map((poll) =>
        poll.id === pollId
          ? {
              ...poll,
              options: poll.options.map((opt) =>
                opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
              ),
            }
          : poll
      )
    );
    setVotedPolls((prev) => ({ ...prev, [pollId]: optionId }));
    setCurrentUser((u) => ({ ...u, points: (u.points || 0) + 10 }));
    addNotification('Poll vote recorded (+10 pts).');
    return true;
  }, [votedPolls, addNotification]);

  const createPoll = useCallback((pollData) => {
    const newPoll = {
      id: generateId('poll'),
      question: pollData.question,
      category: pollData.category || 'Campus Life',
      closesAt: pollData.closesAt || '2026-12-30',
      status: 'Active',
      options: pollData.options.map((label, idx) => ({
        id: generateId(`opt-${idx}`),
        label,
        votes: 0,
      })),
    };
    setPolls((prev) => [newPoll, ...prev]);
    addNotification(`New campus poll published: "${newPoll.question}"`);
  }, [addNotification]);

  const addCalendarEvent = useCallback((evt) => {
    const newEvt = { id: generateId('evt'), ...evt };
    setEvents((prev) => [newEvt, ...prev]);
    addNotification(`Calendar event added: "${newEvt.title}"`);
  }, [addNotification]);

  const toggleEventReminder = useCallback((evtId) => {
    setEventReminders((prev) =>
      prev.includes(evtId) ? prev.filter((id) => id !== evtId) : [...prev, evtId]
    );
  }, []);

  const submitProblemSolution = useCallback((problemId, submission) => {
    setProblems((prev) =>
      prev.map((p) =>
        p.id === problemId
          ? {
              ...p,
              submissions: [
                {
                  id: generateId('psub'),
                  student: submission.student || currentUser.name,
                  summary: submission.summary,
                  repoUrl: submission.repoUrl || '',
                  date: new Date().toISOString().slice(0, 10),
                },
                ...p.submissions,
              ],
            }
          : p
      )
    );
    setCurrentUser((u) => ({ ...u, points: (u.points || 0) + 40 }));
    addNotification('Technical problem solution submitted (+40 pts).');
  }, [currentUser.name, addNotification]);

  const recordGameScore = useCallback((gameType, score, total) => {
    setQuizScores((prev) => [
      { id: generateId('game'), gameType, score, total, date: new Date().toISOString() },
      ...prev.slice(0, 19),
    ]);
    setCurrentUser((u) => ({ ...u, points: (u.points || 0) + score * 5 }));
  }, []);

  const resetDemoData = useCallback(() => {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(STORAGE_KEY))
      .forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  }, []);

  const value = {
    articles,
    setArticles,
    upsertArticle,
    deleteArticle,
    magazines,
    setMagazines,
    upsertMagazine,
    deleteMagazine,
    voiceSubmissions,
    setVoiceSubmissions,
    submitVoiceEntry,
    updateSubmissionWorkflow,
    polls,
    setPolls,
    votedPolls,
    voteInPoll,
    createPoll,
    events,
    setEvents,
    addCalendarEvent,
    eventReminders,
    toggleEventReminder,
    alumni,
    setAlumni,
    problems,
    setProblems,
    submitProblemSolution,
    faqs,
    setFaqs,
    leaderboard,
    setLeaderboard,
    displayConfig,
    setDisplayConfig,
    bookmarks,
    toggleBookmark,
    magazineBookmarks,
    setMagazineBookmarks,
    magazineProgress,
    setMagazineProgress,
    readingHistory,
    recordReadingHistory,
    language,
    setLanguage,
    currentUser,
    setCurrentUser,
    dismissedPopupId,
    setDismissedPopupId,
    notifications,
    setNotifications,
    addNotification,
    quizScores,
    recordGameScore,
    documentDrafts,
    setDocumentDrafts,
    globalSearch,
    setGlobalSearch,
    resetDemoData,
  };

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error('useAppStore must be used inside AppStoreProvider');
  return ctx;
}
