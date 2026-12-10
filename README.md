# skynamecat 个人主页

纯静态个人主页，保留原有标准/极简模式、明暗主题、背景音乐和本地预设问答。没有盲盒页面、3D 展示、管理后台、API 或数据库依赖。问答仅在浏览器内匹配预设文案，不保存消息。

## 目录

- `frontend/`：Next.js 静态站点，构建输出为 `frontend/out/`。
- `frontend/public/pangbobo/`：保留在 Git 中的原有 3D 资源，页面不引用，当前服务器发布时排除此目录。
- `assets/source/`、`tools/`、`docs/pangbobo/`：保留的模型参考素材、离线制作工具及资产记录；不部署到网站。
- `.github/workflows/deploy-pages.yml`：保留原有 GitHub Pages 发布流程。

## 开发和验证

需要 Node.js 22.13 或以上版本：

```bash
cd frontend
npm ci
npm run dev
# 构建并检查静态页面及被移除功能
npm test
```

## 当前服务器部署

- 本地仓库：工作区 `pdd/`。目录名与部署域名独立。
- 主站：https://www.skynamecat.dpdns.org/
- 服务器：`43.110.55.103`；发布目录：`/var/www/www`。
- 上传内容仅为构建产物，排除 `pangbobo/`；不上传源码、Git、依赖或密钥。
- nginx 配置：`/etc/nginx/hy2.conf`，站点为 `www.skynamecat.dpdns.org`；HTTPS 证书由 acme.sh 自动续期。配置包含 `mime.types`，静态资源按扩展名返回正确类型；修改须先运行 `nginx -t -c /etc/nginx/hy2.conf`，通过后 `systemctl reload hy2-subscription`。
- 域名经 Cloudflare 代理。曾因缺失 MIME 且被缓存导致样式丢失；当时在服务器端为 `index.html` 的 `_next/static` 引用临时添加 `?v=2` 绕过缓存。重新部署会生成新的哈希文件名，无需再添加。
- `pdd.skynamecat.dpdns.org` 仍是独立占位站点，本次没有替换它。

数据库与 Java 后端已从当前版本移除。无需安装 Java、PostgreSQL 或运行常驻 Node 服务，nginx 直接提供静态文件。
