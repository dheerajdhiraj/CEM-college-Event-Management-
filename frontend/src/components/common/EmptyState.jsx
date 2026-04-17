import React from 'react';
import { Sparkles, ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmptyState = ({ 
  icon: Icon = Sparkles, 
  title = "Nothing here yet", 
  description = "Start your journey by exploring or creating something new.",
  actionLabel,
  actionLink,
  onAction
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center animate-fade-in">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-indigo-500/10 blur-[40px] rounded-full" />
        <div className="relative w-20 h-20 rounded-3xl bg-white border border-gray-100 shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
          <Icon size={32} className="text-indigo-500" />
        </div>
      </div>
      
      <h3 className="text-2xl font-black tracking-tight mb-3 text-gray-900">
        {title}
      </h3>
      
      <p className="text-gray-500 font-medium max-w-[320px] mb-8 leading-relaxed">
        {description}
      </p>

      {(actionLabel && (actionLink || onAction)) && (
        actionLink ? (
          <Link 
            to={actionLink} 
            className="btn btn-primary px-8 shadow-lg shadow-indigo-100"
          >
            {actionLabel}
            <ArrowRight size={18} />
          </Link>
        ) : (
          <button 
            onClick={onAction}
            className="btn btn-primary px-8 shadow-lg shadow-indigo-100"
          >
            <Plus size={18} />
            {actionLabel}
          </button>
        )
      )}
    </div>
  );
};

export default EmptyState;
