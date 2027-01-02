import type { RootState } from '@/redux/store/store'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { CalendarDays, Clock, ExternalLink, IndianRupee, Package, ShoppingBag } from 'lucide-react';
import { CategoryIcon, PRODUCT_TYPE_META } from '../products/ProductMetaType';
import { Button } from '../ui/button';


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

  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");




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

      <Card className="shadow-sm overflow-hidden">

        <CardHeader className="pb-3 sm:pb-4">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            <CardTitle className="text-base">
              {
                activeTab === "products"
                  ? "Your Products"
                  : "Recent Orders"
              }
            </CardTitle>


            {/* Toggle */}

            <div className="flex w-full sm:w-auto rounded-lg bg-slate-100 p-1">

              <button
                type="button"
                onClick={() =>
                  setActiveTab("products")
                }
                className={`
                  flex-1 sm:flex-none
                  px-4 py-1.5
                  rounded-md
                  text-sm
                  font-medium
                  transition
                  ${activeTab === "products"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                  }
                `}
              >
                Products
              </button>


              <button
                type="button"
                onClick={() =>
                  setActiveTab("orders")
                }
                className={`
                  flex-1 sm:flex-none
                  px-4 py-1.5
                  rounded-md
                  text-sm
                  font-medium
                  transition
                  ${activeTab === "orders"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                  }
                `}
              >
                Orders
              </button>

            </div>

          </div>

        </CardHeader>

        <CardContent className="pt-0">
          {/* product */}
          {
            activeTab === "products" && (

              partnerProducts.length === 0 ? (

                <p className="text-sm text-slate-500 py-10 text-center">
                  No published products yet.
                </p>

              ) : (

                <div className="space-y-3">

                  {
                    partnerProducts.slice(0, 5).map((product) => {

                      const meta = PRODUCT_TYPE_META[product.type];

                      return (

                        <div
                          key={product._id}
                          className="grid grid-cols-[auto_1fr_auto] sm:flex sm:items-center gap-x-3 gap-y-2 sm:gap-4 p-3 sm:p-4 bg-slate-50 border border-slate-100 rounded-xl"
                        >

                          {/* Icon */}

                          <div className="row-start-1 col-start-1 self-center shrink-0">
                            <CategoryIcon
                              type={product.type}
                              size="sm"
                            />
                          </div>


                          {/* Product info */}

                          <div className="row-start-1 col-start-2 min-w-0 sm:flex-1 self-center">

                            <p className="font-medium text-sm sm:text-base text-slate-900 truncate">
                              {product.title}
                            </p>

                            <p className="text-xs text-slate-500 mt-0.5 truncate">
                              {meta?.label ?? product.type}
                            </p>

                          </div>


                          {/* Action */}

                          <div className="row-start-1 col-start-3 self-center shrink-0 sm:order-last">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="shrink-0"
                            >

                              <a
                                href={`/product/${product.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${product.title}`}
                                className="flex items-center justify-center w-full h-full"
                              >
                                <ExternalLink className="h-4 w-4" />
                              </a>

                            </Button>
                          </div>


                          {/* Stats (stacked under title on mobile, right-aligned columns on tablet/desktop) */}

                          <div className="row-start-2 col-start-2 col-span-2 flex flex-wrap items-center gap-x-5 gap-y-1 sm:flex-nowrap sm:gap-6 md:gap-8 sm:shrink-0">

                            <div className="flex items-center gap-1.5 sm:block sm:w-16 sm:text-right">

                              <p className="text-xs text-slate-400">
                                Sales
                              </p>

                              <p className="text-xs sm:text-sm font-medium text-slate-700 tabular-nums">
                                {product.totalSales ?? 0}
                              </p>
                            </div>


                            <div className="flex items-center gap-1.5 sm:block sm:w-28 sm:text-right">
                              <p className="text-xs text-slate-400">
                                Revenue
                              </p>

                              <p className="text-xs sm:text-sm font-medium text-slate-700 tabular-nums">
                                ₹{(product.totalRevenue ?? 0).toFixed(2)}
                              </p>
                            </div>

                          </div>

                        </div>

                      );

                    })
                  }

                </div>

              )

            )
          }

          {/* orders */}
          {activeTab === "orders" && (

            partnerOrders.length === 0 ? (

              <div className="py-10 text-center">

                <ShoppingBag className="h-8 w-8 mx-auto text-slate-300 mb-2" />

                <p className="text-sm text-slate-500">
                  No orders yet.
                </p>

              </div>

            ) : (

              <div className="space-y-3">

                {
                  partnerOrders.slice(0, 5).map((order) => (

                    <div
                      key={order._id}
                      className="grid grid-cols-[auto_1fr_auto] sm:flex sm:items-center gap-x-3 gap-y-2 sm:gap-4 p-3 sm:p-4 bg-slate-50 border border-slate-100 rounded-xl"
                    >

                      {/* Icon */}
                      <div className="row-start-1 col-start-1 self-center h-9 w-9 shrink-0 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <ShoppingBag className="h-4 w-4" />
                      </div>


                      {/* Order info */}
                      <div className="row-start-1 col-start-2 min-w-0 sm:flex-1 self-center">

                        <p className="font-medium text-sm sm:text-base text-slate-900 truncate">
                          {order.productTitle}
                        </p>

                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          Customer: {order.customerName}
                        </p>

                      </div>


                      {/* Amount & status */}
                      <div className="row-start-1 col-start-3 self-center text-right shrink-0 sm:order-last sm:w-28">

                        <p className="font-semibold text-sm text-slate-900 tabular-nums">
                          ₹{order.partnerAmount.toFixed(2)}
                        </p>

                        <span
                          className={`
                            inline-flex
                            items-center
                            text-[11px]
                            font-medium
                            mt-1
                            px-2
                            py-0.5
                            rounded-full
                            capitalize
                            ${order.paymentStatus === "paid"
                              ? "bg-green-50 text-green-700"
                              : order.paymentStatus === "pending"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-red-50 text-red-700"
                            }
                          `}
                        >
                          {order.paymentStatus}
                        </span>

                      </div>


                      {/* Order date & time */}
                      <div className="row-start-2 col-start-2 col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1 sm:flex-col sm:items-end sm:gap-1 text-xs text-slate-500 whitespace-nowrap sm:w-28 sm:shrink-0">

                        <div className="flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                          <span>
                            {
                              new Date(order.createdAt).toLocaleDateString("en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                }
                              )
                            }
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          <span className="tabular-nums uppercase">
                            {
                              new Date(order.createdAt).toLocaleTimeString("en-IN",
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  hour12: true,
                                }
                              )
                            }
                          </span>
                        </div>

                      </div>

                    </div>

                  ))
                }

              </div>

            )

          )
          }
        </CardContent>
      </Card>

    </div>
  )
}

export default DashboardPannel
