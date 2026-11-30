import React from 'react';
import AdminTechCardForm from './AdminTechCardForm';
import AdminBackgroundGrid from './AdminBackgroundGrid';

export default function AdminBanners() {
  return (
    <div className="space-y-8">
      <AdminTechCardForm />
      <AdminBackgroundGrid />
    </div>
  );
}
