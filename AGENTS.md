# skynamecat 个人主页

纯静态个人主页（Next.js 静态导出），部署于 https://www.skynamecat.dpdns.org/ 。开发、构建和服务器发布约定见 `README.md` 与 `docs/维护指南.md`。

## Agent skills

### Issue tracker

本仓库的需求和任务以 GitHub Issues 跟踪（`skynamecat/skynamecat.github.io`），操作约定见 `docs/agents/issue-tracker.md`。工作流按需使用：`grill-with-docs` → `to-spec` → `to-tickets` → `implement-spec`；测试、审查、排错分别使用 `tdd`、`code-review`、`diagnosing-bugs`，跨会话交接使用 `handoff`。

### Domain docs

采用单一上下文：`GLOSSARY.md` 和 `docs/adr/`，在实际需要时创建。消费规则见 `docs/agents/domain.md`。
