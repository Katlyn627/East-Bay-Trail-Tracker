import React, { useState } from 'react';
import {
  X,
  Leaf,
  ShoppingBag,
  Map as MapIcon,
  Mountain,
  Gift,
  ChevronRight,
  CheckCircle2,
  Clock,
  History,
  Info,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * RewardsHub Component
 * A high-contrast slide-over drawer for point redemption and impact tracking.
 */

const REWARDS_CATALOG = [
  // Park Passes
  { id: 'eb-day-pass', name: 'East Bay Day Pass', category: 'Park Passes', cost: 500, desc: 'Single day vehicle entry to any EBRPD park.', icon: MapIcon },
  { id: 'ca-state-pass', name: 'CA State Day Pass', category: 'Park Passes', cost: 1200, desc: 'Standard vehicle day-use pass for CA State Parks.', icon: MapIcon },
  { id: 'eb-annual-pass', name: 'Annual EBRPD Membership', category: 'Park Passes', cost: 5000, desc: 'Year-long access to East Bay Regional Parks.', icon: MapIcon },

  // Hiking Gear
  { id: 'trail-headlamp', name: 'Trail Headlamp', category: 'Hiking Gear', cost: 1500, desc: '200-lumen LED headlamp for dusk hikes.', icon: Mountain },
  { id: 'hydration-flask', name: '1L Hydration Flask', category: 'Hiking Gear', cost: 800, desc: 'BPA-free insulated water bottle.', icon: Mountain },
  { id: 'trekking-poles', name: 'Lightweight Trekking Poles', category: 'Hiking Gear', cost: 3500, desc: 'Collapsible aluminum poles (pair).', icon: Mountain },
  { id: 'daypack-pouch', name: 'Daypack Organizer', category: 'Hiking Gear', cost: 600, desc: 'Weather-resistant internal mesh pouch.', icon: Mountain },

  // Outdoor & Nature
  { id: 'field-notebook', name: 'Field Notebook', category: 'Outdoor & Nature', cost: 400, desc: 'Waterproof pages for trail notes.', icon: Leaf },
  { id: 'trail-compass', name: 'Magnetic Trail Compass', category: 'Outdoor & Nature', cost: 700, desc: 'Fluid-filled compass with lanyard.', icon: Leaf },
  { id: 'native-seeds', name: 'Native Seed Pack', category: 'Outdoor & Nature', cost: 200, desc: 'Pollinator-friendly CA wildflower seeds.', icon: Leaf },
  { id: 'sticker-pack', name: 'Trail Sticker Pack', category: 'Outdoor & Nature', cost: 150, desc: 'Set of 5 high-durability vinyl stickers.', icon: Leaf },
];

const RewardsHub = ({ isOpen, onClose, pointsBalance }) => {
  const { userProfile, updateUserProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('catalog'); // 'catalog' | 'history'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [redemptionStatus, setRedemptionStatus] = useState(null); // { success: boolean, message: string }

  const categories = ['All', 'Park Passes', 'Hiking Gear', 'Outdoor & Nature'];

  const filteredRewards = selectedCategory === 'All'
    ? REWARDS_CATALOG
    : REWARDS_CATALOG.filter(r => r.category === selectedCategory);

  const handleRedeem = async (reward) => {
    if (pointsBalance < reward.cost) return;

    try {
      const transaction = {
        id: `txn-${Date.now()}`,
        type: 'redemption',
        rewardId: reward.id,
        rewardName: reward.name,
        cost: reward.cost,
        date: new Date().toISOString(),
        voucherCode: Math.random().toString(36).substring(2, 10).toUpperCase()
      };

      const updatedHistory = [transaction, ...(userProfile?.pointsTransactions || [])];
      const updatedRedeemed = [reward.id, ...(userProfile?.redeemedRewards || [])];

      await updateUserProfile({
        pointsBalance: pointsBalance - reward.cost,
        pointsTransactions: updatedHistory,
        redeemedRewards: updatedRedeemed
      });

      setRedemptionStatus({
        success: true,
        message: `Successfully redeemed ${reward.name}! Voucher code: ${transaction.voucherCode}`
      });

      setTimeout(() => setRedemptionStatus(null), 5000);
    } catch (err) {
      setRedemptionStatus({ success: false, message: 'Redemption failed. Please try again.' });
    }
  };

  const getEarningBreakdown = () => {
    const metrics = {
      cleanups: (userProfile?.totalBags || 0) * 25,
      reports: (userProfile?.issuesReported || 0) * 15,
      miles: Math.floor((userProfile?.totalMiles || 0) * 5),
      community: 50, // Mock for community engagement
    };
    return metrics;
  };

  const earningMetrics = getEarningBreakdown();
  const nextTierPoints = 2500;
  const progressToNextTier = Math.min(100, (pointsBalance / nextTierPoints) * 100);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-stone-900/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 z-[70] h-full w-full sm:max-w-xl lg:max-w-2xl transform flex flex-col bg-stone-50 shadow-2xl transition-transform duration-500 ease-out border-l border-stone-200 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-labelledby="rewards-hub-title"
        aria-modal="true"
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between bg-white border-b border-stone-200 px-6 py-6">
          <div>
            <h3 id="rewards-hub-title" className="text-2xl font-heading font-black text-stone-900">Rewards Hub</h3>
            <p className="text-xs font-bold text-stone-600 uppercase tracking-widest mt-1">Redeem your impact points</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-stone-100 text-stone-600 transition-colors focus:outline-none focus:ring-2 focus:ring-stone-400"
            aria-label="Close rewards hub"
          >
            <X size={24} />
          </button>
        </div>

        {/* Balance Card */}
        <div className="px-6 pt-6">
          <div className="rounded-2xl bg-white border border-stone-200/80 p-6 shadow-sm overflow-hidden relative">
            <div className="relative z-10 flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest mb-1">Total Balance</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-stone-900">{pointsBalance}</span>
                  <span className="text-sm font-bold text-stone-700">PTS</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest mb-1">Current Tier</p>
                <span className="px-3 py-1 bg-forest-evergreen text-white text-[10px] font-black rounded-lg uppercase tracking-tight">Trail Guardian</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold text-stone-700">Progress to Veteran</span>
                <span className="text-[10px] font-bold text-stone-700">{pointsBalance} / {nextTierPoints}</span>
              </div>
              <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-forest-evergreen transition-all duration-1000"
                  style={{ width: `${progressToNextTier}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex px-6 mt-6 gap-2">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl border-2 transition-all ${
              activeTab === 'catalog'
              ? 'bg-stone-900 border-stone-900 text-white'
              : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
            }`}
          >
            Catalog
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl border-2 transition-all ${
              activeTab === 'history'
              ? 'bg-stone-900 border-stone-900 text-white'
              : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
            }`}
          >
            My Activity
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          {redemptionStatus && (
            <div className={`mb-6 p-4 rounded-2xl border flex items-center gap-3 animate-in fade-in slide-in-from-top-4 ${
              redemptionStatus.success ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-red-50 border-red-200 text-red-900'
            }`}>
              {redemptionStatus.success ? <CheckCircle2 size={20} className="shrink-0" /> : <Info size={20} className="shrink-0" />}
              <p className="text-sm font-bold">{redemptionStatus.message}</p>
            </div>
          )}

          {activeTab === 'catalog' ? (
            <div className="space-y-4">
              {/* Category Filter */}
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`shrink-0 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tight border transition-all ${
                      selectedCategory === cat
                      ? 'bg-forest-evergreen border-forest-evergreen text-white shadow-sm'
                      : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Reward Grid */}
              <div className="grid gap-3">
                {filteredRewards.map((reward) => (
                  <div
                    key={reward.id}
                    className="group rounded-2xl border border-stone-200/80 bg-white p-4 shadow-sm transition-all hover:border-forest-evergreen/30 hover:shadow-md"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-stone-50 text-stone-600 group-hover:bg-forest-evergreen/10 group-hover:text-forest-evergreen transition-colors">
                        <reward.icon size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <div className="min-w-0 flex-1">
                            <h4 className="font-bold text-stone-900 group-hover:text-forest-evergreen transition-colors truncate">{reward.name}</h4>
                            <p className="text-[10px] font-bold text-stone-500 uppercase tracking-tight">{reward.category}</p>
                          </div>
                          <span className="shrink-0 ml-3 text-xs font-black text-stone-900 bg-stone-100 px-2.5 py-1 rounded-lg">
                            {reward.cost} PTS
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 font-medium mt-1 leading-relaxed line-clamp-2">{reward.desc}</p>

                        <button
                          onClick={() => handleRedeem(reward)}
                          disabled={pointsBalance < reward.cost}
                          className={`mt-4 w-full h-10 min-h-[40px] rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                            pointsBalance >= reward.cost
                            ? 'bg-stone-900 text-white hover:bg-stone-800'
                            : 'bg-stone-100 text-stone-700 cursor-not-allowed border border-stone-200'
                          }`}
                        >
                          {pointsBalance >= reward.cost ? 'Redeem Reward' : `Need ${reward.cost - pointsBalance} More PTS`}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Earning Stats */}
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-600 mb-4 flex items-center gap-2">
                  <ShoppingBag size={12} /> Point Breakdown
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Cleanups', val: earningMetrics.cleanups, icon: Leaf },
                    { label: 'Reporting', val: earningMetrics.reports, icon: Info },
                    { label: 'Trail Miles', val: earningMetrics.miles, icon: Mountain },
                    { label: 'Community', val: earningMetrics.community, icon: History },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white border border-stone-200/80 p-4 rounded-2xl">
                      <p className="text-[10px] font-bold text-stone-600 uppercase tracking-tight mb-1">{stat.label}</p>
                      <p className="text-xl font-black text-stone-900">+{stat.val}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-600 mb-4 flex items-center gap-2">
                  <Clock size={12} /> Recent Transactions
                </h4>
                <div className="space-y-3">
                  {userProfile?.pointsTransactions?.length > 0 ? (
                    userProfile.pointsTransactions.map((txn) => (
                      <div key={txn.id} className="bg-white border border-stone-200/80 p-4 rounded-2xl flex items-center justify-between">
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-sm text-stone-900 truncate">{txn.rewardName || 'Redemption'}</p>
                          <p className="text-[10px] text-stone-600 font-bold uppercase tracking-tight">
                            {new Date(txn.date).toLocaleDateString()} • Code: {txn.voucherCode}
                          </p>
                        </div>
                        <span className="shrink-0 ml-4 text-sm font-black text-red-600">-{txn.cost}</span>
                      </div>
                    ))
                  ) : (
                    <div className="bg-stone-100/50 border-2 border-dashed border-stone-200 rounded-2xl p-8 text-center">
                      <Gift size={24} className="mx-auto text-stone-300 mb-2" />
                      <p className="text-xs font-bold text-stone-600">No redemptions yet.</p>
                      <button
                        onClick={() => setActiveTab('catalog')}
                        className="mt-3 text-xs font-black text-forest-evergreen uppercase tracking-widest hover:underline"
                      >
                        Explore Catalog
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="shrink-0 p-6 bg-white border-t border-stone-200">
           <div className="flex items-center gap-4 text-stone-600 bg-stone-50 p-4 rounded-2xl border border-stone-200/50">
             <Info size={20} className="shrink-0" />
             <p className="text-[10px] font-bold leading-relaxed uppercase tracking-tight">
               Rewards are fulfilled via email within 24 hours. Digital passes and stickers are sent to <strong>{userProfile?.email}</strong>.
             </p>
           </div>
        </div>
      </aside>
    </>
  );
};

export default RewardsHub;
