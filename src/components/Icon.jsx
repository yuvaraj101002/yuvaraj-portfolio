import { Monitor, Server, Database, Cloud, Plug, Wrench, Sparkles, Code2 } from 'lucide-react'

/** Maps lucide icon names used in data files to components (keeps the bundle tree-shaken). */
const ICONS = { Monitor, Server, Database, Cloud, Plug, Wrench, Sparkles, Code2 }

export default function Icon({ name, ...props }) {
  const Component = ICONS[name] ?? Code2
  return <Component aria-hidden="true" {...props} />
}
