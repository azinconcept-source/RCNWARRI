import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCms } from '../context/CmsContext';

export const AdminQuickBar: React.FC = () => {
  const { isAdminAuthed } = useCms();
  const { pathname } = useLocation();

  if (!isAdminAuthed) return null;
  if (pathname.startsWith('/admin') || pathname.startsWith('/website-admin')) return null;

  return (
    <div className="cms-admin-quick-pill" role="region" aria-label="Website Admin shortcut">
      <span className="cms-admin-quick-pill__dot" aria-hidden="true" />
      <span className="cms-admin-quick-pill__label">Website Admin</span>
      <Link to="/admin" className="cms-admin-quick-pill__btn">
        Open Dashboard →
      </Link>
    </div>
  );
};
