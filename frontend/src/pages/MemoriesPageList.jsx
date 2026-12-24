// MemoriesListPage.jsx
import { useEffect, useState, useCallback } from "react";
import DiaryCard from "../components/DiaryCard";
import PhotoAlbumCard from "../components/photoAlbumCard";
import Spinner from "../components/Spinner";
import FloatingActions from "../components/FloatingBtn";
import Navbar_Main from "../components/Navbar_main";
import { motion, AnimatePresence } from "framer-motion";
import MemoryModal from "../components/MemoryModal";
import { BookOpen, Image, LayoutGrid, Lock, Users } from "lucide-react";
import OnThisDay from "../components/OnThisDay";
import StreakCard from "../components/StreakCard";
import GroupDiary from "../components/GroupDiary";
import { DiaryEntryForm } from "../components/DiaryEntryForm";
import PhotoAlbumForm from "../components/PhotoAlbumForm";
import MobileBottomNav from "../components/MobileBottomNav";
import api from "../utils/auth";
import EmptyState from "../components/EmptyState";

export default function MemoriesListPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [diaries, setDiaries] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const [selectedMemory, setSelectedMemory] = useState(null);
  const [selectedType, setSelectedType] = useState(null);

  const [streak, setStreak] = useState(null);
  const [showDiaryForm, setShowDiaryForm] = useState(false);
  const [showPhotoForm, setShowPhotoForm] = useState(false);
  const [filterSecret, setFilterSecret] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [diaryRes, albumRes, streakRes] = await Promise.all([
        api.get("/diary-entries/all-diary"),
        api.get("/photo-memories/get-all-photo"),
        api.get("/diary-entries/streak"),
      ]);

      setDiaries(Array.isArray(diaryRes.data?.data) ? diaryRes.data.data : []);
      setAlbums(Array.isArray(albumRes.data?.data) ? albumRes.data.data : []);
      setStreak(streakRes.data?.data ?? null);
      setLoadError(false);
    } catch (err) {
      console.error("Error fetching memories:", err);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") fetchData();
    };

    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [fetchData]);

  const handleAlbumDelete = (id) => setAlbums((prev) => prev.filter((x) => x._id !== id));
  const handleDiariesDelete = (id) => setDiaries((prev) => prev.filter((x) => x._id !== id));

  const handleCreate = (newItem) => {
    if (!newItem) return;

    if (newItem.photos) {
      setAlbums((prev) => [newItem, ...prev]);
    } else {
      setDiaries((prev) => [newItem, ...prev]);
    }
  };

  const filteredData = () => {
    let base = [];

    if (activeTab === "all") base = [...diaries, ...albums];
    if (activeTab === "diaries") base = diaries;
    if (activeTab === "photos") base = albums;

    if (filterSecret) {
      base = base.filter((item) => item.isSecret);
    }

    return base;
  };

  const TABS = [
    { key: "all", label: "All", icon: LayoutGrid },
    { key: "diaries", label: "Diary Entries", icon: BookOpen },
    { key: "photos", label: "Photo Albums", icon: Image },
    { key: "groups", label: "Groups", icon: Users },
  ];

  const secretCount = diaries.filter((d) => d.isSecret).length;
  const totalCount = diaries.length + albums.length;

  return (
    <>
      <div
        className="app-shell"
      >
        <Navbar_Main />
        <MobileBottomNav />

        <div className="app-container py-8 pb-24 md:pb-8">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-6 flex items-center justify-center gap-3 overflow-hidden rounded-[1.75rem] border border-violet-100 bg-gradient-to-r from-white/90 via-violet-50/80 to-blue-50/80 px-5 py-5 text-center shadow-sm sm:py-6">
            <span aria-hidden="true" className="absolute -right-5 -top-8 h-24 w-24 rounded-full border border-violet-200/60" />
            <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white bg-white text-violet-500 shadow-sm transition-transform duration-200 hover:-rotate-6">
              <BookOpen size={22} strokeWidth={1.8} />
            </span>
            <div className="relative text-left">
              <h1 className="chewy text-3xl text-violet-800 sm:text-4xl">My memories</h1>
              <p className="mt-0.5 text-xs font-semibold text-violet-400 quicksand sm:text-sm">
                {totalCount} memor{totalCount !== 1 ? "ies" : "y"} tucked away
              </p>
            </div>
          </motion.div>

          <div className="flex flex-col xl:flex-row gap-5">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap gap-2">
                  {TABS.map(({ key, label, icon: Icon }) => (
                    <motion.button
                      key={key}
                      onClick={() => setActiveTab(key)}
                      whileTap={{ scale: 0.97 }}
                      aria-pressed={activeTab === key}
                      className={`relative isolate flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 ${
                        activeTab === key
                          ? "text-white shadow-md"
                          : "bg-white text-gray-500 hover:bg-violet-50 border border-violet-100"
                      }`}
                    >
                      {activeTab === key && <motion.span layoutId="memories-tab-pill" className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                      <Icon size={14} className="relative" />
                      <span className="relative">{label}</span>

                      {key === "diaries" && diaries.length > 0 && (
                        <span
                          className={`relative text-xs px-1.5 py-0.5 rounded-full ${
                            activeTab === key
                              ? "bg-white/20 text-white"
                              : "bg-violet-100 text-violet-600"
                          }`}
                        >
                          {diaries.length}
                        </span>
                      )}

                      {key === "photos" && albums.length > 0 && (
                        <span
                          className={`relative text-xs px-1.5 py-0.5 rounded-full ${
                            activeTab === key
                              ? "bg-white/20 text-white"
                              : "bg-blue-100 text-blue-600"
                          }`}
                        >
                          {albums.length}
                        </span>
                      )}
                    </motion.button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {secretCount > 0 && activeTab !== "groups" && (
                    <button
                      onClick={() => setFilterSecret((f) => !f)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                        filterSecret
                          ? "bg-purple-600 text-white border-purple-600"
                          : "bg-white border-purple-200 text-purple-600"
                      }`}
                    >
                      <Lock size={11} /> Secret ({secretCount})
                    </button>
                  )}

                  {activeTab !== "groups" && (
                    <button
                      onClick={() =>
                        activeTab === "photos" ? setShowPhotoForm(true) : setShowDiaryForm(true)
                      }
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white hover:scale-105 transition-all shadow-md"
                      style={{ background: "linear-gradient(135deg,#ec4899,#8b5cf6)" }}
                    >
                      + New {activeTab === "photos" ? "Album" : "Entry"}
                    </button>
                  )}
                </div>
              </div>

              {activeTab === "groups" ? (
                <GroupDiary />
              ) : loading ? (
                <div className="flex justify-center py-20">
                  <Spinner />
                </div>
              ) : loadError ? (
                <EmptyState kind="error" title="Your memory book is taking a moment" description="We couldn't open your pages. Try again, and your saved memories will stay right where they are." action={{ label: 'Try again', onClick: fetchData }} />
              ) : filteredData().length === 0 ? (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                  <EmptyState
                    kind={activeTab === 'photos' ? 'photos' : 'memory'}
                    title={filterSecret ? 'Your secret pages start here' : activeTab === 'photos' ? 'A little album, just waiting' : 'Your memory book has room'}
                    description={filterSecret ? 'Write a private diary page and it will stay tucked away in this view.' : activeTab === 'photos' ? 'Save a few photos together and give this moment a place to live.' : 'Add a diary page or photo album whenever a moment feels worth keeping.'}
                    action={{ label: activeTab === 'photos' ? 'Create a photo album' : filterSecret ? 'Write a secret entry' : 'Write a diary entry', onClick: () => activeTab === 'photos' ? setShowPhotoForm(true) : setShowDiaryForm(true) }}
                  />
                </motion.div>
              ) : (
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
                  <AnimatePresence initial={false} mode="popLayout">
                  {filteredData().map((item) =>
                    <motion.div key={item._id} layout initial={{ opacity: 0, y: 12, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.98 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1], layout: { type: "spring", stiffness: 360, damping: 32 } }}>
                    {item.photos ? (
                      <PhotoAlbumCard
                        album={item}
                        onDelete={handleAlbumDelete}
                        onView={() => {
                          setSelectedMemory(item);
                          setSelectedType("photo");
                        }}
                        onShare={(id) => console.log("share", id)}
                      />
                    ) : (
                      <DiaryCard
                        entry={item}
                        onView={() => {
                          setSelectedMemory(item);
                          setSelectedType("diary");
                        }}
                        onDelete={handleDiariesDelete}
                        onShare={() => {}}
                      />
                    )}
                    </motion.div>
                  )}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>

            <div className="xl:w-80 space-y-5 flex-shrink-0">
              {streak !== null && <StreakCard streak={streak} />}
              <OnThisDay />
            </div>
          </div>
        </div>

        <FloatingActions onCreate={handleCreate} />
      </div>

      {selectedMemory && (
        <MemoryModal
          memory={selectedMemory}
          type={selectedType}
          onClose={() => {
            setSelectedMemory(null);
            setSelectedType(null);
          }}
          onSave={(updated) => {
            if (selectedType === "photo") {
              setAlbums((prev) => prev.map((x) => (x._id === updated._id ? updated : x)));
            } else {
              setDiaries((prev) => prev.map((x) => (x._id === updated._id ? updated : x)));
            }
          }}
          onDelete={(id) => {
            if (selectedType === "photo") {
              handleAlbumDelete(id);
            } else {
              handleDiariesDelete(id);
            }
            setSelectedMemory(null);
            setSelectedType(null);
          }}
        />
      )}

      <AnimatePresence>
        {showDiaryForm && (
          <DiaryEntryForm
            closeForm={() => setShowDiaryForm(false)}
            onCreate={(entry) => {
              setDiaries((prev) => [entry, ...prev]);
              setShowDiaryForm(false);
            }}
          />
        )}

        {showPhotoForm && (
          <PhotoAlbumForm
            closeForm={() => setShowPhotoForm(false)}
            onCreate={(album) => {
              setAlbums((prev) => [album, ...prev]);
              setShowPhotoForm(false);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
