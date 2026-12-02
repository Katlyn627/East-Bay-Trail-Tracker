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
  {
    id: 'eb-day-pass',
    name: 'East Bay Day Pass',
    category: 'Park Passes',
    cost: 500,
    desc: 'Single day vehicle entry to any EBRPD park.',
    icon: MapIcon,
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'ca-state-pass',
    name: 'CA State Day Pass',
    category: 'Park Passes',
    cost: 1200,
    desc: 'Standard vehicle day-use pass for CA State Parks.',
    icon: MapIcon,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'eb-annual-pass',
    name: 'Annual EBRPD Membership',
    category: 'Park Passes',
    cost: 5000,
    desc: 'Year-long access to East Bay Regional Parks.',
    icon: MapIcon,
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=400'
  },

  // Hiking Gear
  {
    id: 'trail-headlamp',
    name: 'Trail Headlamp',
    category: 'Hiking Gear',
    cost: 1500,
    desc: '200-lumen LED headlamp for dusk hikes.',
    icon: Mountain,
    image: 'https://images.unsplash.com/photo-1504204267155-aaad8e81290d?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'hydration-flask',
    name: '1L Hydration Flask',
    category: 'Hiking Gear',
    cost: 800,
    desc: 'BPA-free insulated water bottle.',
    icon: Mountain,
    image: 'https://images.unsplash.com/photo-1602143394801-ff052306f157?auto=format&fit=crop&q=80&w=400',
    hasColors: true,
    colors: ['Forest Green', 'Trail Amber', 'Alpine Teal', 'Matte Obsidian']
  },
  {
    id: 'trekking-poles',
    name: 'Lightweight Trekking Poles',
    category: 'Hiking Gear',
    cost: 3500,
    desc: 'Collapsible aluminum poles (pair).',
    icon: Mountain,
    image: 'https://images.unsplash.com/photo-1533045610271-972173f27471?auto=format&fit=crop&q=80&w=400',
    hasColors: true,
    colors: ['Slate Grey', 'Carbon Black', 'Peak Blue']
  },
  {
    id: 'daypack-pouch',
    name: 'Daypack Organizer',
    category: 'Hiking Gear',
    cost: 600,
    desc: 'Weather-resistant internal mesh pouch.',
    icon: Mountain,
    image: 'https://images.unsplash.com/photo-1544816153-199d889cc98b?auto=format&fit=crop&q=80&w=400',
    hasColors: true,
    colors: ['Safety Orange', 'Trail Grey', 'Forest Green']
  },

  // Outdoor & Nature
  {
    id: 'field-notebook',
    name: 'Field Notebook',
    category: 'Outdoor & Nature',
    cost: 400,
    desc: 'Waterproof pages for trail notes.',
    icon: Leaf,
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'trail-compass',
    name: 'Magnetic Trail Compass',
    category: 'Outdoor & Nature',
    cost: 700,
    desc: 'Fluid-filled compass with lanyard.',
    icon: Leaf,
    image: 'https://images.unsplash.com/photo-1533234458544-aa736f619a30?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'native-seeds',
    name: 'Native Seed Pack',
    category: 'Outdoor & Nature',
    cost: 200,
    desc: 'Pollinator-friendly CA wildflower seeds.',
    icon: Leaf,
    image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'sticker-pack',
    name: 'Trail Sticker Pack',
    category: 'Outdoor & Nature',
    cost: 150,
    desc: 'Set of 5 high-durability vinyl stickers.',
    icon: Leaf,
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&q=80&w=400'
  },
];

const RewardsHub = ({ isOpen, onClose, pointsBalance }) => {
  const { userProfile, updateUserProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('catalog'); // 'catalog' | 'history'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [redemptionStatus, setRedemptionStatus] = useState(null); // { success: boolean, message: string }
  const [colorSelector, setColorSelector] = useState(null); // { reward: object, selectedColor: string }

  const categories = ['All', 'Park Passes', 'Hiking Gear', 'Outdoor & Nature'];

  const categoryStyles = {
    'Park Passes': {
      light: 'bg-teal-50',
      border: 'border-teal-100 hover:border-teal-200',
      accent: 'border-teal-200',
      icon: 'text-teal-700',
      iconBg: 'bg-teal-50',
      button: 'bg-teal-700 hover:bg-teal-800',
      pill: 'bg-teal-700 text-white border-teal-700'
    },
    'Hiking Gear': {
      light: 'bg-amber-50',
      border: 'border-amber-100 hover:border-amber-200',
      accent: 'border-amber-200',
      icon: 'text-amber-600',
      iconBg: 'bg-amber-50',
      button: 'bg-amber-600 hover:bg-amber-700',
      pill: 'bg-amber-600 text-white border-amber-600'
    },
    'Outdoor & Nature': {
      light: 'bg-emerald-50',
      border: 'border-emerald-100 hover:border-emerald-200',
      accent: 'border-emerald-200',
      icon: 'text-emerald-800',
      iconBg: 'bg-emerald-50',
      button: 'bg-emerald-800 hover:bg-emerald-900',
      pill: 'bg-emerald-800 text-white border-emerald-800'
    }
  };

  const filteredRewards = selectedCategory === 'All'
    ? REWARDS_CATALOG
    : REWARDS_CATALOG.filter(r => r.category === selectedCategory);

  const handleRedeem = async (reward, variant = null) => {
    if (pointsBalance < reward.cost) return;

    if (reward.hasColors && !variant) {
      setColorSelector({ reward, selectedColor: reward.colors[0] });
      return;
    }

    try {
      const transaction = {
        id: `txn-${Date.now()}`,
        type: 'redemption',
        rewardId: reward.id,
        rewardName: variant ? `${reward.name} (${variant})` : reward.name,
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
        message: `Successfully redeemed ${transaction.rewardName}! Voucher code: ${transaction.voucherCode}`
      });

      setColorSelector(null);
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
        {/* Header - More Compact */}
        <div className="shrink-0 flex items-center justify-between bg-white border-b border-stone-200 px-6 py-4">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-emerald-800 text-white rounded-xl">
               <Gift size={20} />
             </div>
             <div>
               <h3 id="rewards-hub-title" className="text-xl font-heading font-black text-stone-900 leading-tight">Rewards Hub</h3>
               <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest">Redeem impact points</p>
             </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-stone-100 text-stone-400 transition-colors focus:outline-none focus:ring-2 focus:ring-stone-400"
            aria-label="Close rewards hub"
          >
            <X size={20} />
          </button>
        </div>

        {/* Balance + Tier Strip - Slimmed down */}
        <div className="px-6 py-4 bg-white border-b border-stone-100 shadow-sm">
          <div className="flex items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-3xl font-black text-stone-900">{pointsBalance}</span>
                <span className="text-[10px] font-black text-stone-900 uppercase tracking-widest mt-2">Points</span>
              </div>
              <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-800 transition-all duration-1000"
                  style={{ width: `${progressToNextTier}%` }}
                />
              </div>
            </div>
            <div className="shrink-0 text-right">
              <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-800 text-[10px] font-black rounded-full uppercase tracking-tight border border-emerald-100">
                Trail Guardian
              </span>
              <p className="text-[9px] font-bold text-stone-700 mt-1 uppercase tracking-tight">
                {nextTierPoints - pointsBalance} to Veteran
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs - Compact */}
        <div className="flex px-6 py-4 gap-3 bg-stone-50/50">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl border transition-all ${
              activeTab === 'catalog'
              ? 'bg-stone-900 border-stone-900 text-white shadow-md'
              : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
            }`}
          >
            Catalog
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl border transition-all ${
              activeTab === 'history'
              ? 'bg-stone-900 border-stone-900 text-white shadow-md'
              : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
            }`}
          >
            Activity
          </button>
        </div>

        {/* Content Area - Maximize Scroll Space */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin relative">
          {colorSelector && (
            <div className="absolute inset-0 z-50 bg-white/95 backdrop-blur-md p-8 animate-in fade-in zoom-in-95">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-xl font-black text-stone-900">Select Variant</h4>
                <button onClick={() => setColorSelector(null)} className="p-2 hover:bg-stone-100 rounded-full">
                  <X size={20} className="text-stone-400" />
                </button>
              </div>
              <p className="text-sm text-stone-600 font-bold mb-6">
                Choose your preferred color for the <span className="text-stone-900">{colorSelector.reward.name}</span>.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {colorSelector.reward.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setColorSelector({ ...colorSelector, selectedColor: color })}
                    className={`p-4 rounded-2xl border-2 font-bold text-sm transition-all text-center ${
                      colorSelector.selectedColor === color
                      ? 'border-emerald-800 bg-emerald-50 text-emerald-900'
                      : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
              <button
                onClick={() => handleRedeem(colorSelector.reward, colorSelector.selectedColor)}
                className="w-full py-4 bg-emerald-800 hover:bg-emerald-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg transition-all"
              >
                Confirm Selection & Redeem
              </button>
            </div>
          )}

          {redemptionStatus && (
            <div className={`mb-6 p-4 rounded-2xl border flex items-center gap-3 animate-in fade-in slide-in-from-top-4 ${
              redemptionStatus.success ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-red-50 border-red-200 text-red-900'
            }`}>
              {redemptionStatus.success ? <CheckCircle2 size={20} className="shrink-0" /> : <Info size={20} className="shrink-0" />}
              <p className="text-sm font-bold">{redemptionStatus.message}</p>
            </div>
          )}

          {activeTab === 'catalog' ? (
            <div className="space-y-6">
              {/* Category Filter - Compact Pills */}
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
                {categories.map(cat => {
                  const style = categoryStyles[cat];
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`shrink-0 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tight border transition-all ${
                        isActive
                        ? (style?.pill || 'bg-stone-900 text-white border-stone-900')
                        : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Reward List/Grid */}
              <div className="grid grid-cols-1 gap-4">
                {filteredRewards.map((reward) => {
                  const style = categoryStyles[reward.category];
                  const canAfford = pointsBalance >= reward.cost;

                  return (
                    <div
                      key={reward.id}
                      className={`group rounded-2xl border bg-white p-5 shadow-sm transition-all hover:shadow-md ${style?.border || 'border-stone-200'}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="relative shrink-0">
                          <div className={`w-20 h-20 rounded-2xl overflow-hidden border-2 ${style?.border || 'border-stone-100 shadow-sm'}`}>
                            {reward.image ? (
                              <img
                                src={reward.image}
                                alt={reward.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                  e.target.nextSibling.style.display = 'flex';
                                }}
                              />
                            ) : null}
                            <div
                              className={`w-full h-full items-center justify-center transition-colors ${style?.iconBg || 'bg-stone-50'} ${style?.icon || 'text-stone-600'} ${reward.image ? 'hidden' : 'flex'}`}
                            >
                              <reward.icon size={24} strokeWidth={2.5} />
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-1">
                            <div className="min-w-0 flex-1">
                              <h4 className="font-black text-stone-900 text-lg leading-tight">{reward.name}</h4>
                              <p className={`text-[10px] font-black uppercase tracking-widest mt-0.5 ${style?.icon || 'text-stone-500'}`}>
                                {reward.category}
                              </p>
                            </div>
                            <div className="shrink-0 text-right">
                              <span className="text-lg font-black text-stone-900">{reward.cost}</span>
                              <span className="text-[10px] font-black text-stone-400 block -mt-1 uppercase">PTS</span>
                            </div>
                          </div>
                          <p className="text-xs text-stone-600 font-bold leading-relaxed line-clamp-2 mb-4">
                            {reward.desc}
                          </p>

                          <button
                            onClick={() => handleRedeem(reward)}
                            disabled={!canAfford}
                            className={`w-full py-2.5 rounded-xl font-black text-[10px] uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-2 ${
                              canAfford
                              ? `${style?.button || 'bg-stone-900 hover:bg-stone-800'} text-white shadow-sm`
                              : 'bg-stone-100 text-stone-500 cursor-not-allowed border border-stone-200'
                            }`}
                          >
                            {canAfford ? (
                              <>Redeem Now <ChevronRight size={14} /></>
                            ) : (
                              `Need ${reward.cost - pointsBalance} pts`
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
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
                    { label: 'Cleanups', val: earningMetrics.cleanups, icon: Leaf, color: 'text-emerald-700', bg: 'bg-emerald-50' },
                    { label: 'Reporting', val: earningMetrics.reports, icon: Info, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Trail Miles', val: earningMetrics.miles, icon: Mountain, color: 'text-teal-700', bg: 'bg-teal-50' },
                    { label: 'Community', val: earningMetrics.community, icon: History, color: 'text-forest-evergreen', bg: 'bg-stone-50' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white border border-stone-200 p-4 rounded-2xl flex flex-col items-center text-center shadow-sm">
                      <div className={`p-2 rounded-lg ${stat.bg} ${stat.color} mb-2`}>
                        <stat.icon size={16} />
                      </div>
                      <p className="text-[9px] font-black text-stone-500 uppercase tracking-widest mb-0.5">{stat.label}</p>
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
                      <div key={txn.id} className="bg-white border border-stone-200 p-4 rounded-2xl flex items-center justify-between shadow-sm">
                        <div className="min-w-0 flex-1">
                          <p className="font-black text-sm text-stone-900 truncate">{txn.rewardName || 'Redemption'}</p>
                          <p className="text-[10px] text-stone-500 font-bold uppercase tracking-tight">
                            {new Date(txn.date).toLocaleDateString()} • {txn.voucherCode}
                          </p>
                        </div>
                        <span className="shrink-0 ml-4 text-sm font-black text-red-600">-{txn.cost}</span>
                      </div>
                    ))
                  ) : (
                    <div className="bg-stone-100/50 border-2 border-dashed border-stone-200 rounded-2xl p-8 text-center">
                      <Gift size={24} className="mx-auto text-stone-300 mb-2" />
                      <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest">No redemptions yet.</p>
                      <button
                        onClick={() => setActiveTab('catalog')}
                        className="mt-3 text-[10px] font-black text-emerald-800 uppercase tracking-[0.2em] hover:underline"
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

        {/* Footer info - Slimmer */}
        <div className="shrink-0 p-6 bg-white border-t border-stone-100">
           <div className="flex items-start gap-4 text-stone-600 bg-stone-50 p-4 rounded-2xl border border-stone-100">
             <Info size={16} className="shrink-0 mt-0.5 text-stone-400" />
             <p className="text-[9px] font-bold leading-relaxed uppercase tracking-widest text-stone-500">
               Fulfillment takes 24 hours. Digital passes sent to <span className="text-stone-900">{userProfile?.email}</span>.
             </p>
           </div>
        </div>
      </aside>
    </>
  );
};

export default RewardsHub;
