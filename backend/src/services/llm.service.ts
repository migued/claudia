import OpenAI from 'openai';
import { config } from '../config';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export class LLMService {
  private openai: OpenAI;

  constructor() {
    if (!config.openaiApiKey) {
      throw new Error('OpenAI API key is not configured');
    }

    this.openai = new OpenAI({
      apiKey: config.openaiApiKey,
    });
  }

  async streamCompletion(
    messages: Message[],
    model: string = 'gpt-3.5-turbo',
    onChunk: (chunk: string) => void
  ): Promise<void> {
    try {
      const stream = await this.openai.chat.completions.create({
        model: model,
        messages: messages,
        stream: true,
        temperature: 0.7,
        max_tokens: 2000,
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          onChunk(content);
        }
      }
    } catch (error: any) {
      console.error('OpenAI API Error:', error);
      throw new Error(`Failed to get completion: ${error.message}`);
    }
  }

  async getCompletion(messages: Message[], model: string = 'gpt-3.5-turbo'): Promise<string> {
    try {
      const response = await this.openai.chat.completions.create({
        model: model,
        messages: messages,
        temperature: 0.7,
        max_tokens: 2000,
      });

      return response.choices[0]?.message?.content || '';
    } catch (error: any) {
      console.error('OpenAI API Error:', error);
      throw new Error(`Failed to get completion: ${error.message}`);
    }
  }

  getAvailableModels(): string[] {
    return [
      'gpt-4',
      'gpt-4-turbo-preview',
      'gpt-3.5-turbo',
      'gpt-3.5-turbo-16k',
    ];
  }
}
