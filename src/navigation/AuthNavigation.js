import { CommonActions, createNavigationContainerRef } from '@react-navigation/native';
import { PUBLIC_ROUTES } from '../models/rutas/rutas.model';

export const navigationRef = createNavigationContainerRef();

let isReady = false;
const pendingActions = [];

export function onNavReady() {
  isReady = true;
  while (pendingActions.length) {
    const fn = pendingActions.shift();
    try { fn(); } catch { }
  }
}

function runOrQueue(actionFn) {
  if (isReady && navigationRef.isReady()) {
    actionFn();
  } else {
    pendingActions.push(actionFn);
  }
}

export function resetToAuth() {
  runOrQueue(() => {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: PUBLIC_ROUTES.LOGIN }],
      })
    );
  });
}
