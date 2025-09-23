
"use client"
import { useEffect, useState } from "react";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { fetchAllOrder, filterOrder } from "@/actions/listOrder";
import { OrderType } from "@/types/order_type";
import { fi } from "zod/v4/locales";

export default  function OrdersPage({ searchParams }: {
  searchParams: { [key: string]: string | undefined }
}) {


const [orders, setOrders] = useState<OrderType[]>([]);
const [currentPage, setCurrentPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);


  
  // Get unique values for filters
const statusOptions = ["LOW", "MED", "URGENT"];
const [searchText, setSearchText] = useState("");
const [selectedStatus, setSelectedStatus] = useState("");
 const [selectedPriority, setSelectedPriority] = useState("");


const applyFilter=async(page?: number)=>{

 const filtered = await filterOrder({
    search: searchText,
    status: selectedStatus,
    priority: selectedPriority,
    page: page ??1,
  });


  if(filtered.success&&filtered.data){
    setOrders(filtered.data)
    setCurrentPage(filtered.currentPage);
    setTotalPages(filtered.totalPages);
  }
    

}


const fetchAll=async()=>{

  const allOrder=await fetchAllOrder()
  if(allOrder.success&&allOrder.data){
    setOrders(allOrder.data)
  }
}



useEffect(()=>{
  // fetchAll()
  applyFilter()
},[])



  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-xl font-semibold">Orders</h1>
      </div>

      {/* Combined Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6 p-4  rounded-lg">
        {/* Search Input */}
        <div className="flex-1">
          <input
            type="text"
            value={searchText}
            onChange={(e)=>setSearchText(e.target.value)}
            placeholder="Search orders..."
            className="input input-sm w-full"
          />
        </div>

        {/* Status Filter */}
      <div className="sm:w-40">
  <select
  value={selectedStatus} 
  
        onChange={(e) => setSelectedPriority(e.target.value)} 
    className="select select-sm w-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors"
  >
    const statusOptions = ["LOW", "MED", "URGENT"];
    <option value="">All Statuses</option>
    <option value="low">LOW</option>
    <option value="med">MED</option>
    <option value="urgent">URGENT</option>
  </select>
</div>




        {/* Priority Filter */}
        <div className="sm:w-40">
  <select
  value={selectedPriority} 
          onChange={(e) => setSelectedStatus(e.target.value)}
    className="select select-sm w-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors"
  >
    <option value="">All Statuses</option>
    <option value="pending">Pending</option>
    <option value="in-progress">In Progress</option>
    <option value="completed">Completed</option>
    <option value="cancelled">Cancelled</option>
  </select>
</div>



        {/* Search Button */}
        <button onClick={()=>applyFilter()} className="btn btn-sm btn-primary whitespace-nowrap">
          Apply Filters
        </button>
      </div>

      {orders.length === 0 && <p className="text-sm text-zinc-500">No orders yet.</p>}
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {orders.map((o:any) => (
          <div key={o.id} className="py-3 flex items-center justify-between">
            <div>
              <div className="font-medium">{o.title}</div>
              <div className="text-xs text-zinc-500">Created by {o.createdBy?.email} · Assigned to {o.assignedTo?.email ?? "—"}</div>
            </div>
            <div className="flex items-center gap-2">
                <Link href={`/orders/${o.id}`} className="badge badge-primary cursor-pointer hover:bg-blue-600 transition-colors">
                view
              </Link>
              
              <span className="badge">{o.status.toLowerCase()}</span>
              <span className="badge">{o.priority.toLowerCase()}</span>
            </div>
          </div>
        ))}
      </div>



      <div className="flex justify-center gap-2 mt-4">
  <button
    disabled={currentPage === 1}
    onClick={() => applyFilter(currentPage - 1)}
    className="btn btn-sm"
  >
    Previous
  </button>

  <span className="px-2 py-1">{currentPage} / {totalPages}</span>

  <button
    disabled={currentPage === totalPages}
    onClick={() => applyFilter(currentPage + 1)}
    className="btn btn-sm"
  >
    Next
  </button>
</div>



    </div>
  );
}