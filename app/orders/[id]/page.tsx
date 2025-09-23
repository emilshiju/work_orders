"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { FormState, OrderType } from "@/types/order_type";
import { getOrderById } from "@/actions/findOrder";
import { useSession } from "next-auth/react";
import { updateOrder } from "@/actions/updateOrder";
import { getAllUser } from "@/actions/userManagement";
import { UserType } from "@/types/user_type";
import toast from "react-hot-toast";
import SingleDisplaySkeleton from "@/components/SingleDisplaySkeleton";
import { BigLoader } from "@/components/Loader";
import { HttpStatus } from "@/types/statusCode";
import { useRouter } from "next/navigation";



export default function OrderDetail() {
  const params = useParams();
  const orderId = params.id as string;

  const [isLoading, setIsLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);

  const router = useRouter();

  const [order, setOrder] = useState<OrderType | null>(null);

  const [state, setState] = useState<FormState>({});

  const [allUser, setAllUser] = useState<UserType[] | null>(null);

  const { data: session, status } = useSession();

  const isManager = session?.user?.role === "MANAGER";

  const handleUpdate = (
    field: "title" | "description" | "priority" | "status" | "assignedToId",
    value: string
  ) => {
    setState((prev) => ({
      ...prev,
      fieldErrors: {
        ...prev.fieldErrors,
        [field]: undefined, // remove error for this field
      },
      // Optionally clear general error
      error: prev.error ? undefined : prev.error,
    }));

    setOrder((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const fetchAllUsers = async () => {
    const res = await getAllUser();

    if (res.success && res.data) {
      setAllUser(res.data);
    }

    if (!res.success && res.error) {
        toast.error(res.error);
      }

  };

  const fetchOrder = async () => {
    if (!orderId) return;

    try {
      const response = await getOrderById(orderId);

      if (response.success && response.data) {
        setOrder(response.data);
      }
      if (!response.success && response.error) {
        toast.error(response.error);
      }
    } catch (error) {
      console.error("Error fetching order:", error);
      toast.error("Error fetching order");
    } finally {
      setInitialLoading(true);
    }
  };

  useEffect(() => {
    fetchAllUsers();

    fetchOrder();
  }, [orderId]);

  if (!initialLoading || !order) {
    return <SingleDisplaySkeleton />;
  }

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("id", order.id);
      formData.append("title", order.title);
      formData.append("description", order.description);
      formData.append("priority", order.priority);
      formData.append("status", order.status);
      if (order.assignedToId) {
        formData.append("assignedTo", order.assignedToId);
      }

      const res = await updateOrder(formData);

      if (res.success) {
        toast.success('successfully updated');
        router.push("/orders");

      }

      if (!res.success && res.status == HttpStatus.OK) {
        setState({
          error: res.error,
          fieldErrors: res.fieldErrors,
        });
      }

      if (!res.success && res.error) {
        toast.error(res.error);
      }
    } catch (error) {
      console.log("error");
      toast.error("internal error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading && <BigLoader />}
      <div className="card max-w-2xl mx-auto">
        <h1 className="text-xl font-semibold mb-6">Order Details</h1>

        {state.error && !state.fieldErrors && (
          <div className="p-3 mb-4 text-sm text-red-600 bg-red-50 rounded-md">
            {state.error}
          </div>
        )}

        <div className="space-y-6">
          {/* Title Field */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Title
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                defaultValue={order.title}
                onBlur={(e) => handleUpdate("title", e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" &&
                  handleUpdate("title", e.currentTarget.value)
                }
                autoFocus
                className="flex-1 px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white"
              />

              {state.fieldErrors?.title && (
                <p className="mt-1 text-sm text-red-600">
                  {state.fieldErrors.title[0]}
                </p>
              )}
            </div>
          </div>

          {/* Description Field */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Description
            </label>

            <div className="space-y-2">
              <textarea
                defaultValue={order.description}
                onBlur={(e) => handleUpdate("description", e.target.value)}
                autoFocus
                rows={4}
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white"
              />
              {state.fieldErrors?.description && (
                <p className="mt-1 text-sm text-red-600">
                  {state.fieldErrors.description[0]}
                </p>
              )}
            </div>
          </div>

          {/* Priority Field */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Priority
            </label>

            <div className="flex gap-2">
              <select
                value={order.priority}
                onChange={(e) => handleUpdate("priority", e.target.value)}
                autoFocus
                className="flex-1 px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white"
              >
                <option value="low">LOW</option>
                <option value="med">MED</option>
                <option value="urgent">URGENT</option>
              </select>
            </div>
          </div>

          {/* Status Field - Managers only */}
          {isManager && (
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Status
              </label>
              <select
                value={order.status}
                onChange={(e) => handleUpdate("status", e.target.value)}
                disabled={isLoading}
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white disabled:opacity-50"
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}

          {/* Assigned To Field - Managers only */}
          {isManager && (
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Assigned To
              </label>
              <select
                value={order.assignedTo?.id} // keep it empty if not assigned
                onChange={(e) => handleUpdate("assignedToId", e.target.value)}
                disabled={isLoading}
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white disabled:opacity-50"
              >
                <option value="">-- Not assigned yet --</option>
                {allUser?.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.email}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Read-only fields */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-600">
            <div>
              <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                Order ID
              </label>
              <p className="text-zinc-900 dark:text-white">{order.id}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">
                Created Date
              </label>
              <p className="text-zinc-900 dark:text-white">
                {" "}
                {order.createdAt.toLocaleString("en-IN", {
                  weekday: "short",
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            SAVE
          </button>
        </div>
      </div>
    </>
  );
}
