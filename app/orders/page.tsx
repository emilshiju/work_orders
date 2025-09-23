// import { prisma } from "@/lib/prisma";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/lib/auth";
// import Link from "next/link";

// export default async function OrdersPage() {
//   const session = await getServerSession(authOptions);
//   if (!session?.user) {
//     return (
//       <div className="card">
//         <h1 className="text-xl font-semibold">Not signed in</h1>
//         <p className="mt-2">Please <Link className="underline" href="/login">sign in</Link>.</p>
//       </div>
//     );
//   }

//   const where: any = session.user.role === "USER" ? { createdById: session.user.id } : {};
//   const orders = await prisma.workOrder.findMany({
//     where,
//     orderBy: { createdAt: "desc" },
//     include: { createdBy: true, assignedTo: true }
//   });

//   return (
//     <div className="card">
//       <h1 className="text-xl font-semibold mb-3">Orders</h1>
//       {orders.length === 0 && <p className="text-sm text-zinc-500">No orders yet.</p>}
//       <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
//         {orders.map((o:any) => (
//           <div key={o.id} className="py-3 flex items-center justify-between">
//             <div>
//               <div className="font-medium">{o.title}</div>
//               <div className="text-xs text-zinc-500">Created by {o.createdBy?.email} · Assigned to {o.assignedTo?.email ?? "—"}</div>
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="badge">{o.status.toLowerCase()}</span>
//               <span className="badge">{o.priority.toLowerCase()}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return (
      <div className="card">
        <h1 className="text-xl font-semibold">Not signed in</h1>
        <p className="mt-2">Please <Link className="underline" href="/login">sign in</Link>.</p>
      </div>
    );
  }

  const where: any = session.user.role === "USER" ? { createdById: session.user.id } : {};
  const orders = await prisma.workOrder.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { createdBy: true, assignedTo: true }
  });

  // Get unique values for filters
  const statuses = await prisma.workOrder.findMany({
    where: session.user.role === "USER" ? { createdById: session.user.id } : {},
    distinct: ['status'],
    select: { status: true }
  });

  const priorities = await prisma.workOrder.findMany({
    where: session.user.role === "USER" ? { createdById: session.user.id } : {},
    distinct: ['priority'],
    select: { priority: true }
  });

  const singleView=()=>{

  }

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
            placeholder="Search orders..."
            className="input input-sm w-full"
          />
        </div>

        {/* Status Filter */}
        <div className="sm:w-40">
          <select className="select select-sm w-full">
            <option value="">All Statuses</option>
            {statuses.map(({ status }:any) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        {/* Priority Filter */}
        <div className="sm:w-40">
          <select className="select select-sm w-full">
            <option value="">All Priorities</option>
            {priorities.map(({ priority }:any) => (
              <option key={priority} value={priority}>{priority}</option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <button className="btn btn-sm btn-primary whitespace-nowrap">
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
    </div>
  );
}