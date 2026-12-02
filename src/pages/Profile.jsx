import React, { useMemo, useRef, useState } from 'react';
import {
  Award as AwardIcon,
  CalendarDays,
  Camera,
  Clock3,
  Feather,
  Footprints,
  ImageOff,
  Leaf,
  Mail,
  MapPinned,
  Mountain,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Sprout,
  Trash2,
  Trees,
  Trophy,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { RedwoodIcon, FoxIcon, EagleIcon, FernIcon, GrizzlyIcon } from '../assets/BadgeIcons';

const WILDLIFE_BADGES = [
  {
    id: 'redwood-sentinel',
    title: 'Redwood Sentinel',
    milestone: '100+ miles logged',
    icon: RedwoodIcon,
    image: 'https://images.unsplash.com/photo-1547285183-b778263901ba?auto=format&fit=crop&q=80&w=200',
    progress: (stats) => stats.totalMiles,
    target: 100,
    accent: 'from-forest-deep via-forest to-forest-evergreen',
  },
  {
    id: 'red-fox-trailblazer',
    title: 'Red Fox Trailblazer',
    milestone: '5+ unique parks explored',
    icon: FoxIcon,
    image: 'https://images.unsplash.com/photo-1474511320721-9a6ee39b3534?auto=format&fit=crop&q=80&w=200',
    progress: (stats) => stats.uniqueTrailsCount,
    target: 5,
    accent: 'from-poppy via-earth-clay to-gold',
  },
  {
    id: 'golden-eagle-guardian',
    title: 'Golden Eagle Guardian',
    milestone: '50+ volunteer hours',
    icon: EagleIcon,
    image: 'https://images.unsplash.com/photo-1611689225620-3e70248bc0f0?auto=format&fit=crop&q=80&w=200',
    progress: (stats) => stats.totalHours,
    target: 50,
    accent: 'from-earth via-earth-sand to-gold',
  },
  {
    id: 'native-fern-protector',
    title: 'Native Fern Protector',
    milestone: '10+ trash cleanups completed',
    icon: FernIcon,
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=200',
    progress: (stats) => stats.totalBags,
    target: 10,
    accent: 'from-forest-deep via-forest to-forest-evergreen',
  },
  {
    id: 'grizzly-community-champion',
    title: 'California Grizzly Community Champion',
    milestone: 'Top community contributor',
    icon: GrizzlyIcon,
    image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=200',
    progress: (stats) => stats.pointsBalance,
    target: 1000,
    accent: 'from-forest-deep via-forest to-forest-evergreen',
  },
];

const TIER_MILESTONES = [
  { name: 'Sprout Tier', target: 100, perk: 'Starter impact badge bundle', icon: Sprout, image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=100' },
  { name: 'Canopy Tier', target: 300, perk: 'Priority RSVP badge + recognition highlight', icon: Trees, image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=100' },
  { name: 'Ridge Tier', target: 600, perk: 'Mt. Diablo Ridge spotlight + partner perks', icon: MapPinned, image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=100' },
  { name: 'Summit Tier', target: 1000, perk: 'Mountain Summit honors and impact awards', icon: Mountain, image: 'https://images.unsplash.com/photo-1434394354979-a235cd36269d?auto=format&fit=crop&q=80&w=100' },
];

const EBTT_LOGO_SRC = '/ebtt-app-icon.png';

const toNumber = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : 0);
const clampPercent = (value) => Math.max(0, Math.min(100, value));
const formatMetric = (value) => toNumber(value).toLocaleString();
const formatDate = (value) => {
  if (!value) return 'Not provided';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Not provided';
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
};

const Profile = () => {
  const { user, userProfile, updateUserProfile } = useAuth();
  const displayName = userProfile?.displayName || user?.displayName || 'Trail Explorer';
  const joinDateValue = userProfile?.createdAt || user?.metadata?.creationTime || userProfile?.joinDate;
  const profileImage = userProfile?.photoURL || user?.photoURL || '';
  const fileInputRef = useRef(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');

  const handleProfileImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadMessage('Please select a valid image file.');
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadMessage('Please choose an image smaller than 5MB.');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        setIsUploadingImage(true);
        setUploadMessage('');
        await updateUserProfile({ photoURL: String(reader.result) });
      } catch (error) {
        setUploadMessage(error.message || 'Unable to upload profile photo.');
      } finally {
        setIsUploadingImage(false);
        event.target.value = '';
      }
    };

    reader.readAsDataURL(file);
  };

  const handleDeleteProfileImage = async () => {
    try {
      setUploadMessage('');
      await updateUserProfile({ photoURL: '' });
    } catch (error) {
      setUploadMessage(error.message || 'Unable to clear profile photo.');
    }
  };

  const userStats = useMemo(
    () => ({
      totalBags: toNumber(userProfile?.totalBags ?? userProfile?.trashBagsCollected),
      totalMiles: toNumber(userProfile?.totalMiles ?? userProfile?.milesLogged),
      totalHours: toNumber(userProfile?.totalHours ?? userProfile?.volunteerHours),
      totalWeightLbs: toNumber(userProfile?.totalWeightLbs),
      pointsBalance: toNumber(userProfile?.pointsBalance),
      uniqueTrailsCount: Array.isArray(userProfile?.uniqueTrails) ? userProfile.uniqueTrails.length : 0,
    }),
    [userProfile]
  );

  const badgeProgress = useMemo(
    () =>
      WILDLIFE_BADGES.map((badge) => {
        const currentValue = toNumber(badge.progress(userStats));
        const percent = clampPercent((currentValue / badge.target) * 100);
        return {
          ...badge,
          currentValue,
          percent,
          unlocked: currentValue >= badge.target,
        };
      }),
    [userStats]
  );

  const unlockedCount = badgeProgress.filter((badge) => badge.unlocked).length;

  const tierProgress = useMemo(
    () =>
      TIER_MILESTONES.map((tier, index) => {
        const previousTarget = index === 0 ? 0 : TIER_MILESTONES[index - 1].target;
        const span = tier.target - previousTarget;
        const progressInsideTier = clampPercent(((userStats.pointsBalance - previousTarget) / span) * 100);
        return {
          ...tier,
          achieved: userStats.pointsBalance >= tier.target,
          progressInsideTier,
        };
      }),
    [userStats.pointsBalance]
  );

  const nextTier = tierProgress.find((tier) => !tier.achieved) || tierProgress[tierProgress.length - 1];
  const nextTierGap = Math.max(0, nextTier.target - userStats.pointsBalance);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 pb-12">
      <section className="relative overflow-hidden ebtt-card p-6 sm:p-8 shadow-xl !bg-white">
        <div className="relative z-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="group relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-[2rem] border-2 border-stone-200 bg-stone-100 shadow-xl transition hover:scale-105"
                  aria-label="Upload profile picture"
                >
                  {profileImage ? (
                    <img src={profileImage} alt={displayName} className="h-full w-full object-cover" />
                  ) : (
                    <img src={EBTT_LOGO_SRC} alt="Logo" className="h-full w-full object-cover p-3 opacity-90" />
                  )}
                  <span className="absolute inset-0 flex items-center justify-center bg-forest-deep/60 opacity-0 transition group-hover:opacity-100">
                    <Camera size={24} className="text-white" />
                  </span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleProfileImageUpload}
                />
                {profileImage && (
                  <button
                    type="button"
                    onClick={handleDeleteProfileImage}
                    className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-poppy text-white shadow-lg transition hover:scale-110"
                    aria-label="Remove profile picture"
                  >
                    <ImageOff size={14} />
                  </button>
                )}
              </div>
              <div>
                <div className="nature-badge-forest mb-3">
                  <User size={14} />
                  {userProfile?.role || user?.role || 'Trail Volunteer'}
                </div>
                <h2 className="text-3xl sm:text-4xl font-heading font-black text-stone-900">{displayName}</h2>
                <p className="mt-3 max-w-xl text-sm text-stone-600 font-bold">
                  Protecting trails, tracking cleanups, and growing a healthier East Bay landscape one mile at a time.
                </p>
                {uploadMessage && <p className="mt-2 text-xs text-poppy font-bold">{uploadMessage}</p>}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <div className="inline-flex items-center gap-2 self-start rounded-full border border-forest-evergreen/10 bg-forest-evergreen/5 px-4 py-2 text-sm font-bold text-forest-deep shadow-sm">
                <Trophy size={16} className="text-poppy" />
                {unlockedCount} / {WILDLIFE_BADGES.length} badges
              </div>
              <div className="inline-flex items-center gap-2 self-start rounded-full border border-forest-evergreen/10 bg-forest-evergreen/5 px-4 py-2 text-sm font-bold text-forest-deep shadow-sm">
                <AwardIcon size={16} className="text-poppy" />
                {formatMetric(userStats.pointsBalance)} points
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 bg-sage-mist/50 p-3 shadow-sm min-w-0">
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-forest-evergreen shrink-0" />
                <span className="text-[9px] font-black uppercase tracking-widest text-forest-evergreen">Email</span>
              </div>
              <p className="mt-1 text-xs sm:text-sm font-bold text-stone-800 break-all leading-tight">
                {user?.email || userProfile?.email || 'No email available'}
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-sage-mist/50 p-3 shadow-sm">
              <div className="flex items-center gap-2">
                <CalendarDays size={14} className="text-forest-evergreen shrink-0" />
                <span className="text-[9px] font-black uppercase tracking-widest text-forest-evergreen">Joined</span>
              </div>
              <p className="mt-1 text-xs sm:text-sm font-bold text-stone-800">{formatDate(joinDateValue)}</p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-sage-mist/50 p-3 shadow-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-forest-evergreen shrink-0" />
                <span className="text-[9px] font-black uppercase tracking-widest text-forest-evergreen">Status</span>
              </div>
              <p className="mt-1 text-xs sm:text-sm font-bold text-stone-800">Verified Contributor</p>
            </div>
          </div>
        </div>
        <div className="absolute right-[-20px] top-[-20px] opacity-5 pointer-events-none text-forest-evergreen">
          <Trees size={300} />
        </div>
      </section>


      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        <section className="rounded-2xl border border-stone-200/80 bg-white shadow-sm p-4 sm:p-5 flex flex-col">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="nature-badge-forest p-2 shrink-0">
                <Leaf size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="text-xl font-heading text-stone-900 truncate">Impact Snapshot</h3>
                <p className="text-[10px] text-stone-500 font-bold uppercase tracking-wider truncate">Conservation contributions</p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 grid-cols-3 flex-1">
            <div className="rounded-xl border border-forest-evergreen/10 bg-forest-evergreen/5 p-3">
              <div className="flex items-center justify-between gap-2 mb-2">
                <p className="text-[9px] font-black uppercase tracking-widest text-forest-evergreen">Bags</p>
                <Trash2 size={16} className="text-forest-evergreen" />
              </div>
              <p className="text-2xl font-black text-stone-900">{formatMetric(userStats.totalBags)}</p>
            </div>

            <div className="rounded-xl border border-lupine/10 bg-lupine/5 p-3">
              <div className="flex items-center justify-between gap-2 mb-2">
                <p className="text-[9px] font-black uppercase tracking-widest text-lupine">Miles</p>
                <Footprints size={16} className="text-lupine" />
              </div>
              <p className="text-2xl font-black text-stone-900">{formatMetric(userStats.totalMiles)}</p>
            </div>

            <div className="rounded-xl border border-poppy/10 bg-poppy/5 p-3">
              <div className="flex items-center justify-between gap-2 mb-2">
                <p className="text-[9px] font-black uppercase tracking-widest text-poppy">Hours</p>
                <Clock3 size={16} className="text-poppy" />
              </div>
              <p className="text-2xl font-black text-stone-900">{formatMetric(userStats.totalHours)}</p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-stone-200/80 bg-white shadow-sm p-4 sm:p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="nature-badge-forest p-2 shrink-0">
              <AwardIcon size={20} className="text-poppy" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-heading text-stone-900 truncate">Tier Rewards</h3>
              <p className="text-[10px] text-stone-500 font-bold uppercase tracking-wider truncate">Volunteer journey milestones</p>
            </div>
          </div>

          <div className="space-y-2">
            {tierProgress.map((tier) => {
              const TierIcon = tier.icon || Trees;
              return (
                <article key={tier.name} className="rounded-xl border border-stone-200/80 bg-stone-50/50 p-2 transition-colors hover:bg-stone-50">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-tight text-stone-900">
                      {tier.image ? (
                        <img src={tier.image} alt="" className={`w-5 h-5 rounded-md object-cover ${tier.achieved ? '' : 'grayscale opacity-50'}`} />
                      ) : (
                        <TierIcon size={14} className={tier.achieved ? 'text-forest' : 'text-stone-400'} />
                      )}
                      {tier.name}
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-stone-500">{tier.target} pts</span>
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-stone-200 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-1000 ${tier.achieved ? 'bg-forest' : 'bg-forest-evergreen'}`}
                      style={{ width: `${tier.achieved ? 100 : tier.progressInsideTier}%` }}
                    />
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-3 rounded-xl border-2 border-dashed border-poppy/30 bg-poppy/5 p-2.5">
            <p className="text-[9px] font-black uppercase tracking-widest text-poppy flex items-center gap-1.5">
              <Sparkles size={12} />
              Goal: {formatMetric(nextTierGap)} pts to {nextTier.name}
            </p>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-stone-200/80 bg-white shadow-sm p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div className="flex items-center gap-3 min-w-0">
            <div className="nature-badge-forest p-2.5 shrink-0">
              <Sparkles size={24} />
            </div>
            <div className="min-w-0">
              <h3 className="text-2xl font-heading text-stone-900 truncate">Wildlife & Plant Badges</h3>
              <p className="text-sm text-stone-600 font-bold truncate">Earned through field work and trail advocacy.</p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-stone-100 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-stone-600 border border-stone-200">
            <Sparkles size={14} className="text-gold" />
            {unlockedCount} Earned
          </div>
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          {badgeProgress.map((badge) => {
            const Icon = badge.icon;
            const [imgError, setImgError] = useState(false);

            return (
              <article
                key={badge.id}
                className="group relative overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-5 sm:p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${badge.accent}`} />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-black uppercase tracking-widest text-stone-500 truncate">{badge.milestone}</p>
                    <h4 className="mt-2 text-lg font-heading font-bold text-stone-900 truncate">{badge.title}</h4>
                  </div>
                  <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${badge.accent} text-white shadow-lg group-hover:scale-110 transition-transform overflow-hidden relative`}>
                    {badge.image && !imgError ? (
                      <img
                        src={badge.image}
                        alt=""
                        className={`absolute inset-0 w-full h-full object-cover ${badge.unlocked ? '' : 'grayscale opacity-40'}`}
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <Icon className={`w-8 h-8 ${badge.unlocked ? 'text-white' : 'opacity-50'}`} />
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm font-bold text-stone-600 leading-relaxed min-h-[2.5rem]">
                  {badge.unlocked ? 'Unlocked and active on your profile.' : `${formatMetric(Math.max(0, badge.target - badge.currentValue))} away from unlock.`}
                </p>

                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-stone-500">
                    <span className="font-bold">
                      {formatMetric(badge.currentValue)} / {formatMetric(badge.target)}
                    </span>
                    <span className="font-bold">{Math.round(badge.percent)}%</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-stone-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r transition-all duration-1000 ${badge.accent}`}
                      style={{ width: `${badge.percent}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                  {badge.unlocked ? (
                    <span className="flex items-center gap-1.5 text-forest">
                      <ShieldCheck size={14} />
                      Badge Active
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-poppy">
                      <Clock3 size={14} />
                      In Progress
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

    </div>
  );
};

export default Profile;
