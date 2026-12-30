# Jarvis 噜噜

头顶一颗橘子，穿着深蓝小西装，随手带着一本笔记。我的机器人和 Dot 共用这只水豚，叫它「噜噜」就好。

<p align="center">
  <img src="previews/waving.gif" width="29%" alt="噜噜挥手打招呼">
  <img src="previews/jumping.gif" width="29%" alt="噜噜开心地跳起来">
  <img src="previews/running.gif" width="29%" alt="噜噜低头记笔记">
</p>

**[下载完整 ZIP](https://github.com/reliveyu-cmd/jarvis-lulu/archive/refs/heads/main.zip)**　·　[透明头像](avatar.png)　·　[完整精灵图](spritesheet.png)　·　[使用许可](#使用许可)

## 和噜噜打个招呼

下载并解压 ZIP，保留文件夹结构，双击 **index.html** 即可离线预览。无需安装依赖或登录账号。

- 点选动作，看噜噜挥手、跑步、跳跃或记笔记。按「暂停播放」可以停在当前帧。
- 选「视线跟随」，在金色区域移动鼠标或滑动手指。噜噜会看向 16 个不同方向，回到中心时目视前方。键盘方向键也能控制视线。
- 只需要机器人头像时，使用 **avatar.png**。这张透明 PNG 直接取自正面静态帧，尺寸为 192 × 208 像素。

## 在自己的项目中使用

[spritesheet.png](spritesheet.png) 是一张带透明通道的 1536 × 2288 像素 PNG，按 8 列、11 行排列。每格宽 192、高 208 像素。行、列从 0 开始，左上角是原点。[lulu.js](lulu.js) 提供各组动作的帧时长与视线参数，[index.html](index.html) 演示如何在浏览器中播放。

| 行 | 内容 | 有效列 |
| --- | --- | --- |
| 0 | 待机 / 正面静态 | 0–5 循环，6 为静态 |
| 1、2 | 向右跑、向左跑 | 各 0–7 |
| 3 | 挥手 | 0–3 |
| 4 | 跳跃 | 0–4 |
| 5 | 沮丧 | 0–7 |
| 6、7、8 | 等待、记笔记、检查 | 各 0–5 |
| 9、10 | 视线跟随 | 各 0–7，从正上方顺时针每格 22.5° |

例如，在网页中显示挥手动作的第一帧，只需把下面的元素和精灵图放在同一目录。

```html
<div role="img" aria-label="噜噜挥手"
     style="width:192px;height:208px;background:url('./spritesheet.png') 0 -624px no-repeat"></div>
```

## 使用许可

- **形象和美术素材**（头像、精灵图、GIF 及其中各帧）按 [CC BY-NC 4.0 署名—非商业性使用](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans) 分享。欢迎非商业使用、分享和改编。请注明作者、来源和许可，改编时说明改动。商业使用请另行取得授权。[许可全文](LICENSE-ART.txt)
- **预览代码和动作配置**（index.html、lulu.js）采用 [MIT 许可](LICENSE-CODE.txt)。使用代码时，请保留版权和许可声明。美术素材单独适用上述非商业许可。

可复制下面的署名，改编后请在末尾补充改动说明。

```text
Jarvis 噜噜 © 2026 reliveyu-cmd
https://github.com/reliveyu-cmd/jarvis-lulu
CC BY-NC 4.0 https://creativecommons.org/licenses/by-nc/4.0/
```
