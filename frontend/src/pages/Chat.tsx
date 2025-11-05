import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/AuthContext';
import { useConversationStore } from '../context/ConversationContext';
import { conversationsAPI, sendMessageStream } from '../services/api';
import Sidebar from '../components/Sidebar';
import MessageList from '../components/MessageList';
import ChatInput from '../components/ChatInput';
import type { Conversation, Message } from '../types';

export default function Chat() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const {
    conversations,
    currentConversation,
    messages,
    setConversations,
    setCurrentConversation,
    setMessages,
    addMessage,
    updateLastMessage,
    addConversation,
    removeConversation,
  } = useConversationStore();

  const [loading, setLoading] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    loadConversations();
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (currentConversation) {
      loadMessages(currentConversation.id);
    }
  }, [currentConversation?.id]);

  const loadConversations = async () => {
    try {
      const response = await conversationsAPI.getAll();
      setConversations(response.data);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    }
  };

  const loadMessages = async (conversationId: string) => {
    try {
      const response = await conversationsAPI.getById(conversationId);
      setMessages(response.data.messages || []);
    } catch (error) {
      console.error('Failed to load messages:', error);
    }
  };

  const handleNewChat = async () => {
    try {
      const response = await conversationsAPI.create({});
      const newConversation = response.data;
      addConversation(newConversation);
      setCurrentConversation(newConversation);
      setMessages([]);
    } catch (error) {
      console.error('Failed to create conversation:', error);
    }
  };

  const handleSelectConversation = (conversation: Conversation) => {
    setCurrentConversation(conversation);
  };

  const handleDeleteConversation = async (id: string) => {
    try {
      await conversationsAPI.delete(id);
      removeConversation(id);
      if (currentConversation?.id === id) {
        setMessages([]);
      }
    } catch (error) {
      console.error('Failed to delete conversation:', error);
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!currentConversation) {
      await handleNewChat();
      // Wait a bit for the conversation to be created
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    if (!currentConversation) {
      console.error('No conversation selected');
      return;
    }

    setLoading(true);

    // Create user message
    const userMessage: Message = {
      id: `temp-${Date.now()}`,
      conversationId: currentConversation.id,
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    };
    addMessage(userMessage);

    // Create temporary assistant message
    const assistantMessage: Message = {
      id: `temp-assistant-${Date.now()}`,
      conversationId: currentConversation.id,
      role: 'assistant',
      content: '',
      createdAt: new Date().toISOString(),
    };
    addMessage(assistantMessage);
    setStreamingMessageId(assistantMessage.id);

    try {
      await sendMessageStream(
        currentConversation.id,
        content,
        'gpt-3.5-turbo',
        (chunk) => {
          updateLastMessage(chunk);
        },
        (message) => {
          setStreamingMessageId(null);
          // Update the title if it's a new conversation
          if (currentConversation.title === 'New Chat' && messages.length === 0) {
            const newTitle = content.slice(0, 50) + (content.length > 50 ? '...' : '');
            conversationsAPI.update(currentConversation.id, newTitle);
          }
          loadConversations();
        },
        (error) => {
          console.error('Streaming error:', error);
          setStreamingMessageId(null);
        }
      );
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
      />

      <div className="flex-1 flex flex-col">
        {currentConversation ? (
          <>
            <div className="bg-white border-b border-gray-200 p-4">
              <h1 className="text-xl font-semibold text-gray-900">
                {currentConversation.title}
              </h1>
            </div>
            <MessageList messages={messages} />
            <ChatInput
              onSendMessage={handleSendMessage}
              disabled={loading || !!streamingMessageId}
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Welcome to ChatGPT Clone
              </h2>
              <p className="text-gray-600 mb-8">
                Select a conversation or start a new chat to begin
              </p>
              <button
                onClick={handleNewChat}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Start New Chat
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
