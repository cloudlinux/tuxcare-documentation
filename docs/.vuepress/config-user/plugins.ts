import {containerPlugin} from "@vuepress/plugin-container";
import {ContainerPluginOptions} from "@vuepress/plugin-container/lib/node/containerPlugin";
import { registerComponentsPlugin } from '@vuepress/plugin-register-components'
import { prismjsPlugin } from '@vuepress/plugin-prismjs'
import { path } from '@vuepress/utils'
import { elsStructuredDataPlugin } from '../plugins/elsStructuredData'
import { lastUpdatedPlugin } from '../plugins/lastUpdated'
import { sitemapPlugin } from '../plugins/sitemap'
import { canonicalPlugin } from '../plugins/canonical'

export default [
    prismjsPlugin(),
    elsStructuredDataPlugin,
    lastUpdatedPlugin,
    sitemapPlugin,
    canonicalPlugin,
    containerPlugin({
        type: 'warning',
        before: info => `<div class="warning custom-block"><p class="custom-block-title">${info}</p>`,
        after: () => '</div>',
    } as ContainerPluginOptions),
    containerPlugin({
        type: 'tip',
        before: info => `<div class="tip custom-block"><p class="custom-block-title">${info}</p>`,
        after: () => '</div>',
    } as ContainerPluginOptions),
    containerPlugin({
        type: 'danger',
        before: info => `<div class="danger custom-block"><p class="custom-block-title">${info}</p>`,
        after: () => '</div>',
    } as ContainerPluginOptions),
    // Reference data, not a command to run: the dark surface tells readers to
    // copy and paste, and a page of version tables in it reads as a terminal.
    // Same block, light surface — alignment and the copy button come along.
    containerPlugin({
        type: 'light-code',
        before: () => '<div class="light-code">',
        after: () => '</div>',
    } as ContainerPluginOptions),
    registerComponentsPlugin({
        componentsDir: path.resolve(__dirname, './components'),
    })
]