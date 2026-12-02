# XSTrade Project Center

XSTrade 的公开项目与工具发布中心，用于集中展示项目介绍、下载方式、使用说明和更新记录。

当前站点收录：

- 股票基金管家
- 股票基金助手

## 本地开发

```bash
npm install
npm run docs:dev
```

## 构建

```bash
npm run docs:build
npm run docs:preview
```

## 发布

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。

站点地址：https://xstrade.github.io/plugin-center/

## 自动收录和版本同步

将本站改动合入 main 后，每个需要收录的产品（包括私有仓库）只需接入一次。

1. 把 `examples/publish-to-center.yml` 复制到产品仓库的 `.github/workflows/publish-to-center.yml`。
2. 在产品仓库的 Actions secrets 中配置 `PLUGIN_CENTER_TOKEN`。使用仅授权目标仓库 `xstrade/plugin-center`、具有 Contents 读写权限的 fine-grained token。目标分支需要允许该身份推送。产品仓库自身的读取由工作流自带的 token 完成。
3. 在产品仓库根目录提交下面的 `product-center.json`，再创建包含该文件的标签，发布正式 GitHub Release。每个产品使用唯一且长期稳定的 slug。两个已有项目分别沿用 `stock-funds-extend` 和 `stock-fund-assistant`。
4. 发布后可在产品仓库查看 Publish product update，在本站仓库查看 Pages 部署结果。失败可重跑原工作流。相同 slug 和标签写入同一条记录，按 Release 发布时间展示最新版本。

```json
{
  "slug": "my-tool",
  "name": "我的工具",
  "description": "用于整理本地文件。",
  "download": "https://example.com/download",
  "notesSource": "release-body"
}
```

将示例下载地址替换为公开官网或商店地址，也可省略 download。选择 release-body 表示同意公开该正式 Release 的完整正文，正文以纯文本显示。闭源项目可省略 notesSource，改用 `"publicNotes": { "version": "v1.0.0", "text": "新增批量导出。" }`，版本必须与本次标签完全一致。此模式只传这段公开日志。仓库地址、提交、代码和附件均无需同步。

首次接入后的正式发布会创建首页卡片、目录、侧栏和详情页；后续发布追加日志。历史手工页面保留原下载说明与迁移提醒。正式发布前确认旧页面中的开发计划或迁移说明是否仍适用。已有 Release 如需补录，可在本站工作树运行 `node scripts/import-release.mjs <公开清单路径> <含 release 对象的事件 JSON 路径>`，审核生成的 catalog/releases 文件后随代码提交。
