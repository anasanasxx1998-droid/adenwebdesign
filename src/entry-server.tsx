import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'

export { getRouteMeta, getRoutePaths, pathInLocale } from './seo'
export { company } from './content'

export function renderPage(path: string) {
  return renderToString(<StaticRouter location={path}><App /></StaticRouter>)
}
