import TOCInline from 'pliny/ui/TOCInline'
import CodeBlock from './CodeBlock'
import BlogNewsletterForm from 'pliny/ui/BlogNewsletterForm'
import type { MDXComponents } from 'mdx/types'
import Image from './Image'
import CustomLink from './Link'
import TableWrapper from './TableWrapper'
import {
  EvolutionBridge,
  PlainEnglishExplainer,
  FlowExplorer,
  SystemDesignCard,
  LabStep,
  SpotTheBug,
} from './learn/LearnWidgets'
import { SecuritySandbox } from './learn/SecuritySandbox'

export const components: MDXComponents = {
  Image,
  TOCInline,
  a: CustomLink,
  pre: CodeBlock,
  table: TableWrapper,
  BlogNewsletterForm,
  EvolutionBridge,
  PlainEnglishExplainer,
  FlowExplorer,
  SystemDesignCard,
  LabStep,
  SpotTheBug,
  SecuritySandbox,
}
