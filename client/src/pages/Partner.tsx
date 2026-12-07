import DashboardPannel from '@/components/partner/DashboardPannel';
import DeactivateNotice from '@/components/partner/DeactivateNotice';
import PartnerNav, { type PartnerTab } from '@/components/partner/PartnerNav'
import ProductPannel from '@/components/partner/ProductPannel';
import ProfilePannel from '@/components/partner/ProfilePannel';
import type { RootState } from '@/redux/store/store';
import React, { useState } from 'react'
import { useSelector } from 'react-redux';

function Partner() {

  const [activeTab, setActiveTab] = useState<PartnerTab>("dashboard");

  const { partner } = useSelector((state: RootState) => state.user);

  if (!partner) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent">

        </div>
      </div>
    )
  }

  if (partner.isActice === false) {
    <DeactivateNotice />
  }

  return (
    <div className='min-h-screen bg-slate-50'>
      <PartnerNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {
        activeTab === "dashboard" ? (<DashboardPannel />) :
          activeTab === "profile" ? (<ProfilePannel />) :
            (<ProductPannel />)
      }

    </div>
  )
}

export default Partner