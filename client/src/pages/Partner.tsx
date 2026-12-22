import type { IUser } from '@/App';
import DashboardPannel from '@/components/partner/DashboardPannel';
import DeactivateNotice from '@/components/partner/DeactivateNotice';
import PartnerNav, { type PartnerTab } from '@/components/partner/PartnerNav'
import ProductPannel from '@/components/partner/ProductPannel';
import ProfilePannel from '@/components/partner/ProfilePannel';
import useGetCurrentUser from '@/hooks/useGetCurrentUser';
import { setPartnerData } from '@/redux/slice/userSlice';
import type { AppDispatch, RootState } from '@/redux/store/store';
import api from '@/utils/api';
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';

function Partner() {

  useGetCurrentUser();

  const dispatch = useDispatch<AppDispatch>();

  const [activeTab, setActiveTab] = useState<PartnerTab>("dashboard");
  const [saving, setSaving] = useState(false);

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

  const handleUpdatePartnerPrfofile = async (data: IUser) => {
    try {
      setSaving(true);

      const response = await api.patch("/auth/partner/update", {
        name: data?.name,
        newPartnerProfile: {
          slug: data?.partnerProfile?.slug || "",
          bio: data?.partnerProfile?.bio || "",
          website: data?.partnerProfile?.website || "",

          socialLinks: {
            youtube: data?.partnerProfile?.socialLinks?.youtube || "",
            linkedin: data?.partnerProfile?.socialLinks?.linkedin || "",
            github: data?.partnerProfile?.socialLinks?.github || "",
            instagram: data?.partnerProfile?.socialLinks?.instagram || "",
          }
        },
        newPaymentDetails: {
          method: data?.paymentDetails?.method || "upi",
          upiId: data?.paymentDetails?.upiId || "",
          accountHolderName: data?.paymentDetails?.accountHolderName || "",
          accountNumber: data?.paymentDetails?.accountNumber || "",
          ifscCode: data?.paymentDetails?.ifscCode || ""
        }
      });

      if (response?.data?.success) {
        const updatedPartner = response?.data?.data;
        console.log("Updated partner profile:", updatedPartner);
        dispatch(setPartnerData(updatedPartner));
        setActiveTab("dashboard");
      }

      setSaving(false);

      toast.success("Profile updated successfully");

    } catch (error: any) {

      console.error("Error updating partner profile:", error);

      setSaving(false);

      if (error.response?.status === 409) {
        toast.error(error.response?.data?.message || "This profile slug is already taken. Please choose a different one.");
        return
      }

      toast.error("Failed to update profile. Please try again later.");

    }
  }



  return (
    <div className='min-h-screen bg-slate-50'>
      <PartnerNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {
        activeTab === "dashboard" ? (<DashboardPannel />) :
          activeTab === "profile" ? (
            <ProfilePannel
              partner={partner}
              onSave={handleUpdatePartnerPrfofile}
              onCancel={() => setActiveTab("dashboard")}
              saving={saving}
            />
          ) :
            (<ProductPannel />)
      }

    </div>
  )
}

export default Partner