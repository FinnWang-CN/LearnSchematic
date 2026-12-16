import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { WheatstoneBridgeLab } from '../components/diagrams/WheatstoneBridgeLab';
import { Ex44WheatstoneCalcSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { UltrasonicTimingSvg } from '../components/diagrams/PdfSupplementDiagrams';
import { TouchScreenAndRtdWireSvg } from '../components/diagrams/DeepEnrichDiagrams';

export const Ch06Sensors: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 06 · 传感器（Scherz 6.1–6.7）"
        title="第6章 传感器：误差原则、NTC/PT100/热电偶与电桥、触摸超声、运动、气体与 GPS"
        subtitle="1:1 对齐第 6 章全部 7 节：建立准确度/观察者效应/两点标定思维，吃透 NTC B 值、热电偶冷端补偿、PT100 三线制与惠斯通电桥，一次认全 4 线触摸屏、超声波、Sharp 红外、MEMS 倾角、编码器、压电 10MΩ、MQ 气体、GM 管、霍尔与 GPS 原理图接口。"
        sources={['Scherz Ch.6.1–6.7 传感器']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '6.1 一般原则（精度/观察者效应/校准）' },
          { id: 'sec-2', label: '6.2 温度传感（NTC/RTD/热电偶）与电桥' },
          { id: 'sec-3', label: '6.3 接近和触摸传感器' },
          { id: 'sec-4', label: '6.4 运动、力及压力检测装置' },
          { id: 'sec-5', label: '6.5–6.7 化学、辐射、霍尔与 GPS' },
        ]}
      />

      {/* 6.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.1 传感器一般原则：准确度、观察者效应与标定策略（Scherz 6.1）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>四大核心性能指标</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>准确度 (Accuracy) vs 精密度 (Precision)：</strong>十枪全打在十环靶心叫准确度高；十枪紧紧扎在九点钟方向 3 厘米外同一小点叫精密度高（Scherz 举例：电子秤稳定显 85.7kg 但实际 92.1kg，偏心系统误差可通过标定归零！）。</li>
              <li><strong>分辨率与响应时间：</strong>能察觉的最小台阶；以及物理突变后输出爬到 63.2%/90% 所需惯性滞后时间。</li>
              <li><strong>迟滞 (Hysteresis)：</strong>升温与降温走出的两条曲线不重合，机械与湿敏传感器最常见。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>观察者效应（Observer Effect）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              测量动作绝不能明显干扰被测对象！反面教材：用 <code>100Ω</code> 小电阻给 NTC 热敏电阻分压测室温，数十毫安自热电流让 NTC 自身烫到 45°C；或者用廉价 20kΩ/V 指针表去测高内阻传感器分压（详见第 2 章加载误差）。正确做法是用微安激励或仅在采样毫秒用 GPIO 通电后立即断电。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>出厂标定（Calibration）两大招</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>线性两点校准 (y = m·x + b)：</strong>在冰水混合物（0°C）和沸水（100°C）各记一个 ADC 读数，直接算出斜率 m 与零点偏移 b 存进 MCU EEPROM，一举消除电阻容差与运放失调！</li>
              <li><strong>非线性分段查表 (LUT)：</strong>如 NTC 热敏电阻或红外测距曲线，在单片机 Flash 里放 16–32 点标定表，中间线性插值既快又省浮点运算。</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.2 温度传感器（NTC B值 / RTD 三线制 / 热电偶）与惠斯通电桥（Scherz 6.2）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">温度传感分类</th>
                <th className="py-1.5 pr-3">测温范围与典型灵敏度</th>
                <th className="py-1.5">原理图与公式关键点</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['NTC 负温度系数热敏电阻', '−40°C ~ +150°C（指数非线性）', '1/T = 1/T₀ + (1/B)·ln(R/R₀)，高精度用 3 系数 Steinhart-Hart 方程；需串联同阻值精密分压电阻（如 10kΩ）进 ADC'],
                ['RTD 铂电阻 (PT100 / PT1000)', '−200°C ~ +850°C（极高线性度）', 'PT100 在 0°C=100Ω，每度约 +0.385Ω；长导线必须走“三线制”接入电桥相邻桥臂自动抵消引线阻值！'],
                ['热电偶 (K / J / T 型)', 'K 型可达 +1250°C（炉温/焊台）', '塞贝克效应产生微弱电压（K 型 ≈ 41 µV/°C、J 型 ≈ 52 µV/°C）；必配冷端室温补偿专用芯片（如 MAX31855）！'],
                ['集成半导体芯片 (TMP36 / DS18B20)', '−55°C ~ +150°C（出厂免校）', 'TMP36 输出 10mV/°C（0°C=0.50V 免负压）；DS18B20 为单总线数字输出（DQ 须接 4.7kΩ 上拉电阻）'],
              ].map(([n, r, tip]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2 pr-3 font-mono-tech">{r}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 rounded-lg border text-xs leading-relaxed" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-hairline)' }}>
          <strong style={{ color: 'var(--accent-cobalt)' }}>为什么电子秤和 PT100 非要用“惠斯通电桥”而不是简单分压？</strong>
          <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
            当应变片用力压弯从 <code>1000Ω</code> 变成 <code>1001Ω</code>（仅千分之一变化）时，简单分压器会把 <code>2.500V</code> 变成 <code>2.5012V</code>——想放大 100 倍就会把 2.5V 背景一起放大到 250V 爆表！而<strong>惠斯通电桥</strong>把两路分压器相减，直接把共同的 <code>2.5V</code> 抵消归零，只吐出纯纯的 <code>1.2mV</code> 差值送给仪表放大器！至于<strong>热电偶冷端补偿（CJC）</strong>：因为万用表或电路板焊盘金属与热电偶金属对接处本身也会形成一个“反向热电偶”，必须同步测量接线端子室温把这段背景电动势补加回来。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormulaBox
            title="NTC 热敏电阻 B 值温度方程（绝对温标 K = °C + 273.15）"
            formula="R_T = R₀ · exp[ B · (1/T − 1/T₀) ]"
            vars={['常见 10kΩ@25°C (298.15K) 热敏电阻典型 B 值 = 3950 K']}
          />
          <FormulaBox
            title="惠斯通电桥差分输出公式"
            formula="V_diff = VB − VA = Vin × [ R_x / (R2 + R_x) − R3 / (R1 + R3) ]"
            vars={['四臂全相等时 V_diff = 0.000 V（电桥平衡）']}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WorkedExample
            number="6.1"
            title="手算电桥灵敏度：应变片仅仅增加 1%（10Ω），电桥输出几毫伏？"
            problem="5.00V 激励，左臂 R1 = R3 = 1kΩ，右臂上端 R2 = 1kΩ，下端应变片受力变成 Rx = 1010Ω。求差分输出电压 ΔV！"
            diagram={<Ex44WheatstoneCalcSvg />}
            steps={[
              '左臂参考电压 VA = 5.00V × 1000 / 2000 = 2.5000 V。',
              '右臂被测电压 VB = 5.00V × 1010 / 2010 ≈ 2.5124 V。',
              '两臂相减得纯差分信号：ΔV = VB − VA = +12.4 mV（进仪表放大器放大 100 倍即得清晰的 1.24V！）。',
            ]}
            takeaway="将 ADC 参考电压 VREF+ 与电桥激励共用同一电源（比率式测量），电源轻微波动还能自动相互抵消！"
          />

          <WorkedExample
            number="6.2"
            title="手算 10kΩ NTC 热敏电阻在 50°C 时的阻值与分压输出（Scherz 6.2.1）"
            problem="一只 10kΩ@25°C（T0 = 298.15K）、B = 3950K 的 NTC 接在 3.3V 下桥，上桥串联一颗 10kΩ 精密电阻到 +3.3V。求被测环境达到 50°C (323.15K) 时 NTC 阻值与 ADC 测得电压。"
            steps={[
              '算指数项：B × (1/323.15 − 1/298.15) = 3950 × (0.0030945 − 0.0033540) = 3950 × (−0.0002595) ≈ −1.025。',
              '算 50°C 阻值：R_50 = 10kΩ × e⁻¹·⁰²⁵ ≈ 10kΩ × 0.3588 ≈ 3.59 kΩ（可见升温短短 25°C 阻值暴跌近 2/3！）。',
              '算分压输出：V_ADC = 3.3V × 3.59 / (10 + 3.59) ≈ 0.87 V（而 25°C 时正好是半压 1.65V——NTC 阻值越接近上桥电阻时测温灵敏度最高！）。',
            ]}
            takeaway="挑选 NTC 分压上拉电阻的小秘诀：要重点测哪一段温度，就把上拉电阻选成 NTC 在该核心温度点附近的阻值！"
          />
        </div>

        <WheatstoneBridgeLab />
      </section>

      {/* 6.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.3 接近和触摸传感器：4 线电阻屏、超声波、红外反射与电容触摸（Scherz 6.3）
        </h2>
        <TouchScreenAndRtdWireSvg />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-2">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>四大测距与触摸机理（6.3.1–6.3.4）</div>
            <ul className="space-y-1.5 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>4 线电阻触摸屏 (6.3.1)：</strong>上下两层透明 ITO 导电膜，MCU 轮流给 X+/X− 加 5V 并用 Y+ 当 ADC 探针测 X 坐标，再切转角色测 Y 坐标（戴手套或用笔尖都能点）。</li>
              <li><strong>超声波测距 (6.3.2)：</strong>发 40kHz 脉冲计回波时间（量程约 2cm–4m；0°C 声速 331m/s，25°C 为 346m/s，每升 1°C 约快 0.6m/s）；发波后需屏蔽几百微秒防止自己收到发射头余震！</li>
              <li><strong>Sharp 红外三角测距 (6.3.3)：</strong>如 GP2Y0A21，输出约 <code>V ∝ 1/d</code> 曲线；在 <strong>&lt; 8cm 极近盲区</strong>电压会急剧折返跌落（会把 2cm 误认成 40cm），结构设计时务必把传感器内缩退后留出盲区距离！</li>
              <li><strong>2 脚电容触摸 (6.3.4)：</strong>发送脚经 <code>1MΩ</code> 大电阻连到金属触摸铜箔与接收脚；手指靠近增加几十 pF 人体对地电容让 RC 翻转时间明显拉长，可隔着 3mm 亚克力/玻璃外壳实现纯密封按键。</li>
            </ul>
          </div>

          <WorkedExample
            number="6.3"
            title="超声波测距往返时间换算（Scherz 6.3.2 书中例）"
            problem="20°C 空气声速 v = 340 m/s。发出 10µs TRIG 触发后，ECHO 高电平持续 t = 10 ms。前方物体距离多远？"
            diagram={<UltrasonicTimingSvg />}
            steps={[
              'ECHO 记录的是声波“飞过去 + 反射回来”的往返总时间！',
              '往返路程 s = 340 × 0.010 = 3.40 m ⇒ 实际单程距离 d = 3.40 ÷ 2 = 1.70 m！',
              '速算口诀：d(cm) ≈ ECHO 脉宽(µs) ÷ 58.8；注意 5V HC-SR04 模块 ECHO 进 3.3V 单片机须分压！',
            ]}
            takeaway="超声波最常犯的两个错误：忘记除以 2，以及 5V ECHO 直灌烧毁 3.3V IO。"
          />
        </div>
      </section>

      {/* 6.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.4 运动、力及压力检测：PIR、MEMS 倾角、编码器、流量计与压电（Scherz 6.4）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">传感器类型</th>
                <th className="py-1.5 pr-3">工作原理与特性</th>
                <th className="py-1.5">原理图接线必查点</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['PIR 人体热释电 (6.4.1)', '配多面菲涅尔透镜探测人体 10µm 红外移动（静止不动时不触发！）', '许多模块为集电极开路 (OC) 输出，务必外接 10kΩ 上拉电阻！'],
                ['MEMS 加速度计 (6.4.2)', '微加工质量块弹簧电容测加速度（静态时即可利用重力矢量 1g 测俯仰滚转倾角）', '通常已集成 3 轴 ADC，直接 I²C / SPI 输出（如 MMA8452Q / MPU6050，注意 3.3V 电平）'],
                ['正交 / 格雷码编码器 (6.4.3)', 'A/B 相差 90°（顺时针 LL→LH→HH→HL 判方向）；格雷码每次仅变 1 位杜绝过渡错码', '机械触点脚务必加 10kΩ 上拉与 100nF 硬件消抖滤波电容'],
                ['涡轮霍尔流量计 (6.4.4)', '水流推小叶轮转动，每转带动磁铁让霍尔输出固定个数方波脉冲', '接单片机外部中断 / 定时器计数脚（开漏霍尔输出需配 10kΩ 上拉到 VCC）'],
                ['FSR / 应变片称重 (6.4.5)', '压敏薄膜受压电阻大跌 / 金属梁全桥微变电阻（红黑绿白 4 线）', '4 线称重必须接入专用 24 位桥式 ADC（如 HX711）或三运放仪表放大器'],
                ['压电振动/冲击陶瓷片 (6.4.7)', '受撞击产生极高内阻交流电压尖峰（可飙到数十伏且静置电荷会慢漂移）', '务必并联 10MΩ 泄放电阻消漂移 + 双向钳位二极管保护后级 ADC 不被敲穿'],
              ].map(([n, w, tip]) => (
                <tr key={n} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <td className="py-2 pr-3 font-semibold">{n}</td>
                  <td className="py-2 pr-3" style={{ color: 'var(--text-secondary)' }}>{w}</td>
                  <td className="py-2" style={{ color: 'var(--text-secondary)' }}>{tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkedExample
          number="6.4"
          title="用 3 轴 MEMS 加速度计把静置加速度换算成倾斜角（Scherz 6.4.2 &amp; 6.4.6）"
          problem="某开发板静置在斜坡上（无运动加速），3 轴加速度计读出 X 轴分量 ax = +0.50g，Z 轴分量 az = +0.866g（矢量模长 √(0.5²+0.866²) = 1.00g）。求电路板相对水平面的倾角 θ。"
          steps={[
            '单轴倾角公式：θ = arcsin(ax / 1g) = arcsin(0.50) = 30.0°。',
            '更抗量程抖动的全周双轴稳健公式（推荐进固件）：θ = atan2(ax, az) = atan2(0.50, 0.866) = 30.0°（即使靠近 90° 时依然保持最高灵敏度不退化，还能分辨 0°–360° 全圈方向！）。',
          ]}
          takeaway="实际车体震动时单纯加速度计会受加速干扰，工程上往往把加速度计与陀螺仪做互补/卡尔曼融合得到稳定姿态角。"
        />
      </section>

      {/* 6.5 - 6.7 */}
      <section id="sec-5" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.5–6.7 化学气体、电离辐射、霍尔磁感与 GPS 模组（Scherz 6.5–6.7）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>化学、烟雾与湿度（6.5）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>MQ-4 / MQ-2 气体传感器：</strong>内部有需预热的 <strong>5V 加热丝</strong>（吃电 100–160mA）——<strong>严禁 GPIO 直供</strong>，传感端串联固定负载电阻 RL（如 10kΩ）分压进 ADC！</li>
              <li><strong>烟雾报警两大流派：</strong>电离室（对明火微粒极敏感）vs 光电散射迷宫（对阴燃浓烟敏感无放射源）。</li>
              <li><strong>湿度传感器：</strong>聚酰亚胺电容/电阻随吸湿变化，推荐直接选用出厂温湿双校准的 I²C 模块（如 SHT30/DHT20）。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>光敏、辐射 GM 管与霍尔（6.6）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>盖革-米勒管 (GM Tube)：</strong>内充低压惰性气体，需 <strong>400–500V</strong> 直流高压经 4.7MΩ–10MΩ 限流电阻加在阳极与圆筒阴极之间；射线电离产生瞬间微脉冲经高压隔直电容偶合到单片机计数（原理图须隔离标注高压爬电区！）。</li>
              <li><strong>霍尔效应：</strong><code>V_H = I·B / (n·e·d)</code>，能探测<strong>静止磁场</strong>（电感线圈做不到！）。开关型开漏需上拉；线性型直接输出比例电压。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>GPS 卫星定位模组（6.7）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              接收 1.57542 GHz L1 卫星原子钟信号，靠至少 4 颗卫星到达时间差同时解算经度、纬度、海拔与本地钟差；原理图接口只需画好 <strong>3.3V 低噪稳压供电 + 后备纽扣电池（加速热启动存星历）+ UART TX↔RX 交叉连线 + 50Ω 有源陶瓷天线</strong>，模块以 9600/38400bps 自动吐出 <code>$GPGGA / $GPRMC</code> NMEA 文本语句（室内收不到信号，须近窗或室外开阔天空）。
            </p>
          </div>
        </div>
      </section>

      <FaqList
        items={[
          {
            q: 'NTC 热敏电阻为什么必须查 B 值或对照表，不能线性换算？',
            a: 'NTC 阻值随温度是指数暴跌的（如 25°C 时 10kΩ，85°C 仅 1kΩ）。程序须用 Steinhart-Hart / B 值对数公式或查表插值，追求免校准线性输出请选 TMP36 或 DS18B20。',
          },
          {
            q: '四线制称重传感器（红黑绿白）原理图上怎么接线？',
            a: '它内部是一座全桥惠斯通电桥：红/黑接激励电源（E+/E−），绿/白是极其微弱的毫伏差分输出（S+/S−），须接 HX711 或仪表放大器。',
          },
          {
            q: '为什么不能用单片机 GPIO 引脚去直接给 MQ-2/MQ-4 气体传感器供电？',
            a: 'MQ 内部加热丝需要几百毫瓦热功率（5V 下 100–150mA），远远超过 GPIO 口 20mA 上限，直插会瞬间拉垮芯片电压甚至烧死引脚！',
          },
          {
            q: '压电陶瓷片直接连单片机 ADC 引脚为什么读数慢慢漂移到满量程？',
            a: '压电片等价于高压小电容电荷源，不接泄放通路电荷无处释放；必须并联一颗 10MΩ 泄放电阻并加钳位保护二极管防止敲击产生几十伏尖峰击穿 ADC。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          如果原理图编辑器内置“传感器外围自检模板”（例如放置 PIR/霍尔开关芯片提醒添加上拉、放置称重全桥提示选配 24 位桥式 ADC、标注 GM 管高压 500V 网络爬电安全间距），新手首次采集传感器就能一次点亮成功。
        </p>
      </DevInsightCallout>
    </div>
  );
};
