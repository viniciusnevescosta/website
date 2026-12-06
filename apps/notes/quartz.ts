import { h } from "preact"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

const config = await loadQuartzConfig()
export default config
function SiteFooter() {
  return h("footer", { class: "site-footer" }, h("a", { href: "https://viniciusnevescosta.com/" }, "Personal website"))
}

export const layout = await loadQuartzLayout({ defaults: { footer: [SiteFooter] } })
