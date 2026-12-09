# schnuffel-bunny.com 网站协作指南

欢迎一起维护 [https://schnuffel-bunny.com](https://schnuffel-bunny.com)！  
本仓库已接入**自动检查 + 预览 + 自动发布**：任何修改合并进 `main` 分支后约 **30 秒**会自动上线。你可以按自己熟悉的方式参与修改，不需要联系管理员手动发布。

---

## 一、网站文件结构速查

所有公开网页和图片都在 `public/` 目录下：

| 路径 | 对应页面 / 用途 |
| --- | --- |
| `public/index.html` | 德语首页 |
| `public/index_eng.html` | 英语首页 |
| `public/apps.html` / `public/apps_eng.html` | Apps 页（德语 / 英语） |
| `public/imprint.html` / `public/imprint_eng.html` | Impressum / Legal Notice 页（德语 / 英语） |
| `public/SchnuffelLinks.html` | 相关链接页 |
| `public/SchnuffelBackups.html` | 备份链接页 |
| `public/404.html` | 404 页面 |
| `public/assets/` | 全站图片、图标与样式文件 `style.css` |

> **修改注意事项**：
> - 页面中引用本站图片/样式请统一写 `/assets/文件名`（注意区分大小写）。
> - 外部链接建议保留 `target="_blank" rel="noopener noreferrer"`。
> - 单个静态文件不要超过 **20 MB**（图片建议压缩后再上传）。
> - 不要直接改动根目录的 `wrangler.jsonc` 和 `.github/`（除非明确在调整构建配置）。

---

## 二、三种修改方式（按习惯任选一种）

无论用哪种方式，规则都一样：**在临时分支修改 → 提交 Pull Request（PR）→ 检查并预览 → 合并进 `main` 自动上线**。这样多人同时改也不会互相覆盖。

### 方式 1：直接在 GitHub 网页改（零基础推荐，什么都不用装）
适合改文字、改链接、上传/替换少量图片：

1. **改网页文字或链接**：点进 `public/`，打开要改的 `.html` 文件，点右上角小铅笔图标 **✏️（Edit this file）** 直接修改。
2. **上传或替换图片**：点进 `public/assets/`，点右上角 **Add file → Upload files**，把文件拖进去（同名文件会自动替换）。
3. **提交修改单（PR）**：
   - 点右上角绿色按钮 **Commit changes...**，简单写一句改了什么（如“更新首页外链”）。
   - 底部保持默认选中 **Create a new branch for this commit and start a pull request**（GitHub 会自动新建临时分支，不用自己起名）。
   - 点 **Propose changes** → 下一页点 **Create pull request**。

### 方式 2：使用 GitHub Desktop 图形软件（适合一次改多个文件/多张图）
适合不习惯命令行、但想在自己电脑上批量改网页和图片的成员：

1. 安装 [GitHub Desktop](https://desktop.github.com/) 并登录 GitHub 账号。
2. 首次使用：**File → Clone repository**，选择 `Schnuffel-Bunny/schnuffel-bunny-com` 下载到本地。
3. **每次开始改之前**：
   - 顶部 **Current branch** 切回 `main`，点右上角 **Fetch origin / Pull origin** 拉取最新版本；
   - 点 **Current branch → New branch**，起一个简短的英文名（如 `update-apps-links`），点 **Create branch**。
4. 用任意编辑器（如记事本、VS Code）修改本地 `public/` 里的文件或放入图片。
5. 回到 GitHub Desktop：左下角填一句修改说明 → 点 **Commit to ...** → 点右上角 **Publish branch** → 点 **Create Pull Request**（会自动打开浏览器进入 PR 页面）。

### 方式 3：Git 命令行 + 本地预览（适合熟悉开发的成员）
```bash
# 1. 首次克隆仓库
git clone https://github.com/Schnuffel-Bunny/schnuffel-bunny-com.git
cd schnuffel-bunny-com

# 2. 每次修改前先同步最新 main，并切新分支
git checkout main
git pull origin main
git checkout -b fix/my-change

# 3. 修改 public/ 下的文件后，可先本地自检与预览（需 Node.js 22+）
node scripts/check-site.mjs
npx wrangler dev

# 4. 提交并推送分支
git add .
git commit -m "说明你改了什么"
git push -u origin fix/my-change
```
推送后，打开 GitHub 仓库页面点击提示条中的 **Compare & pull request** 创建 PR。

---

## 三、自查、预览、互审与合并上线

创建 PR 后，等待约 **15 秒**，页面下方会出现检查结果和预览链接：

1. **看自动体检（`Site Check / check`）**：
   - 自动检查 HTML 结构、站内图片/链接是否存在断链、单个文件是否超过 20 MB。
   - 变成绿色 **✅** 表示通过。
   - 如果出现红色 **❌**：点旁边的 **Details** 看最底部的报错行（会写明哪个文件的哪个路径不对）。修好后继续提交到同一个分支（网页端可点 PR 顶部 **Files changed** → 文件右上角 `...` → **Edit file**），检查会自动重跑。
2. **看真实预览（Cloudflare Preview URL）**：
   - Cloudflare 会在 PR 页面自动生成临时预览网址，点开后建议分别用**电脑宽屏**和**手机（或浏览器窄屏）**看一眼布局和图片是否正常。
3. **需要队友帮忙把关时（可选互审）**：
   - 如果是小修改，自己检查通过并确认预览无误后，**可以直接自己合并上线**，不用等别人。
   - 如果是大改版或拿不准效果，可以在 PR 页面右侧 **Reviewers** 选一位队友帮忙看；队友打开 PR 顶部 **Files changed** 核对差异，点右上角 **Review changes** 留下意见或选 **Approve**。
4. **合并上线**：
   - 点击页面底部绿色按钮 **Merge pull request → Confirm merge**。
   - 合并后可顺手点一下 **Delete branch** 清理临时分支。
   - 等待约 **30 秒**，刷新 [https://schnuffel-bunny.com](https://schnuffel-bunny.com) 即可看到更新！

---

## 四、遇到冲突或改坏了怎么自己处理？

### 1. 提示 `This branch is out-of-date with the base branch`
说明在你修改期间，有其他成员刚合并了新内容。
- 直接点页面上的 **Update branch** 按钮，GitHub 会自动把最新改动同步进来，几秒后就能正常点 Merge。

### 2. 提示 `This branch has conflicts that must be resolved`
说明你和另一位成员刚好改到了**同一个文件的同一段文字**（系统已帮你拦住，不会覆盖对方）：
- 点击 **Resolve conflicts** 按钮，网页上会显示类似下面的冲突块：
  ```html
  <<<<<<< 你的分支名
  （这是你改的内容）
  =======
  （这是别人刚合并进 main 的内容）
  >>>>>>> main
  ```
- 删掉 `<<<<<<<`、`=======`、`>>>>>>>` 这三行标记，留下你们最终想保留的内容（可以只留一边，也可以把两边合并在一起）。
- 点右上角 **Mark as resolved** → 点 **Commit merge**，等自动检查再次变绿后即可正常 Merge。

### 3. 合并上线后发现改坏了，怎么立刻撤回？
- 打开本仓库顶部的 **Pull requests → Closed**，点开你刚才合并的那一条 PR。
- 拉到页面底部点击 **Revert** 按钮，GitHub 会自动生成一条“撤销本次修改”的 PR。
- 直接把这条 Revert PR 合并进去，30 秒后网站就会恢复到修改前的样子。
