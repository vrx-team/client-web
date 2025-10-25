import { defineStore } from 'pinia';
import { ref, onUnmounted } from 'vue';
import { io, Socket } from 'socket.io-client';

export const useSocketStore = defineStore('socket', () => {
  const socket = ref<Socket | null>(null);
  const connected = ref(false);
  const events = ref<any[]>([]);

  function connect() {
    if (socket.value) return;

    const serverUrl = import.meta.env.VITE_WS_URL || 'http://localhost:3000';
    socket.value = io(serverUrl);

    socket.value.on('connect', () => {
      connected.value = true;
      console.log('WebSocket connected');
    });

    socket.value.on('disconnect', () => {
      connected.value = false;
      console.log('WebSocket disconnected');
    });

    socket.value.on('game-event', (event: any) => {
      events.value.push(event);
      if (events.value.length > 100) {
        events.value.shift();
      }
    });
  }

  function disconnect() {
    if (socket.value) {
      socket.value.disconnect();
      socket.value = null;
      connected.value = false;
    }
  }

  function subscribe(channel: string, game?: string) {
    if (!socket.value) return;

    if (channel === 'game-events' && game) {
      socket.value.emit('subscribe:game-events', game);
    } else if (channel === 'osc') {
      socket.value.emit('subscribe:osc');
    } else if (channel === 'plugins') {
      socket.value.emit('subscribe:plugins');
    }
  }

  function emit(event: string, data?: any) {
    if (!socket.value) return;
    socket.value.emit(event, data);
  }

  function on(event: string, handler: (...args: any[]) => void) {
    if (!socket.value) return;
    socket.value.on(event, handler);
  }

  return {
    connected,
    events,
    connect,
    disconnect,
    subscribe,
    emit,
    on,
  };
});
