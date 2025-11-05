import { Plus, MessageSquare, Trash2, LogOut } from 'lucide-react';
import { useConversationStore } from '../context/ConversationContext';
import { useAuthStore } from '../context/AuthContext';
import type { Conversation } from '../types';

interface SidebarProps {
  onNewChat: () => void;
  onSelectConversation: (conversation: Conversation) => void;
  onDeleteConversation: (id: string) => void;
}

export default function Sidebar({
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
}: SidebarProps) {
  const { conversations, currentConversation } = useConversationStore();
  const { user, logout } = useAuthStore();

  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <button
          onClick={onNewChat}
          className="w-full flex items-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <Plus size={20} />
          <span>New Chat</span>
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto p-2">
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            className={`group flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer mb-1 transition-colors ${
              currentConversation?.id === conversation.id
                ? 'bg-gray-800'
                : 'hover:bg-gray-800'
            }`}
          >
            <MessageSquare size={16} className="flex-shrink-0" />
            <span
              className="flex-1 truncate text-sm"
              onClick={() => onSelectConversation(conversation)}
            >
              {conversation.title}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteConversation(conversation.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-700 rounded transition-opacity"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* User Info */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex-1 truncate">
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
