import { Clock, Cpu, Layers, Zap } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  EagerMountProbePanel,
  LazyMountProbePanel,
  PortalDropReceiverPanel,
  StatefulKeepAliveLabPanel
} from './panels';

export const step14ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'keepalive-stateful-canvas',
    title: 'Stateful Keep-Alive Lab',
    icon: Cpu,
    closable: false,
    component: StatefulKeepAliveLabPanel
  },
  {
    id: 'lazy-deferred-tab',
    title: 'Lazy Deferred Tab',
    icon: Clock,
    badge: 'LAZY',
    component: LazyMountProbePanel
  },
  {
    id: 'eager-background-tab',
    title: 'Eager Background Worker',
    icon: Zap,
    badge: 'EAGER',
    eagerMount: true,
    component: EagerMountProbePanel
  },
  {
    id: 'portal-drop-receiver',
    title: 'Drop Receiver Group',
    icon: Layers,
    component: PortalDropReceiverPanel
  }
];
