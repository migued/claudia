import prisma from '../utils/prisma';

export class MessageService {
  async createMessage(
    conversationId: string,
    role: 'user' | 'assistant',
    content: string,
    model?: string
  ) {
    const message = await prisma.message.create({
      data: {
        conversationId,
        role,
        content,
        model,
      },
    });

    // Update conversation's updatedAt
    await prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() },
    });

    return message;
  }

  async getMessages(conversationId: string, userId: string) {
    // Verify user owns the conversation
    const conversation = await prisma.conversation.findFirst({
      where: {
        id: conversationId,
        userId,
      },
    });

    if (!conversation) {
      throw new Error('Conversation not found');
    }

    const messages = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
    });

    return messages;
  }
}
