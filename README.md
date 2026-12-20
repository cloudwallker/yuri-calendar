# 百合日历

### A yuri-themed calendar with a place for all 366 dates

**Browse the year by month, open a date's detail dialog, and share it with a `#MM-DD` link. February 29 is always included, and today follows Beijing time.**

**按月浏览全年 366 个日期，打开日期详情，并通过 `#MM-DD` 链接分享某一天。始终保留 2 月 29 日，按北京时间定位今天。**

A public static calendar that runs directly in the browser. The current release provides date navigation and sharing, with an empty event dataset in `data/events.json`.

这是一个直接在浏览器中运行的公开百合主题静态日历，采用米白、淡紫和粉色界面。当前提供日期导航与分享功能，事件数据集 `data/events.json` 为空。

[Open calendar / 打开日历](https://cloudwallker.github.io/yuri-calendar/) · [Run locally / 本地运行](#本地运行)

项目仓库：[`cloudwallker/yuri-calendar`](https://github.com/cloudwallker/yuri-calendar)。站点地址：[百合日历](https://cloudwallker.github.io/yuri-calendar/)。发布状态可在仓库的 Pages 设置和 Actions 中查看。

![yuri-calendar](docs/images/cartoon-infographic.png)

## 本地运行

安装 Node.js 22 或更新版本后，在项目根目录运行：

```sh
npm run dev
```

打开 [http://127.0.0.1:4173](http://127.0.0.1:4173)。请通过本地 HTTP 服务访问，避免直接双击 HTML 时浏览器对模块和 JSON 请求的限制。

“今天”按北京时间（Asia/Shanghai）计算，与访问者设备时区无关。直接打开首页会自动定位到当月并打开当天的日期详情；已有 `#MM-DD` 分享链接优先显示指定日期。关闭弹窗后可以继续浏览全年，刷新不带日期的首页则再次显示当天。

使用月导航查看全年日期；选择日期后打开详情弹窗，也可通过地址片段直接定位，例如 `#02-29`。点击“今天”回到当前日期。

Use the previous and next day buttons in a date dialog to browse across months and the year boundary. The shareable link updates with the selected day.

日期详情支持连续切换前一天和后一天，可跨月、跨年并保留 2 月 29 日。切换时分享链接同步更新。

## 文件结构

```text
index.html          页面入口
assets/styles.css   样式
assets/app.js       页面交互
assets/calendar.js  日历与日期逻辑
data/events.json    事件数据，首版为空
scripts/serve.mjs   本地静态服务器
package.json        本地运行命令
.nojekyll           GitHub Pages 静态发布标记
```

## 发布到 GitHub Pages

1. 创建公开仓库 `cloudwallker/yuri-calendar`，将项目文件提交并推送至 `main` 分支。入口 `index.html` 和 `.nojekyll` 应位于仓库根目录。
2. 在仓库 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **Deploy from a branch**。
3. 选择分支 **main**、目录 **/ (root)**，保存。
4. 等待 GitHub 完成部署，再访问目标地址。可在仓库 **Actions** 中查看发布进度与错误。

后续更新提交并推送至 `main` 即可触发重新发布。部署后应检查月份切换、今天按钮、日期弹窗，以及带 `#02-29` 的直接访问链接。仓库与网址都是公开的，请只提交适合公开的数据。

## 事件与图片的后续扩展

首版没有事件录入界面、事件内容或图片生成流程。后续事件将保留真实发生年份；查看某一天时，计划展示同月同日、今年及此前 19 年内的事件，并按真实年份降序排列。

事件数据应表达真实日期、标题、说明和来源链接；若包含图片，还需记录图片路径、出处及允许转载的依据。字段和校验规则应在接入事件展示时确定，不能仅凭示例数据假定录入功能已经实现。

图片应提前准备并作为静态资源展示。公开可浏览不等于可以免费转载，采用外部图片前需要确认转载许可并保留出处。

## 未来迁移至 Cloudflare Pages

现有文件可直接作为静态站点部署。需要迁移时，在 Cloudflare Pages 连接该仓库，选择 `main` 作为生产分支，不使用框架预设或构建命令，将项目根目录设为发布目录。部署后检查资源路径、日期链接与交互，再按需绑定自定义域名。

当前无需 Functions、数据库或 R2。只有后续资源规模或访问需求确实需要时，再评估额外服务；域名、图片生成与存储费用分别计算。

## Interface / 界面体验

A year-round 366-date calendar with month navigation, shareable date details, visible keyboard focus, and arrow-key, Home and End date navigation.

全年 366 日期日历，提供月份跳转、可分享的日期详情、可见键盘焦点，以及方向键、Home 和 End 日期导航。

With a date button focused, press Page Up for the previous month or Page Down for the next month. Shorter months land on their last day, including February 29. Navigation stops at the January and December boundaries.

日期按钮获得焦点后，按 Page Up 跳到上个月，按 Page Down 跳到下个月。目标月份天数不足时落在该月最后一天，二月可到 29 日。一月和十二月为导航边界。

In the date dialog, press Left or Right to step through days, including the December–January wrap. The month indicator and URL follow the displayed date. Escape returns focus to that date.

日期详情中按左右方向键可逐日浏览，支持年末和年初循环切换。月份高亮及网址会同步更新，按 Esc 回到正在查看的日期。

## Jump months in the date dialog

Press Page Up or Page Down to move one month. January 31 moves to February 29. The share link follows the selected date. Escape returns focus to it.

## 在日期详情中跨月

按 Page Up 或 Page Down 切换到相邻月份，1 月 31 日向后翻到 2 月 29 日。分享链接随日期更新，按 Esc 关闭后焦点回到选中的日期。

## 直达日期 / Jump to a date

在月份导航下输入 `2/29`、`02-29` 或全年第 `60` 天，即可打开同一个日期详情，地址栏会更新为 `#02-29`。全年序号固定为 1 到 366。

Enter `2/29`, `02-29` or day `60` below the month navigation. Each opens the same shareable leap-day dialog. Ordinals always run from 1 to 366.

`node --test scripts/calendar.test.mjs` checks all 366 dates.
