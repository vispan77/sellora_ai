import PartnerNav, { type PartnerTab } from '@/components/partner/PartnerNav'
import React, { useState } from 'react'

function Partner() {

  const [activeTab, setActiveTab] = useState<PartnerTab>("dashboard");
  return (
    <div className='min-h-screen bg-slate-50'>
      <PartnerNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

    </div>
  )
}

export default Partner