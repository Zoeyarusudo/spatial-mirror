# 永久公开链接部署（GitHub + Vercel）

把 Next.js 站点托管在 **Vercel** 并连接 **GitHub**，即可得到长期可用的 `https://…` 地址；需要时再绑定自己的域名。

## 1. 准备

- 已注册 [Mapbox](https://account.mapbox.com/access-tokens/)，有 **Public token**（`pk.` 开头），用于地图与地理搜索。
- 本地能跑通：`npm run build` 无报错。
- 确认 **不要**把 `.env.local` 提交进 Git（仓库里已有 `.gitignore`）。

## 2. 推到 GitHub

在项目根目录（含 `package.json` 的那一层）：

```bash
git init
git add .
git commit -m "Initial commit"
```

在 GitHub 新建空仓库，按页面提示：

```bash
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git branch -M main
git push -u origin main
```

之后每次改代码：`git push`，Vercel 会自动重新部署。

## 3. 在 Vercel 接 GitHub

1. 打开 [vercel.com](https://vercel.com) 并登录。
2. **Add New… → Project → Import** 选中你的 GitHub 仓库。
3. **Framework Preset** 选 **Next.js**（一般会自动识别）。
4. **Root Directory**：代码在仓库根目录则留空；若在子文件夹里再选对应目录。
5. 先点 **Deploy** 也可以；更推荐在下一步配好环境变量再部署。

## 4. 环境变量（必配）

在 Vercel 项目 → **Settings → Environment Variables** 中添加：

| Name | Value | 环境 |
|------|--------|------|
| `NEXT_PUBLIC_MAPBOX_TOKEN` | 你的 Mapbox `pk.…` token | Production（建议 Preview / Development 也各加一份方便测试） |
| `NEXT_PUBLIC_SITE_URL` | 站点的**根 URL**，**不要**末尾 `/` | 同上 |

**`NEXT_PUBLIC_SITE_URL` 填什么？**

- 第一次部署前若还没有域名：可先填你**预期的** Vercel 地址，例如 `https://你的项目名.vercel.app`（与 Vercel 创建项目时生成的域名一致）。
- 部署完成后，到 Vercel 项目 **Domains** 里看 **Production** 的正式域名，若与填的不一致，把 `NEXT_PUBLIC_SITE_URL` 改成完全一致，**Save** 后 **Redeploy** 一次（让 Open Graph / `metadataBase` 生效）。
- 若绑了自定义域名（如 `https://mirror.example.com`），把变量改成该 HTTPS 地址即可。

更多说明见仓库根目录 **`.env.example`**。

## 5. 重新部署

改完环境变量后：Vercel → **Deployments** → 最新一条右侧 **⋯ → Redeploy**（勾选 **Use existing Build Cache** 与否均可）。

## 6. 自定义域名（可选）

Vercel 项目 → **Settings → Domains** → 添加你的域名，按提示在域名 DNS 里加 **CNAME** 或 **A 记录**。证书由 Vercel 自动签发。然后把 `NEXT_PUBLIC_SITE_URL` 改成该域名并再部署一次。

## 7. 上线后检查

- 打开 `https://你的域名/map`，地图瓦片与搜索是否正常（token 是否正确）。
- **地理定位**仅在 **HTTPS**（或 localhost）下可靠；Vercel 默认即为 HTTPS。
- 若分享链接到社交平台预览异常，多半是 `NEXT_PUBLIC_SITE_URL` 与当前访问域名不一致，改对后重部署。

## 8. 说明

- 当前「印象 / 画布」等若仍主要存在 **浏览器 localStorage**，换设备或无痕模式不会同步；多人共用同一「数据」需要再接后端或 BaaS（如 Supabase）。
- 永久链接依赖 **Vercel 与 GitHub 账号及套餐**；免费额度通常足够个人/小作品展示。

若构建失败，把 Vercel 里 **Build Logs** 报错贴出即可排查。
