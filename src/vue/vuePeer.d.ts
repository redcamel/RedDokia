// Minimal Vue 3 ambient declarations for type-checking the Vue adapter against optional peer dependencies.
declare module 'vue' {
  export interface Ref<T = any> {
    value: T;
  }
  export function ref<T>(value: T): Ref<T>;
  export function ref<T = any>(): Ref<T | undefined>;
  export function shallowRef<T>(value: T): Ref<T>;
  export function onMounted(hook: () => void): void;
  export function onBeforeUnmount(hook: () => void): void;
  export function watch(
    source: any,
    cb: (newVal: any, oldVal: any) => void,
    options?: { deep?: boolean; immediate?: boolean }
  ): () => void;
  export function h(type: any, propsOrChildren?: any, children?: any): any;
  export const Teleport: any;
  export type DefineComponent<
    PropsOrPropOptions = {},
    RawBindings = {},
    D = {},
    C = {},
    M = {},
    Mixin = {},
    Extends = {},
    E = {},
  > = {
    new (...args: any[]): {
      $props: PropsOrPropOptions;
      $emit: E;
    } & RawBindings;
    name?: string;
    props?: any;
    emits?: any;
    setup?: (...args: any[]) => any;
  };
  export function defineComponent(options: any): any;
  export function createApp(
    rootComponent: any,
    rootProps?: Record<string, any>
  ): {
    mount(rootContainer: Element | string): any;
    unmount(): void;
  };
}
