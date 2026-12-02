import React, { useState } from 'react';
import { Award } from 'lucide-react';

const NextBadge = ({ progress = 60, title = "Redwood Guardian", requirement = "Log 5 more cleanups", icon: Icon = Award, image }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex flex-col w-full">
      <div className="flex items-center gap-4 mb-4">
        <div className="relative group">
          <div className="w-16 h-16 rounded-2xl bg-poppy/10 flex items-center justify-center border-2 border-dashed border-poppy/30 group-hover:border-poppy/50 transition-colors overflow-hidden">
            {image && !imgError ? (
              <img
                src={image}
                alt=""
                className="w-full h-full object-cover opacity-50 grayscale"
                onError={() => setImgError(true)}
              />
            ) : (
              <Icon size={32} className="text-poppy opacity-50" />
            )}
          </div>
          {/* Decorative elements to make it feel less "ghostly" */}
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full border-2 border-white shadow-sm" />
        </div>
        <div>
          <p className="font-heading font-bold text-forest-deep leading-tight">{title}</p>
          <p className="text-xs text-forest-evergreen font-bold mt-0.5">{requirement}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <span className="text-[10px] font-black uppercase tracking-widest text-forest-evergreen">Progress</span>
          <span className="text-[10px] font-black text-poppy">{progress}%</span>
        </div>
        <div className="w-full bg-forest-evergreen/10 h-2.5 rounded-full overflow-hidden border border-forest-evergreen/20">
          <div
            className="bg-poppy h-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(255,140,0,0.4)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default NextBadge;
