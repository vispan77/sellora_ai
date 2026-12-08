import type { IUser } from '@/App';
import React, { useState } from 'react';
import { Button } from '../ui/button';
import { ExternalLink } from 'lucide-react';



interface ProfilePannelProps {
  partner: IUser;
  onSave: (data: IUser) => void;
  onCancel: () => void;
  saving: boolean;
}

function ProfilePannel({ partner, onSave, onCancel, saving = false }: ProfilePannelProps) {

  const [form, setForm] = useState<IUser>(partner);

  const updateUser = (key: "name", value: string) => {
    setForm((previousForm) => ({
      ...previousForm,
      [key]: value
    }))
  }
  return (
    <div className='mx-auto max-w-3xl px-8 py-10'>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Complete Your Partner Profile
          </h1>

          <p className="mt-1 text-slate-500">
            Set up your profile and payment details
            to start selling digital products on
            SelloraAI.
          </p>
        </div>

        {
          partner?.partnerProfile?.slug && (
            <Button variant="outline" className="shrink-0">
              <ExternalLink className='mr-2 w-h h-4' />
              View Public Profile
            </Button>
          )
        }

      </div>
    </div>
  )
}

export default ProfilePannel
