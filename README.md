# BLACK HOLE

**[在线观测](https://oddlylabs.github.io/BLACK-HOLE/)**　·　[下载离线版](https://github.com/OddlyLabs/BLACK-HOLE/releases/latest/download/black-hole.html)　·　[版本记录](https://github.com/OddlyLabs/BLACK-HOLE/releases)

在浏览器中环绕一颗旋转黑洞。沿吸积盘边缘望过去，黑洞背面的光会弯到上方，形成一道明亮的拱弧。换到俯视机位，就能看出这道弧和眼前的光带来自同一张盘。

[![克尔黑洞的可见光模拟，镜头掠过盘面后逐渐俯下，明亮的弧线展开成盘](docs/kerr.avif)](docs/kerr.avif)

*由项目渲染器逐帧生成的循环 AVIF · 1200 × 640 · 25 fps · 7.2 秒。预览采用加速的机位与时间变化，实际页面可自由操控。*

[快速开始](#快速开始) · [观测指南](#观测指南) · [成像原理](#成像原理) · [验证结果](#验证结果) · [参考资料与致谢](#参考资料与致谢) · [MIT](LICENSE)

**BLACK HOLE** is an interactive Kerr black hole renderer built with Three.js and WebGL 2. Trace light backwards from the camera, explore gravitational lensing, and export stills directly from the browser.

## 快速开始

**只想看黑洞**　打开[在线观测台](https://oddlylabs.github.io/BLACK-HOLE/)，或[下载单文件版](https://github.com/OddlyLabs/BLACK-HOLE/releases/latest/download/black-hole.html)后双击打开。渲染所需的脚本、样式和图像都在这一个文件里，运行时无需联网。

**从源码运行**　推荐使用 Node.js 24 和 npm。克隆仓库并启动本地服务。

```sh
git clone https://github.com/OddlyLabs/BLACK-HOLE.git
cd BLACK-HOLE
npm ci
npm run dev
```

打开终端显示的本地地址下的 `/index.html`。浏览器需要 WebGL 2 和 `EXT_color_buffer_float` 浮点颜色缓冲扩展。若只看到静态预览，请先检查硬件加速设置。

## 观测指南

### 从同一个机位看三种光路

1. **光学观测**　选「掠视」，留意黑洞下方那道更窄的弧。透过盘的内缘，部分光线绕过黑洞，让你看到盘的另一面。切到「仰视」，看看拱弧转到了哪一边。最后回到「斜视」，比较靠近和远离观察者的盘面亮度。
2. **捕获阴影**　移除吸积盘，黑色表示反向追踪进入视界的方向，灰蓝色表示逃逸，紫色表示达到积分步数上限。把自旋从 0 调到 0.998，观察阴影边沿的位置变化。屏幕上的阴影和事件视界的坐标半径是两个不同的量。
3. **引力透镜**　橙线标记远方天球的赤道，蓝线标记经纬网。拖动镜头，让一颗星靠近阴影边缘，观察网格如何弯折、星像如何重复出现。

### 操作

| 想做什么 | 鼠标、触屏和键盘 |
| --- | --- |
| 环绕、拉近或拉远 | 拖动画面环绕，滚轮或双指缩放。右侧滑杆支持触摸和鼠标拖动，向上拉近，向下推远。画布获得焦点后也可用方向键和 `+` / `-` |
| 自由构图 | 右键拖动、按住 `Shift` 拖动，或双指一起移动。画布聚焦时可用 `Shift` + 方向键微调。双指间距控制缩放，中点控制平移 |
| 单手平移 | 按 `M` 或在参数面板开启「单指或左键平移」。再次切换即可恢复拖动环绕。轻触仍能切换沉浸模式 |
| 重新居中 | 按 `Home` 保留倾角、距离与曝光并居中。选择机位也会居中。滑杆聚焦时 `Home` 控制滑杆 |
| 切换机位 | 斜视 83.5°、掠视 87.5°、俯视 2°、近景 86°、远景 65°、仰视 103°。倾角从自旋轴起算，仰视从盘面下方观察 |
| 暂停或继续 | 播放键或 `Space` 同时控制盘面演化和自动环绕。阴影和透镜模式中，播放键控制环绕 |
| 调整模型 | 打开参数面板，调节无量纲自旋、曝光、渲染质量或盘面演化。环绕开关在播放键旁 |
| 纯画面欣赏 | `F` 切换全屏，`H` 隐藏或恢复界面。单击或轻触画面即可隐藏界面，再点一次恢复。沉浸模式下仍可环绕、平移和缩放 |
| 返回初始状态 | `R` 重置观测，`Esc` 关闭当前面板或恢复界面 |
| 保存壁纸 | 点击相机，导出与当前画面同宽高比的 PNG，不含按钮和文字 |

开启系统的「减少动态效果」后，初始画面会保持静止。你可以手动播放。键盘焦点在表单或按钮上时，优先使用控件本身的操作。

## 构建与部署

```sh
npm test
npm run build
npm run preview
```

- **静态托管**　将 `dist/index.html` 和构建生成的 `dist/assets/` 中所引用的文件一起部署。资源路径相对于页面，可以部署在子目录。预览时访问终端地址下的 `/index.html`。
- **单文件分发**　只需复制 `dist/black-hole.html`。它与托管版使用相同的模型、星表和控制逻辑。首次安装依赖和手动访问文献链接需要联网。
- **为什么构建会提示文件较大**　为了支持单文件离线运行，入口脚本包含 Three.js、GLSL、预览图与机位缩略图。README 中的 AVIF 仅用于文档，不进入页面构建。

### 如何选画质

| 硬件加速下的档位 | 全屏像素预算 | 停止运动后的全屏样本数 |
| --- | ---: | ---: |
| 快速 | 29 万 | 1 |
| 自适应 | 200 万 | 5 |
| 精细 | 310 万 | 5 |
| 超清 | 650 万 | 9 |
| PNG 导出 | 830 万 | 5 |

硬件加速下，拖动和缩放保留所选档位的分辨率与光路步长。播放、环绕和拖动时每帧使用一个全屏样本。暂停后固定机位，等待画面右下角的采样数稳定，可以看清更细的亮弧。导出会固定点击瞬间的构图和模拟时间，独立计算样本，无需先切到超清。实际尺寸还受视口、设备像素比和最长边 4096 像素的限制。检测到软件渲染时只取一个全屏样本，交互时会降低分辨率。

## 成像原理

渲染器从每个像素发出一条反向光线，求它穿过发光盘、落入视界或到达远方天球的位置。镜头移动时，弧线、暗缝和星像会随求解结果一起变化。

| 阶段 | 实现与关键选择 |
| --- | --- |
| 相机与轨道 | [physics.js](src/physics.js) 计算外视界与顺行最内稳定圆轨道（ISCO）。[trace.glsl](src/trace.glsl) 的 `initialRay` 在零角动量观察者（ZAMO）的局部参考系中设置光线 |
| 自由构图 | [gestures.js](src/gestures.js) 将位移保存为视口宽高的比例，限制光轴在画面内。[trace.glsl](src/trace.glsl) 根据偏移重新发射光线。星像过滤和离轴衰减共用这一光轴，改变窗口大小或导出 PNG 时保留偏移比例 |
| 光线积分 | `traceRay` 在克尔时空中用四阶 Runge–Kutta–Nyström 方法积分零测地线，用三次 Hermite 插值细化交点。临界光线步长更小，每条光线最多 1024 步 |
| 薄盘和可见光 | [radiation.js](src/radiation.js) 从 ISCO 开始积分 Page–Thorne 通量，生成 2048 点温度表。[spectrum.glsl](src/spectrum.glsl) 与 [shade.glsl](src/shade.glsl) 用频移后的温度 `gT` 查询黑体谱，发射时刻扣除光传播时间 |
| 星空和细弧 | [stars.js](src/stars.js) 用固定种子生成 96,000 颗恒星。[sky.glsl](src/sky.glsl) 估计星像放大率。[refine.glsl](src/refine.glsl) 利用径向势及其屏幕梯度找到临界曲线，沿法线加密积分。对临界曲线外的薄盘边界，还会根据相邻光线的命中类型与飞行时间变化，在像素内做二维采样 |
| 合成与保存 | [render.js](src/render.js) 复用未改变的光路和天空缓存，[sampling.js](src/sampling.js) 管理子像素采样。[display.glsl](src/display.glsl) 在 HDR 累积后处理辉光、离轴衰减、曝光和 sRGB 输出 |
| 界面 | [index.html](index.html)、[main.js](src/main.js) 和 [style.css](src/style.css) 负责机位、手势、快捷键、辅助功能与导出。[glass.js](src/glass.js) 把控件位置传入显示着色器，用当前帧渲染折射。沉浸模式和 PNG 导出跳过这一层 |

### 模型假设与边界

- **单位与观察者**　积分采用 `G = c = M = 1`，界面中的 `rɡ = GM/c²`。距离是 Boyer–Lindquist 径向坐标，范围 15–110 rɡ。默认自旋 0.92，距离 44 rɡ。自动环绕改变观察方位，没有模拟飞船的动力学。
- **辐射**　假设顺行薄盘不透明、内缘零力矩、外缘为 30 rɡ。取质量 10¹⁰ M☉、吸积率 0.01 M☉/年设定温标。真实系统在这种吸积率下未必能维持光学厚薄盘。可见光按 5 nm 间隔积分 380–780 nm 波段，使用 CIE 1931 近似转为线性 sRGB。
- **时间与细节**　每播放秒目标推进 2.1 GM/c³，卡顿时限步。盘面纹理随局部开普勒角速度演化。像素以下的亮弧按局部直线近似求平均，舍去分辨不了的温度扰动。恒星放大率上限为 80 倍，极细的星像可能缺失。
- **用途**　星表、盘面扰动和镜头响应都是合成的。模型未求解磁流体、散射、回返辐射及可见光的频率相关吸收，也没有做绝对光度标定。适合演示与数值实验，不宜用来拟合天文观测。

## 验证结果

下表来自 GeForce GTX 1060 和 Chrome 的一次回归运行。环境、采样窗口、数值阈值和逐项结果见[完整验证记录](docs/validation.md)。

| 检查 | 对照方法 | 实测 |
| --- | --- | --- |
| 捕获或逃逸 | 无旋解析临界角及克尔球形光子轨道投影 | 1,344 / 1,344 分类正确 |
| 赤道光线偏折 | 独立双精度求积 | 72 次比较，最大角误差小于 0.0072° |
| 临界曲线附近的采样 | 548 个加密像素与每像素 32 × 32 个均匀样本比较 | 局部相对 L1 从 94.72% 降至 3.94% |
| 近景亮弧外缘 | 420 个边缘像素与每像素 32 × 32 个均匀样本比较 | 单点 25.52%，拖动 2.41%，正常播放 1.13% |
| 230 GHz 辐射传输 | Gold 等人的 5 个射电测试算例 | 总通量最大相对偏差为 1.243%（中心）和 0.690%（端点） |

两项亮弧采样检查与参考值共享同一个光线积分器，只测试选定区域的采样误差。最后一项使用独立的测试辐射模型，不能据此推断整幅可见光图像的误差。

## 参考资料与致谢

### 理论、公式与测试数据

以下文献按用途列出，便于核对算法和符号约定。理论对照文献不代表项目逐行移植了论文的求解方法。

| 资料 | 与项目的关系 |
| --- | --- |
| Bardeen, Press & Teukolsky (1972) · [Rotating Black Holes](https://doi.org/10.1086/151796) | 局部非旋转参考系、顺行圆轨道与 ISCO 的理论对照 |
| Gralla & Lupsasca (2020) · [The Null Geodesics of the Kerr Exterior](https://arxiv.org/abs/1910.12881) 与 [Lensing by Kerr Black Holes](https://arxiv.org/abs/1910.12873) | 克尔光路、临界曲线和高阶成像的解析背景。网页采用数值积分 |
| Page & Thorne (1974) · [Disk-Accretion onto a Black Hole](https://doi.org/10.1086/152990) | 零力矩薄盘的通量模型。[测试](test/radiation.test.js) 另用闭式积分核对数值温度剖面所用的通量 |
| Wyman, Sloan & Shirley (2013) · [Simple Analytic Approximations to the CIE XYZ Color Matching Functions](https://jcgt.org/published/0002/02/01/paper.pdf) | 式（4）与对应系数，近似 CIE 1931 颜色匹配函数 |
| Gold et al. (2020) · [Verification of Radiative Transfer Schemes for the EHT](https://doi.org/10.3847/1538-4357/ab96c6) | [测试着色器](scripts/eht.glsl) 对照第 3.2 节式（5）至（12），[验证脚本](scripts/validate-kerr.js) 使用表 1 和表 2 的算例及总通量 |

### 工程参考与素材来源

- **运行依赖**　[Three.js](https://github.com/mrdoob/three.js) 提供 WebGL 渲染器、纹理、离屏缓冲和着色器材质。[Vite](https://vite.dev/) 用于开发与构建。依赖版本以 [package-lock.json](package-lock.json) 为准。
- **采样思路**　参考 Three.js 的 [SSAARenderPass](https://threejs.org/docs/pages/SSAARenderPass.html) 对偏移样本做累积。这里由自己的采样状态机控制光线偏移、缓存失效和 HDR 平均。
- **星像过滤**　Eric Bruneton 的 [Black Hole Shader](https://ebruneton.github.io/black_hole_shader/black_hole/model.glsl.html) 启发了按像素覆盖范围过滤星光的处理。本项目用双半球立体投影索引点源，并在像平面应用高斯点扩散函数。
- **液态玻璃**　参考 [Liquid Glass React](https://github.com/rdev/liquid-glass-react) 的边缘形变与交互高光，以及 Drei 的 [MeshTransmissionMaterial](https://github.com/pmndrs/drei/blob/master/src/core/MeshTransmissionMaterial.tsx) 对场景纹理的折射和分色采样。这里直接复用现有 HDR 画面，按圆角轮廓计算法线，不需要截图、React 或额外的渲染库。
- **图像**　[动图](docs/kerr.avif)、[静态回退图](src/kerr-preview.jpg) 和六个机位的缩略图均来自项目渲染。运行时的光学画面不使用外部黑洞照片、真实星表或 EHT 观测图。

### 延伸阅读

[Gyoto](https://github.com/gyoto/Gyoto) 适合了解相对论光线追踪与薄盘模型，[AART](https://github.com/iAART/aart) 展示了高阶光子环的解析求解和自适应采样，[ipole](https://github.com/AFD-Illinois/ipole) 提供偏振辐射传输实现。项目没有引入这三个研究软件的源码或运行依赖。

## 参与贡献

提交画面问题时，请附浏览器与 GPU、视口尺寸、观测模式、自旋、机位、画质和复现步骤。细弧随构图变化时，最好同时附一张暂停后的 PNG 和带参数的界面截图。

提交修改前请运行 `npm test` 和 `npm run build`。涉及光路、温度或采样的修改，请附[显卡回归](docs/validation.md)的前后结果。界面改动请检查触屏窄屏、键盘操作和离线版。

## 许可证

观测台代码、文档与项目生成的示例图按 [MIT License](LICENSE) 发布。Copyright © 2026 Event Horizon contributors。Three.js 的版权与许可条款单独保留在 [THREE-LICENSE.txt](THREE-LICENSE.txt)，构建脚本将两份声明一并写入托管版脚本和单文件版。
