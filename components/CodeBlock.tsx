import { isValidElement, type ComponentProps, type ReactNode } from 'react'
import Pre from 'pliny/ui/Pre'
import Mermaid from './Mermaid'

const textOf = (node: ReactNode): string => {
  if (typeof node === 'string') return node
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
  return ''
}

export default function CodeBlock(props: ComponentProps<typeof Pre> & { className?: string }) {
  if (props.className?.includes('language-mermaid')) {
    return <Mermaid chart={textOf(props.children)} />
  }
  return <Pre {...props} />
}
