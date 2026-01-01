let activeEffect = null;
const queue = new Set();
let flushing = false;

export function createSignal(initialValue) {
  let localValue = initialValue;
  const subscriber = new Set();

  const getValue = () => {
    if (activeEffect) {
      subscriber.add(activeEffect);
      activeEffect.deps.add(subscriber);
    }
    return localValue;
  };

  const setValue = (newValue) => {
    localValue = newValue;
    subscriber.forEach((fn) => queue.add(fn));
    scheduleFlush();
  };

  return [getValue, setValue];
}

export function effect(fn) {
  const effectFn = () => {
    cleanup(effectFn);
    activeEffect = effectFn;
    fn();
    activeEffect = null;
  };
  effectFn.deps = new Set();
  effectFn();
}

function cleanup(effectFn) {
  effectFn.deps.forEach((subscribers) => {
    subscribers.delete(effectFn);
  });
  effectFn.deps.clear();
}

function scheduleFlush() {
  if (flushing) return;
  flushing = true;
  queueMicrotask(() => {
    queue.forEach((fn) => fn());
    queue.clear();
    flushing = false;
  });
}
