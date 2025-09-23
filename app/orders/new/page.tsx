"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createOrder } from "@/actions/createOrder";
import Link from "next/link";
import { FormState } from "@/types/order_type";
import { BigLoader } from "@/components/Loader";
import toast from "react-hot-toast";

export default function OrderCreateForm() {
  const router = useRouter();
  const [state, setState] = useState<FormState>({});
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);

    try {
      const result = await createOrder(formData);

      if (result.success) {
        toast.success("success");

        router.push("/orders");
        router.refresh();
      } else {
        setState({
          error: result.error,
          fieldErrors: result.fieldErrors,
        });
      }
    } catch (error) {
      console.log(error);
      toast.success("internal error");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {isLoading && <BigLoader />}
      <div className="card">
        <h1 className="text-xl font-semibold mb-4">Create New Order</h1>

        {state.error && !state.fieldErrors && (
          <div className="p-3 mb-4 text-sm text-red-600 bg-red-50 rounded-md">
            {state.error}
          </div>
        )}

        <form action={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1"
            >
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white"
              placeholder="Enter order title"
            />
            {state.fieldErrors?.title && (
              <p className="mt-1 text-sm text-red-600">
                {state.fieldErrors.title[0]}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1"
            >
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white"
              placeholder="Enter order description"
            />
            {state.fieldErrors?.description && (
              <p className="mt-1 text-sm text-red-600">
                {state.fieldErrors.description[0]}
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Creating..." : "Create Order"}
            </button>

            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-500"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
