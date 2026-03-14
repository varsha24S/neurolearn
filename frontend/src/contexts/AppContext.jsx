import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { v4 as uuid } from "uuid";
import { vocabAPI, histAPI } from "../utils/api";

const Ctx = createContext();
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [sessionId] = useState(() => {
    const s = localStorage.getItem("nl_sid");
    if (s) return s;
    const id = uuid();
    localStorage.setItem("nl_sid", id);
    return id;
  });

  const [profile,        setProfile]        = useState("default");
  const [processedData,  setProcessedData]  = useState(null);
  const [historyId,      setHistoryId]      = useState(null);
  const [vocabulary,     setVocabulary]     = useState([]);
  const [history,        setHistory]        = useState([]);
  const [notification,   setNotification]   = useState(null);

  const notify = useCallback((msg, type = "success") => {
    setNotification({ msg, type, _id: Date.now() });
    setTimeout(() => setNotification(null), 3400);
  }, []);

  // Load from MongoDB on mount
  useEffect(() => {
    vocabAPI.getAll(sessionId).then(r => setVocabulary(r.data || [])).catch(() => {});
    histAPI.getAll(sessionId).then(r => setHistory(r.data || [])).catch(() => {});
  }, [sessionId]);

  const saveWord = useCallback(async (wordData) => {
    try {
      const r = await vocabAPI.save({ sessionId, ...wordData });
      setVocabulary(prev => {
        const exists = prev.findIndex(v => v.word === wordData.word.toLowerCase());
        if (exists >= 0) { const n = [...prev]; n[exists] = r.data; return n; }
        return [r.data, ...prev];
      });
    } catch {
      setVocabulary(prev => prev.find(v => v.word === wordData.word.toLowerCase()) ? prev : [{ ...wordData, _id: Date.now() }, ...prev]);
    }
  }, [sessionId]);

  const deleteWord = useCallback(async (word) => {
    try { await vocabAPI.remove(sessionId, word); } catch {}
    setVocabulary(prev => prev.filter(v => v.word !== word.toLowerCase()));
    notify("Word removed", "info");
  }, [sessionId, notify]);

  const saveHistory = useCallback(async (data) => {
    try {
      const r = await histAPI.save({ sessionId, ...data });
      setHistory(prev => [r.data, ...prev]);
      setHistoryId(r.data._id);
      return r.data._id;
    } catch {
      const id = "loc_" + Date.now();
      setHistory(prev => [{ ...data, _id: id, createdAt: new Date() }, ...prev]);
      setHistoryId(id);
      return id;
    }
  }, [sessionId]);

  const deleteHistory = useCallback(async (id) => {
    if (!String(id).startsWith("loc_")) {
      try { await histAPI.remove(sessionId, id); } catch {}
    }
    setHistory(prev => prev.filter(h => h._id !== id));
    notify("Deleted", "info");
  }, [sessionId, notify]);

  const saveQuizScore = useCallback(async (score, total) => {
    if (!historyId || String(historyId).startsWith("loc_")) return;
    try { await histAPI.quiz(historyId, score, total); } catch {}
  }, [historyId]);

  return (
    <Ctx.Provider value={{
      sessionId, profile, setProfile,
      processedData, setProcessedData,
      historyId, setHistoryId,
      vocabulary, saveWord, deleteWord,
      history, saveHistory, deleteHistory, saveQuizScore,
      notification, notify,
    }}>
      {children}
    </Ctx.Provider>
  );
}
