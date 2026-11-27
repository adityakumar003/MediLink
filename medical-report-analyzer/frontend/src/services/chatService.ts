/**
 * src/services/chatService.ts
 * Patient-doctor chat history and websocket URL helpers.
 */
import api from './api'
import type { ChatMessage } from '../types/chat.types'

export async function getConversation(otherUserId: string): Promise<ChatMessage[]> {
  const res = await api.get<ChatMessage[]>(`/chat/messages/${otherUserId}`)
  return res.data
}

export function buildChatWebSocketUrl(token: string): string {
    const configuredBaseUrl = (
        import.meta.env.VITE_API_URL
        || import.meta.env.VITE_API_BASE_URL
        || ''
    ).trim().replace(/\/+$/, '');

    const baseUrl = configuredBaseUrl || window.location.origin;

    const protocol = baseUrl.startsWith('https://') ? 'wss' : 'ws';
    const host = baseUrl.replace(/^https?:\/\//, '');

    return `${protocol}://${host}/chat/ws?token=${encodeURIComponent(token)}`;
}
