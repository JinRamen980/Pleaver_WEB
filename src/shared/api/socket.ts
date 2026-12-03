import { io, type Socket } from 'socket.io-client';
import { SOCKET_URL } from '@/shared/config';

let socket: Socket | null = null;

// 브라우저 전용. 연결은 로그인 이후 명시적으로 connect() 호출 (인증은 httpOnly 쿠키로 전달)
export function getSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      transports: ['websocket'],
      withCredentials: true,
    });
  }
  return socket;
}
