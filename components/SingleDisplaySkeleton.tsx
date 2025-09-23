

const SingleDisplaySkeleton=()=>{

    return (

        <div className="card max-w-2xl mx-auto animate-pulse">
  <div className="h-7 bg-zinc-300 dark:bg-zinc-700 rounded w-1/4 mb-6"></div>

  {/* Error State Skeleton */}
  <div className="p-3 mb-4 bg-zinc-200 dark:bg-zinc-700 rounded-md">
    <div className="h-4 bg-zinc-300 dark:bg-zinc-600 rounded w-full"></div>
  </div>

  <div className="space-y-6">
    {/* Title Field Skeleton */}
    <div>
      <div className="h-4 bg-zinc-300 dark:bg-zinc-700 rounded w-1/6 mb-2"></div>
      <div className="flex gap-2">
        <div className="flex-1 h-10 bg-zinc-200 dark:bg-zinc-700 rounded-md"></div>
        <div className="h-3 bg-zinc-300 dark:bg-zinc-600 rounded w-1/4 mt-1"></div>
      </div>
    </div>

    {/* Description Field Skeleton */}
    <div>
      <div className="h-4 bg-zinc-300 dark:bg-zinc-700 rounded w-1/4 mb-2"></div>
      <div className="space-y-2">
        <div className="h-24 bg-zinc-200 dark:bg-zinc-700 rounded-md"></div>
        <div className="h-3 bg-zinc-300 dark:bg-zinc-600 rounded w-1/3"></div>
      </div>
    </div>

    {/* Priority Field Skeleton */}
    <div>
      <div className="h-4 bg-zinc-300 dark:bg-zinc-700 rounded w-1/6 mb-2"></div>
      <div className="flex gap-2">
        <div className="flex-1 h-10 bg-zinc-200 dark:bg-zinc-700 rounded-md"></div>
      </div>
    </div>

    {/* Status Field Skeleton - Managers only */}
    <div>
      <div className="h-4 bg-zinc-300 dark:bg-zinc-700 rounded w-1/6 mb-2"></div>
      <div className="w-full h-10 bg-zinc-200 dark:bg-zinc-700 rounded-md"></div>
    </div>

    {/* Assigned To Field Skeleton - Managers only */}
    <div>
      <div className="h-4 bg-zinc-300 dark:bg-zinc-700 rounded w-1/4 mb-2"></div>
      <div className="w-full h-10 bg-zinc-200 dark:bg-zinc-700 rounded-md"></div>
    </div>

    {/* Read-only fields Skeleton */}
    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-600">
      <div>
        <div className="h-3 bg-zinc-300 dark:bg-zinc-600 rounded w-1/4 mb-1"></div>
        <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-3/4"></div>
      </div>
      <div>
        <div className="h-3 bg-zinc-300 dark:bg-zinc-600 rounded w-1/3 mb-1"></div>
        <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-full"></div>
      </div>
    </div>

    {/* Save Button Skeleton */}
    <div className="w-full h-10 bg-zinc-300 dark:bg-zinc-600 rounded-md"></div>
  </div>
</div>
    )
}

export default SingleDisplaySkeleton