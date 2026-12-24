import React, { useEffect, useRef, useState } from "react";
import { Share2, Trash, Pencil, Eye, Settings, Unlock, Lock, Clock3 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { updatePointerSpotlight } from "../utils/pointerSpotlight";

const tagColors = [
  "bg-blue-100 text-blue-700",
  "bg-purple-100 text-purple-700",
  "bg-pink-100 text-pink-700",
  "bg-teal-100 text-teal-700",
  "bg-amber-100 text-amber-700",
];

const cardGradients = [
  "from-blue-400 to-indigo-500",
  "from-sky-400 to-blue-500",
  "from-violet-400 to-purple-500",
  "from-teal-400 to-cyan-500",
  "from-rose-400 to-pink-500",
];

const useCountdown = (targetDate) => {
  const [display, setDisplay] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const wasLocked = useRef(false);
  const unlockTimer = useRef(null);

  useEffect(() => {
    if (!targetDate) { setUnlocked(true); return; }
    let id;
    const tick = () => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) {
        if (id) clearInterval(id);
        if (wasLocked.current) {
          setJustUnlocked(true);
          unlockTimer.current = setTimeout(() => setJustUnlocked(false), 650);
        }
        wasLocked.current = false;
        setUnlocked(true);
        setDisplay("");
        return;
      }
      wasLocked.current = true;
      setUnlocked(false);
      setJustUnlocked(false);
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      if (d > 0)        setDisplay(`${d}d ${h}h ${m}m`);
      else if (h > 0)   setDisplay(`${h}h ${m}m ${s}s`);
      else              setDisplay(`${m}m ${s}s`);
    };
    tick();
    if (new Date(targetDate).getTime() > Date.now()) id = setInterval(tick, 1000);
    return () => {
      clearInterval(id);
      clearTimeout(unlockTimer.current);
    };
  }, [targetDate]);

  return { display, unlocked, justUnlocked };
};

const CapsuleCard = ({
  image,
  title,
  description,
  unlockTime,
  onManage,
  onDetails,
  sharedBy,
  onShare,
  onDelete,
  tags = [],
  onEdit,
  capsuleId,
}) => {
  const { display: timeLeft, unlocked: isUnlocked, justUnlocked } = useCountdown(unlockTime);
  const shouldReduceMotion = useReducedMotion();

  const [gradientClass] = useState(
    () => cardGradients[Math.floor(Math.random() * cardGradients.length)]
  );

  const handleManage = (e) => {
    e.stopPropagation();
    if (onManage) onManage();
    else if (onDetails) onDetails(); // fallback to details if manage not set
  };

  const handleDetails = (e) => {
    e.stopPropagation();
    if (onDetails) onDetails();
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    if (onEdit) onEdit();
  };

  const handleShare = (e) => {
    e.stopPropagation();
    if (onShare) onShare();
    else {
      // fallback: copy link
      navigator.clipboard.writeText(window.location.origin + `/capsules`).catch(() => {});
      alert("Link copied!");
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm("Delete this capsule? This can't be undone.")) {
      onDelete?.();
    }
  };

  return (
    <div onPointerMove={updatePointerSpotlight} className="memora-hover-card group relative w-full max-w-[300px] rounded-3xl overflow-hidden shadow-lg bg-white border border-blue-100 font-quicksand">

      {/* Cover image / gradient header */}
      <div className={`relative h-36 overflow-hidden bg-gradient-to-br ${gradientClass}`}>
        {image && (
          <>
            <motion.img
              src={image}
              alt={title}
              className="absolute inset-0 h-full w-full object-cover"
              animate={{ opacity: isUnlocked ? 1 : 0, scale: isUnlocked && !shouldReduceMotion ? 1.015 : 1 }}
              whileHover={shouldReduceMotion ? undefined : { scale: isUnlocked ? 1.08 : 1.035 }}
              transition={{ duration: shouldReduceMotion ? 0.06 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            />
            <AnimatePresence>
              {!isUnlocked && <motion.img
                key="sealed-cover"
                src={image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover blur-sm brightness-75"
                initial={false}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: shouldReduceMotion ? 0.01 : 0.22 } }}
              />}
            </AnimatePresence>
          </>
        )}

        {/* Lock overlay */}
        {!isUnlocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
            <Lock size={30} strokeWidth={1.8} className="text-white drop-shadow" aria-hidden="true" />
            <span className="text-white text-xs font-bold drop-shadow-md bg-black/30 px-2 py-0.5 rounded-full">
              {timeLeft}
            </span>
          </div>
        )}

        <AnimatePresence>
          {justUnlocked && (
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 z-10 flex items-center justify-center"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0 }}
              transition={shouldReduceMotion ? { duration: 0.06 } : { type: 'spring', stiffness: 360, damping: 26 }}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/80 bg-white/90 text-emerald-600 shadow-lg">
                <Unlock size={20} />
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unlocked glow */}
        {isUnlocked && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        )}

        {/* Shared badge */}
        {sharedBy && (
          <div className="absolute top-2 left-2 bg-pink-500/90 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full shadow">
            From {sharedBy}
          </div>
        )}

        {/* Action buttons — always visible on mobile, hover on desktop */}
        <div className="absolute top-2 right-2 flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-200">
          <button
            onClick={handleEdit}
            aria-label="Edit capsule"
            className="w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow transition-transform transition-colors duration-150 hover:-rotate-6 hover:scale-110 active:scale-95"
            title="Edit"
          >
            <Pencil size={14} className="text-blue-700" />
          </button>
          <button
            onClick={handleShare}
            aria-label="Share capsule"
            className="w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow transition-transform transition-colors duration-150 hover:rotate-6 hover:scale-110 active:scale-95"
            title="Share"
          >
            <Share2 size={14} className="text-blue-700" />
          </button>
          <button
            onClick={handleDelete}
            aria-label="Delete capsule"
            className="w-9 h-9 bg-white/90 hover:bg-red-100 rounded-full flex items-center justify-center shadow transition-colors active:scale-95"
            title="Delete"
          >
            <Trash size={14} className="text-rose-500" />
          </button>
        </div>

        {/* Status pill on image */}
        <div className="absolute bottom-2 left-2">
          {isUnlocked ? (
            <span className="bg-emerald-500/90 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow">
              <><Unlock size={11} aria-hidden="true" /> Unlocked</>
            </span>
          ) : (
            <span className="bg-rose-500/90 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow">
              <><Lock size={11} aria-hidden="true" /> Sealed</>
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="text-base font-bold text-blue-900 truncate mb-2">
          {title ? title.charAt(0).toUpperCase() + title.slice(1) : "Untitled"}
        </h3>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${tagColors[idx % tagColors.length]}`}
              >
                #{tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="text-[10px] px-2 py-0.5 rounded-full font-medium bg-gray-100 text-gray-500">
                +{tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Countdown (only when locked) */}
        {!isUnlocked && timeLeft && (
          <p className="text-xs text-rose-500 font-semibold mb-3 flex items-center gap-1">
            <><Clock3 size={13} aria-hidden="true" /> <span>Opens in {timeLeft}</span></>
          </p>
        )}

        {/* Buttons */}
        <div className="flex gap-2 mt-1">
          <button
            onClick={handleManage}
            className="flex-1 py-2 rounded-xl text-xs font-semibold bg-blue-100 hover:bg-blue-200 active:bg-blue-300 text-blue-800 transition-colors flex items-center justify-center gap-1"
          >
            <Settings size={11} /> Manage
          </button>
          <button
            onClick={handleDetails}
            className="flex-1 py-2 rounded-xl text-xs font-semibold bg-purple-100 hover:bg-purple-200 active:bg-purple-300 text-purple-800 transition-colors flex items-center justify-center gap-1"
          >
            <Eye size={11} /> Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CapsuleCard;
