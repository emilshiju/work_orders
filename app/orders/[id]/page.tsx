'use client';

import { useState } from 'react';

export default function OrderDetail() {
  // Dummy data
  const dummyOrder = {
    id: 'ORD-12345',
    title: 'Website Redesign Project',
    description: 'Complete redesign of company website with modern UI/UX and improved performance.',
    priority: 'high',
    status: 'in-progress',
    assignedTo: 'user2',
    createdAt: '2024-01-15'
  };

  const dummyUser = {
    role: 'manager' // Change to 'user' to test non-manager view
  };

  const [order, setOrder] = useState(dummyOrder);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const isManager = dummyUser.role === 'manager';

  const handleUpdate = (field: string, value: string) => {
    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setOrder(prev => ({ ...prev, [field]: value }));
      setEditingField(null);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-xl font-semibold mb-6">Order Details</h1>

      <div className="space-y-6">
        {/* Title Field */}
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
            Title
          </label>
          {editingField === 'title' ? (
            <div className="flex gap-2">
              <input
                type="text"
                defaultValue={order.title}
                onBlur={(e) => handleUpdate('title', e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleUpdate('title', e.currentTarget.value)}
                autoFocus
                className="flex-1 px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white"
              />
              <button
                onClick={() => setEditingField(null)}
                className="px-3 py-2 text-zinc-600 dark:text-zinc-300 hover:text-zinc-800 dark:hover:text-white"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div 
              onClick={() => !isLoading && setEditingField('title')}
              className="group px-3 py-2 border border-transparent hover:border-zinc-300 dark:hover:border-zinc-600 rounded-md cursor-pointer transition-colors"
            >
              <div className="flex justify-between items-center">
                <span className="text-zinc-900 dark:text-white">{order.title}</span>
                <span className="text-blue-600 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Edit
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Description Field */}
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
            Description
          </label>
          {editingField === 'description' ? (
            <div className="space-y-2">
              <textarea
                defaultValue={order.description}
                onBlur={(e) => handleUpdate('description', e.target.value)}
                autoFocus
                rows={4}
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white"
              />
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => setEditingField(null)}
                  className="px-4 py-2 text-zinc-600 dark:text-zinc-300 hover:text-zinc-800 dark:hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div 
              onClick={() => !isLoading && setEditingField('description')}
              className="group px-3 py-2 border border-transparent hover:border-zinc-300 dark:hover:border-zinc-600 rounded-md cursor-pointer transition-colors"
            >
              <div className="flex justify-between items-start">
                <p className="text-zinc-900 dark:text-white whitespace-pre-wrap">
                  {order.description}
                </p>
                <span className="text-blue-600 text-sm opacity-0 group-hover:opacity-100 transition-opacity ml-4">
                  Edit
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Priority Field */}
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
            Priority
          </label>
          {editingField === 'priority' ? (
            <div className="flex gap-2">
              <select
                defaultValue={order.priority}
                onChange={(e) => handleUpdate('priority', e.target.value)}
                autoFocus
                className="flex-1 px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
              <button
                onClick={() => setEditingField(null)}
                className="px-3 py-2 text-zinc-600 dark:text-zinc-300 hover:text-zinc-800 dark:hover:text-white"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div 
              onClick={() => !isLoading && setEditingField('priority')}
              className="group px-3 py-2 border border-transparent hover:border-zinc-300 dark:hover:border-zinc-600 rounded-md cursor-pointer transition-colors"
            >
              <div className="flex justify-between items-center">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  order.priority === 'low' ? 'bg-green-100 text-green-800' :
                  order.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  order.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {order.priority.charAt(0).toUpperCase() + order.priority.slice(1)}
                </span>
                <span className="text-blue-600 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Edit
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Status Field - Managers only */}
        {isManager && (
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Status
            </label>
            <select
              value={order.status}
              onChange={(e) => handleUpdate('status', e.target.value)}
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
              value={order.assignedTo}
              onChange={(e) => handleUpdate('assignedTo', e.target.value)}
              disabled={isLoading}
              className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-700 dark:text-white disabled:opacity-50"
            >
              <option value="user1">John Doe</option>
              <option value="user2">Jane Smith</option>
              <option value="user3">Mike Johnson</option>
              <option value="user4">Sarah Wilson</option>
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
            <p className="text-zinc-900 dark:text-white">{order.createdAt}</p>
          </div>
        </div>
      </div>
    </div>
  );
}