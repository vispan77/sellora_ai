import type { RootState } from '@/redux/store/store'
import React from 'react'
import { useSelector } from 'react-redux'
import { Card, CardContent } from '../ui/card';
import { IndianRupee, Package, ShoppingBag } from 'lucide-react';


interface StateCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
}

function StateCard({ label, value, icon }: StateCardProps) {
  return (
    <Card className="shadow-sm">
      <CardContent className="flex items-center justify-between py-5 sm:py-6">

        <div className="min-w-0">

          <p className="text-sm text-slate-500">
            {label}
          </p>

          <p className="text-xl sm:text-2xl font-semibold text-slate-900 mt-1 truncate">
            {value}
          </p>

        </div>

        <div className="h-10 w-10 shrink-0 rounded-lg bg-indigo-50 flex items-center justify-center
         text-indigo-600"
        >
          {icon}
        </div>

      </CardContent>
    </Card>
  )
}

function DashboardPannel() {

  const { partner } = useSelector((state: RootState) => state.user);

  const { allPublicProducts, allOrders } = useSelector((state: RootState) => state.public);

  const partnerProducts = allPublicProducts.filter((product) => product.partnerId === partner?._id);

  const partnerOrders = allOrders.filter((order) => order.partnerId === partner?._id);

  const totalRevenue = partner?.totalRevenue ?? 0;

  const totalSales = partner?.totalSales ?? 0;

  const activeProducts = partnerProducts.length;

  const activeOrders = partnerOrders.length;




  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 space-y-6 sm:space-y-8">

      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
          Hello, {partner?.name || "Partner"} 👋
        </h1>

        <p className="text-sm sm:text-base text-slate-500 mt-1">
          Here’s an overview of your store performance.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Your Analytics
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Track your sales, earnings, and product performance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">

        <StateCard
          label="Total Earnings"
          value={`₹${totalRevenue.toFixed(2)}`}
          icon={
            <IndianRupee className="h-5 w-5" />
          }
        />

        <StateCard
          label="Total Sales"
          value={String(totalSales)}
          icon={
            <ShoppingBag className="h-5 w-5" />
          }
        />

        <StateCard
          label="Active Products"
          value={String(activeProducts)}
          icon={
            <Package className="h-5 w-5" />
          }
        />

      </div>

    </div>
  )
}

export default DashboardPannel
