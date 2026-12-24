// pages/SharedWithMePage.jsx
import React, { useEffect, useState } from 'react';
import api from '../utils/auth';
import CapsuleCard from '../components/CapsuleCard';
import EmptyState from './EmptyState';

export default function SharedWithMePage() {
  const [sharedCapsules, setSharedCapsules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShared = async () => {
      try {
        const res = await api.get('/users/me'
        );
        // assume res.data.user.sharedCapsules is an array of capsule IDs
        const capsuleIds = res.data.user.sharedCapsules || [];

        // bulk‐fetch capsule details
        const capsuleDetails = await Promise.all(
          capsuleIds.map(id =>
            api.get(`/capsules/${id}`)
          )
        );
        setSharedCapsules(capsuleDetails.map(r => r.data.data));
      } catch (err) {
        console.error('Failed to load shared capsules', err);
      } finally {
        setLoading(false);
      }
    };

    fetchShared();
  }, []);

  if (loading) return <div>Loading…</div>;
  if (!sharedCapsules.length) {
    return <EmptyState compact kind="capsule" title="Your shared shelf is waiting" description="Capsules friends share with you will be kept here." />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {sharedCapsules.map(c => (
        <CapsuleCard
          key={c._id}
          _id={c._id}
          title={c.title}
          coverImage={c.coverImage}
          sharedBy={c.sharedBy}
          sharedWith={c.sharedWith}
          onShareSuccess={() => {}}
          onUnshareSuccess={() => {
            // remove from local state so UI updates
            setSharedCapsules(prev => prev.filter(x => x._id !== c._id));
          }}
        />
      ))}
    </div>
  );
}
