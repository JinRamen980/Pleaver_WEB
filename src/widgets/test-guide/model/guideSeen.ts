import { useSyncExternalStore } from 'react';

// 테스트 안내를 끝까지 읽고 확인했는지 브라우저에 기억한다
const STORAGE_KEY = 'pleaver.test-guide.confirmed.v1';

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

const getSnapshot = () => window.localStorage.getItem(STORAGE_KEY) === 'true';
// 서버에서는 모르므로 '확인함'으로 두고, 브라우저에서 처음 그릴 때 모달을 띄운다
const getServerSnapshot = () => true;

export function useGuideConfirmed() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function confirmGuide() {
  window.localStorage.setItem(STORAGE_KEY, 'true');
  listeners.forEach((listener) => listener());
}
