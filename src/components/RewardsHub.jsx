import React from 'react';
import { X, Leaf } from 'lucide-react';

/**
 * RewardsHub Component
 * A slide-over drawer that displays the user's points balance and available rewards.
 *
 * @param {boolean} isOpen - Controls the visibility of the drawer.
 * @param {function} onClose - Callback function to close the drawer.
 * @param {number} pointsBalance - The user's current points balance.
 */
const RewardsHub = ({ isOpen, onClose, pointsBalance }) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-forest-deep/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 z-[70] h-full w-full max-w-md transform flex flex-col bg-sage-mist shadow-2xl transition-transform duration-500 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-labelledby="rewards-hub-title"
        aria-modal="true"
      >
        <div className="shrink-0 flex items-center justify-between bg-white border-b border-forest-evergreen/10 px-6 py-6">
          <div>
            <h3 id="rewards-hub-title" className="text-2xl font-heading font-black text-forest-deep">Rewards Hub</h3>
            <p className="text-xs font-bold text-poppy uppercase tracking-widest mt-1">Redeem your impact</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-forest-evergreen/5 text-forest-evergreen transition-colors focus:outline-none focus:ring-2 focus:ring-forest-evergreen"
            aria-label="Close rewards hub"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="ebtt-card bg-forest-evergreen text-white !border-none">
            <p className="text-xs font-bold opacity-60 uppercase tracking-widest mb-1">Current Balance</p>
            <p className="text-4xl font-black">{pointsBalance} <span className="text-xl text-gold">PTS</span></p>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-forest-deep mb-4">Milestone Perks</h4>
            <div className="space-y-4">
              {[
                { name: 'Poppy Sticker Pack', cost: '250 pts', desc: 'Custom trail stickers' },
                { name: 'Local Hero Badge', cost: '500 pts', desc: 'Featured on community board' },
                { name: 'Ranger Kit', cost: '1200 pts', desc: 'High-vis cleanup gear' },
              ].map((perk, idx) => (
                <div
                  key={`${perk.name}-${idx}`}
                  className="group rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm transition-all hover:border-forest-evergreen/30 hover:shadow-md cursor-pointer focus-within:ring-2 focus-within:ring-forest-evergreen"
                  tabIndex="0"
                  role="button"
                >
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-bold text-forest-deep group-hover:text-forest-evergreen transition-colors">{perk.name}</p>
                    <span className="text-[10px] font-black px-2.5 py-1 bg-poppy/10 text-poppy rounded-lg uppercase tracking-tight">{perk.cost}</span>
                  </div>
                  <p className="text-xs text-forest-deep font-medium">{perk.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative background icon */}
        <div className="absolute bottom-[-5%] right-[-5%] opacity-5 pointer-events-none text-forest-deep">
          <Leaf size={200} />
        </div>
      </aside>
    </>
  );
};

export default RewardsHub;
