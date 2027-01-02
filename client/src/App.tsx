import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import useGetCurrentUser from './hooks/useGetCurrentUser';
import { useSelector } from 'react-redux';
import type { RootState } from './redux/store/store';
import Admin from './pages/Admin';
import Partner from './pages/Partner';
import { Toaster } from './components/ui/sonner';
import useGetAllPublicData from './hooks/useGetAllPublicData';
import PublicPartner from './pages/PublicPartner';
import PublicProduct from './pages/PublicProduct';


interface ISocialLinks {
  instagram?: string;
  youtube?: string;
  twitter?: string;
  facebook?: string;
  linkedin?: string;
  github?: string;
}

interface IPartnerProfile {
  slug?: string;
  bio?: string;
  website?: string;
  socialLinks?: ISocialLinks;
}

interface IPaymentDetails {
  method: "upi" | "bank";
  upiId?: string;
  accountHolderName: string
  accountNumber?: string;
  ifscCode?: string;
}

export interface IUser {
  _id: string;
  firebaseUid: string,
  name: string,
  email: string,
  role: "partner" | "admin",
  partnerProfile: IPartnerProfile,
  paymentDetails: IPaymentDetails,
  totalSales: number,
  totalRevenue: number,
  isActive: boolean,
  createdAt: Date,
  updatedAt: Date

}

export interface IOrder {
  _id: string;
  productId: string;
  partnerId: string;
  productTitle: string;
  productPrice: number;
  customerName: string;
  customerEmail: string;
  partnerEmail: string;
  paymentStatus: "pending" | "paid" | "failed";
  partnerAmount: number;
  adminAmount: number;
  createdAt: Date;
  updatesAt: Date;
}

export interface IAdmin {
  name: string,
  email: string
}

function App() {
  //get the current user, admin and the partner from the redis
  useGetCurrentUser();

  //get all the public partners and products from the redis
  useGetAllPublicData();

  const { user, loading } = useSelector((state: RootState) => state.user);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent">

        </div>
      </div>
    )
  }

  return (
    <div>

      <Toaster />

      <Routes>
        <Route path="/" element={user?.role === "admin" ? (<Navigate to="/admin" replace />) : (<Home />)} />
        <Route path="/admin" element={user?.role === "admin" ? (<Admin />) : (<Navigate to="/" replace />)} />
        <Route path="/partner" element={user?.role === "partner" ? (<Partner />) :
          user?.role === "admin" ? (<Navigate to="/admin" replace />) :
            (<Navigate to="/" replace />)}
        />
        <Route path="/partner/:slug" element={<PublicPartner />} />
        <Route path="/product/:slug" element={<PublicProduct />} />
      </Routes>
    </div>
  )
}

export default App