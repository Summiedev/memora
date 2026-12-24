import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import api from '../utils/auth';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import MoodPromptModal from './MoodPromptModal';
import { pulseTactileFeedback } from '../utils/tactileFeedback';

export default function MoodTracker({ user }) {
  const [moodData, setMoodData]   = useState([]);
  const [showPrompt, setShowPrompt] = useState(false);
  const [chartRevision, setChartRevision] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!user) return;

    const fetchMoodData = async () => {
      try {
        const [weekRes, todayRes] = await Promise.all([
          api.get('/mood/week'),
          api.get('/mood/today')
        ]);

        setMoodData(weekRes.data);
        if (!todayRes.data.exists) {
          setShowPrompt(true);
        }
      } catch (err) {
        console.error('Error loading mood data', err);
      }
    };

    fetchMoodData();
  }, [user]);

  const handleMoodSelect = async (mood) => {
    await api.post('/mood', { mood });
    pulseTactileFeedback(10);
    setShowPrompt(false);
    setAnnouncement('Mood saved.');

    try {
      const res = await api.get('/mood/week');
      setMoodData(res.data);
      setChartRevision((revision) => revision + 1);
    } catch (err) {
      console.error('Mood was saved, but weekly data could not be refreshed', err);
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl shadow border border-purple-100">
      <h3 className="text-lg font-semibold text-purple-700 mb-4 chewy">Weekly Mood</h3>

      <div className="h-[250px] w-full">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={chartRevision}
            className="h-full w-full"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
            transition={{ duration: shouldReduceMotion ? 0.06 : 0.14 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={moodData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis domain={[0, 5]} tickCount={6} stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#fdf0ff', borderColor: '#ec4899' }} />
                <Line type="monotone" dataKey="mood" stroke="#ec4899" strokeWidth={3}
                  dot={{ r: 6, fill: '#8b5cf6' }} activeDot={{ r: 8, fill: '#ec4899' }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </AnimatePresence>
      </div>

      {showPrompt && <MoodPromptModal onSelect={handleMoodSelect} />}
      <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
    </div>
  );
}
