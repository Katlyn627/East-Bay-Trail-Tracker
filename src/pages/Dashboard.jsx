import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  AlertCircle,
  Award as AwardIcon,
  Clock3,
  Footprints,
  Leaf,
  Loader,
  MapPinned,
  PanelRight,
  Trash2,
  Trees,
  Star,
  Zap
} from 'lucide-react';
import ReportCleanupModal from '../components/ReportCleanupModal';
import ReportIssueModal from '../components/ReportIssueModal';
import NextBadge from '../components/NextBadge';
import RewardsHub from '../components/RewardsHub';
import { WILDLIFE_BADGES } from '../constants/badges';

const Dashboard = () => {
  const { userProfile, loading } = useAuth();
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [isCleanupModalOpen, setIsCleanupModalOpen] = useState(false);
  const [actionSuccessMessage, setActionSuccessMessage] = useState('');
  const [isPointsDrawerOpen, setIsPointsDrawerOpen] = useState(false);

  const handleActionSuccess = (message) => {
    setActionSuccessMessage(message);
    window.setTimeout(() => {
      setActionSuccessMessage('');
    }, 2800);
  };

  const impactMetrics = useMemo(() => ({
    totalBags: userProfile?.totalBags ?? userProfile?.trashBagsCollected ?? 0,
    totalWeightLbs: userProfile?.totalWeightLbs || 0,
    totalMiles: userProfile?.totalMiles ?? userProfile?.milesLogged ?? 0,
    totalHours: userProfile?.totalHours ?? userProfile?.volunteerHours ?? 0,
    uniqueTrailsCount: Array.isArray(userProfile?.uniqueTrails)
      ? userProfile.uniqueTrails.length
      : 0,
    pointsBalance: userProfile?.pointsBalance || 0,
  }), [userProfile]);

  const nextBadge = useMemo(() => {
    const stats = impactMetrics;
    const progress = WILDLIFE_BADGES.map(badge => {
      const current = stats[badge.progressKey] || 0;
      return {
        ...badge,
        current,
        percent: Math.min(100, (current / badge.target) * 100)
      };
    }).filter(b => b.percent < 100);

    return progress[0] || WILDLIFE_BADGES[WILDLIFE_BADGES.length - 1];
  }, [impactMetrics]);

  const quickActions = [
    {
      title: 'Report Trail Hazard',
      description: 'Flag downed trees, erosion, or overgrowth.',
      icon: AlertCircle,
      type: 'poppy',
      onClick: () => setIsIssueModalOpen(true),
    },
    {
      title: 'Log Cleanup',
      description: 'Record trash pickup and trail maintenance.',
      icon: Trash2,
      type: 'nature',
      onClick: () => setIsCleanupModalOpen(true),
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sage-mist nature-pattern">
        <Loader size={32} className="animate-spin text-forest" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pb-12 max-w-7xl mx-auto px-4 sm:px-6">
      {/* Hero Impact Section */}
      <section className="relative overflow-hidden ebtt-card p-6 sm:p-8 mb-8 shadow-xl">
        <div className="relative z-10">
          <div className="nature-badge-forest mb-4">
            <Trees size={14} />
            CONSERVATION DASHBOARD
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black mb-3 text-forest-deep">
            Welcome Back, {userProfile?.displayName || 'Ranger'}
          </h2>
          <p className="text-emerald-900/80 max-w-2xl text-sm leading-relaxed font-medium">
            Your contributions keep the East Bay trails safe and beautiful. Track your personal impact and community rewards below.
          </p>
        </div>
        <div className="absolute right-[-20px] top-[-20px] text-forest-evergreen opacity-10 pointer-events-none">
          <Trees size={200} />
        </div>
      </section>

      {actionSuccessMessage && (
        <div className="mb-6 rounded-2xl border-2 border-forest-evergreen/30 bg-white/90 p-4 text-forest-deep font-bold flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
          <div className="bg-forest/20 p-2 rounded-full"><Leaf size={20} className="text-forest" /></div>
          {actionSuccessMessage}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Metrics */}
        <div className="lg:col-span-8 space-y-6">
          <div className="ebtt-card">
            <div className="flex items-center gap-3 mb-8">
              <div className="nature-badge-forest p-2.5">
                <MapPinned size={24} />
              </div>
              <h3 className="text-2xl font-heading text-forest-deep">Impact Metrics</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-forest-evergreen/5 border border-forest-evergreen/20 min-w-0">
                <div className="flex items-center justify-between mb-3 gap-2">
                  <Trash2 size={20} className="text-forest-evergreen shrink-0" />
                  <span className="text-[10px] font-black text-forest-evergreen uppercase tracking-widest truncate">Bags Logged</span>
                </div>
                <div className="text-4xl font-black text-forest-deep truncate">{impactMetrics.totalBags}</div>
                <div className="text-xs text-forest-deep font-bold mt-2 truncate">~{impactMetrics.totalWeightLbs.toFixed(1)} lbs removed</div>
              </div>

              <div className="p-6 rounded-2xl bg-lupine/5 border border-lupine/20 min-w-0">
                <div className="flex items-center justify-between mb-3 gap-2">
                  <Footprints size={20} className="text-lupine shrink-0" />
                  <span className="text-[10px] font-black text-lupine uppercase tracking-widest truncate">Miles Covered</span>
                </div>
                <div className="text-4xl font-black text-forest-deep truncate">{impactMetrics.totalMiles.toFixed(1)}</div>
                <div className="text-xs text-forest-deep font-bold mt-2 truncate">Across {impactMetrics.uniqueTrailsCount} trails</div>
              </div>

              <div className="p-6 rounded-2xl bg-poppy/5 border border-poppy/20 min-w-0">
                <div className="flex items-center justify-between mb-3 gap-2">
                  <Clock3 size={20} className="text-poppy shrink-0" />
                  <span className="text-[10px] font-black text-poppy uppercase tracking-widest truncate">Hours Gifted</span>
                </div>
                <div className="text-4xl font-black text-forest-deep truncate">{impactMetrics.totalHours.toFixed(1)}</div>
                <div className="text-xs text-forest-deep font-bold mt-2 truncate">Volunteer service</div>
              </div>

              <div className="p-6 rounded-2xl bg-earth-clay/5 border border-earth-clay/20 min-w-0">
                <div className="flex items-center justify-between mb-3 gap-2">
                  <Zap size={20} className="text-earth shrink-0" />
                  <span className="text-[10px] font-black text-earth uppercase tracking-widest truncate">Current Level</span>
                </div>
                <div className="text-4xl font-black text-forest-deep truncate">Level {Math.floor(impactMetrics.pointsBalance / 500) + 1}</div>
                <div className="text-xs text-forest-deep font-bold mt-2 truncate">Keep climbing!</div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="ebtt-card">
            <h3 className="text-xl font-heading text-forest-deep mb-6 flex items-center gap-2">
              <Zap size={20} className="text-poppy" />
              Quick Actions
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {quickActions.map((action) => (
                <button
                  key={action.title.replace(/\s+/g, '-').toLowerCase()}
                  onClick={action.onClick}
                  className={`group p-6 rounded-2xl border-2 transition-all text-left flex flex-col items-start gap-5 ${
                    action.type === 'poppy'
                    ? 'bg-poppy/5 border-poppy/20 hover:bg-poppy/10 hover:border-poppy/40'
                    : 'bg-forest-evergreen/5 border-forest-evergreen/20 hover:bg-forest-evergreen/10 hover:border-forest-evergreen/40'
                  }`}
                >
                  <div className={`p-4 rounded-2xl shadow-sm group-hover:scale-110 transition-transform ${
                    action.type === 'poppy' ? 'bg-poppy text-white' : 'bg-forest-evergreen text-white'
                  }`}>
                    <action.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-forest-deep">{action.title}</h4>
                    <p className="text-sm text-forest-deep font-medium mt-2">{action.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar / Points */}
        <div className="lg:col-span-4 space-y-6">
           <div className="ebtt-card bg-white shadow-xl relative overflow-hidden border border-stone-200/80 p-6 sm:p-8">
             <div className="relative z-10">
               <div className="flex items-center gap-2 mb-4">
                 <Star size={16} className="text-gold" />
                 <span className="text-xs font-bold text-stone-500 uppercase tracking-[0.2em]">Rewards Points</span>
               </div>
               <div className="text-5xl font-black mb-2 text-stone-900">{impactMetrics.pointsBalance}</div>
               <p className="text-stone-600 text-sm mb-6 font-medium">Available to redeem for trail gear & perks</p>
               <button
                 onClick={() => setIsPointsDrawerOpen(true)}
                 className="w-full h-12 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
               >
                 View Rewards Hub <PanelRight size={18} />
               </button>
             </div>
             <div className="absolute bottom-[-20%] right-[-10%] opacity-5 pointer-events-none text-stone-900">
                <Leaf size={120} />
             </div>
           </div>

          <div className="ebtt-card border-dashed border-2 border-forest-evergreen/30 p-6">
             <h4 className="font-heading font-bold text-forest-deep mb-4 uppercase text-[10px] tracking-[0.2em]">Next Badge</h4>
             <NextBadge
               progress={Math.round(nextBadge.percent)}
               title={nextBadge.title}
               requirement={nextBadge.requirement}
               icon={nextBadge.icon}
               image={nextBadge.image}
             />
           </div>
        </div>
      </div>

      <RewardsHub
        isOpen={isPointsDrawerOpen}
        onClose={() => setIsPointsDrawerOpen(false)}
        pointsBalance={impactMetrics.pointsBalance}
      />

      <ReportIssueModal
        isOpen={isIssueModalOpen}
        onClose={() => setIsIssueModalOpen(false)}
        onSuccess={handleActionSuccess}
      />
      <ReportCleanupModal
        isOpen={isCleanupModalOpen}
        onClose={() => setIsCleanupModalOpen(false)}
        onSuccess={handleActionSuccess}
      />
    </div>
  );
};

export default Dashboard;
