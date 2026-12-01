# Seedance API 单语言专题站

韩国首站。Node.js 18+，构建无第三方依赖，输出为静态 HTML、CSS、JS 和 WebP。静态站无需账户、网关或应用服务器。运行 npm run build，然后 npm run preview，访问 http://127.0.0.1:4187/ 。

## 页面与价格

首页、型号目录、5 个型号页、价格与预算、2.5 / Flash 比较、接入教程。快照日期和价格见 site/catalog.mjs。报价以 BeatAPI 各型号页的 8 秒无参考视频公开表为准。预算只乘条数，避免跨尺寸、时长和参考输入进行不可靠外推。2026 年 11 月的 9 家按需报价比较与 12 月单条报价是两份有不同日期的快照。更新目录时还要复核语言文件中历史比较、费用示例和文案。原始说明 https://beatapi.io/blog/seedance-2-5-api-pricing 。

## 单语言构建与域名

SITE_LOCALE 默认 ko；site/build.mjs 只加载一个 content/<locale>.mjs。复制站点时沿用同一个仓库与版本，新增日语或俄语内容文件，分别构建到各自的静态托管项目。共享 site/frame.mjs、样式、交互、型号和价格目录。分别核对主站最终语言、当地搜索词、货币说明及示例。外链归因由共享 frame 生成，价格比较来源和创作者来源链接保持原始地址。

不设置 SITE_URL 会生成禁止抓取的本地预览，不输出虚构域名。生产构建使用 SITE_LOCALE=ko SITE_URL=https://实际域名 npm run build。发布 dist 时按目录提供 index.html，未知 URL 返回 HTTP 404。部署后再验证 robots.txt、sitemap.xml、canonical、实际跳转与来源是否能贯穿主站注册、取 Key 和首次成功任务。各国域名单独加入 Google Search Console，韩国另验证 Naver Search Advisor。

## 图片出处

- Flash 追车画面来自 BeatAPI 模型页引用的样片，作者 https://x.com/mi7_crypto/status/2120862780312191148 。
- 2.5 室内画面来自 BeatAPI 作品目录，作者 https://x.com/MaomaoChan__AI/status/2087223135326384530 。
- Mini 商品画面沿用 BeatAPI 的 Seedance 2.0 Mini 页面 https://beatapi.io/seedance-2-mini-api 。

## SEO 与发布验收

预览的页眉使用候选域名 seedanceapi.kr。配置 SITE_URL 后，站名、导航路径、canonical、分享卡、结构化数据和机器索引统一使用生产域名。品牌展示和 API 实际服务地址独立配置。每个生产页面有独立标题与描述，型号目录输出 ItemList，型号详情输出 Service，教程输出 TechArticle。面包屑和 JSON-LD 共用同一棵路径树。每个站点只输出它已经写好的一个语言版本。

价格专题的子页 /pricing/reference-video/ 对应含参考视频的预算。llms.txt 列出所有正文页，llms-full.txt 来自相同 HTML 正文。404.html 独立生成，保持 noindex。静态托管需要按目录索引并对不存在的路径返回真实 404。本地与 GitHub Pages 预览仅提供 HTML 页面供审核，机器文本仅在正式域名构建中发布，避免纯文本副本被单独索引。默认预览会禁止索引；确认域名后用 SITE_URL 构建生产产物。GOOGLE_SITE_VERIFICATION 和 NAVER_SITE_VERIFICATION 可选，有确认过的站点验证码时提供。生产与预览构建在 npm run test:seo 中用临时目录独立检验，不会改写 dist。

发布以后再用 Search Console 和 Naver Search Advisor 实测抓取、提交 sitemap。跨域落地链接携带 utm_source、utm_medium、utm_campaign 和 utm_content，通过主站实际注册和首个成功请求检验归因。

## GitHub Pages 审稿站

线上审稿地址为 https://erickkkyt.github.io/seedance-api-site/ 。韩文文案在 content/ko.mjs，共享价格和型号在 site/catalog.mjs，公共布局和搜索元数据在 site/ 下。向 main 推送会自动测试并发布。需要先审改动时开分支和 PR 即可。

SITE_URL 可指向域名根目录或项目子目录。GitHub Pages 工作流启用 SITE_REVIEW=true，各 HTML 页使用 noindex，允许跟随链接，以便审稿并保留正式域名的首发机会。项目子目录中的 robots.txt 供审查；搜索引擎读取的是主机根目录的 robots.txt。独立域名正式发布时使用实际 SITE_URL，关闭 SITE_REVIEW，并重新构建。
