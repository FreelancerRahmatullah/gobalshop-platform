import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import API from '../utils/api';
import ProfileHeader from '../components/profile/ProfileHeader';
import ProfileVerifyForm from '../components/profile/ProfileVerifyForm';

export default function UserProfile() {
  const { user, setUser } = useContext(AppContext);
  const [profile, setProfile] = useState({
    documentType: 'NID',
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    waReverseCode: '',
    address: '',
    zipCode: '',
    country: '',
    nidNumber: '',
    nidImage: '',
    nidBackImage: '',
    isProfileLocked: false,
    kycStatus: 'unverified'
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get('/users/profile');
        setProfile({
          documentType: data.documentType || 'NID',
          name: data.name || '',
          email: data.email || user.email || '',
          phone: data.phone || '',
          waReverseCode: data.waReverseCode || '',
          address: data.address || '',
          zipCode: data.zipCode || '',
          country: data.country || '',
          nidNumber: data.nidNumber || '',
          nidImage: data.nidImage || '',
          nidBackImage: data.nidBackImage || '',
          isProfileLocked: data.isProfileLocked || false,
          kycStatus: data.kycStatus || 'unverified'
        });
      } catch (error) {
        console.error('Profile fetch error:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchProfile();
  }, [user]);

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    if (profile.isProfileLocked && profile.kycStatus !== 'rejected') return;

    if (!window.confirm('⚠️ WARNING: Once submitted, your profile will be locked for Admin verification. Proceed?')) return;

    setSubmitting(true);
    try {
      const { data } = await API.put('/users/verify-profile', profile);
      setProfile({
        ...profile,
        ...data,
        nidBackImage: data.nidBackImage || profile.nidBackImage
      });

      const storedUser = JSON.parse(localStorage.getItem('userInfo') || '{}');
      const updatedUser = { ...storedUser, name: data.name, isProfileLocked: true };
      localStorage.setItem('userInfo', JSON.stringify(updatedUser));
      if (setUser) setUser(updatedUser);

      alert('✅ Documents Submitted! Waiting for Admin Approval.');
    } catch (error) {
      alert(error.response?.data?.message || '❌ Verification failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) return <div className="text-center py-20 font-bold text-slate-600">Please login to view your profile.</div>;
  if (loading) return <div className="text-center py-20 text-sm text-slate-400">Loading profile details...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-10 shadow-xs space-y-6">
        <ProfileHeader profile={profile} email={user.email} />
        <ProfileVerifyForm
          profile={profile}
          setProfile={setProfile}
          onSubmit={handleVerifySubmit}
          submitting={submitting}
        />
      </div>
    </div>
  );
}
