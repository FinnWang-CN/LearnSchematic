import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList, FormulaBox, WorkedExample } from '../components/TextbookWidgets';
import { WheatstoneBridgeLab } from '../components/diagrams/WheatstoneBridgeLab';
import { Ex44WheatstoneCalcSvg } from '../components/diagrams/ExtraWorkedExampleDiagrams';
import { UltrasonicTimingSvg } from '../components/diagrams/PdfSupplementDiagrams';

export const Ch06Sensors: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 06 · 传感器（Scherz 6.1–6.7）"
        title="第6章 传感器：误差原则、热敏电桥、触摸超声、运动压力、气体与 GPS"
        subtitle="1:1 对齐第 6 章全部 7 节：建立准确度/观察者效应思维，吃透 NTC/PT100 三线制与惠斯通电桥，一次认全触摸屏、超声波、PIR、编码器、压电、MQ 气体、霍尔与 GPS 原理图接口。"
        sources={['Scherz Ch.6.1–6.7 传感器']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '6.1 一般原则（精度/观察者效应）' },
          { id: 'sec-2', label: '6.2 温度传感器与惠斯通电桥' },
          { id: 'sec-3', label: '6.3 接近和触摸传感器' },
          { id: 'sec-4', label: '6.4 运动、力及压力检测装置' },
          { id: 'sec-5', label: '6.5–6.7 化学、辐射、霍尔与 GPS' },
        ]}
      />

      {/* 6.1 */}
      <section id="sec-1" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.1 传感器一般原则：准确度、精密度、迟滞与“观察者效应”（Scherz 6.1）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>四大核心性能指标</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>准确度 (Accuracy) vs 精密度 (Precision)：</strong>十枪全打在十环靶心叫准确度高；十枪紧紧扎在同一处但偏离靶心 3 厘米叫精密度高（偏心系统误差可通过软件标定归零！）。</li>
              <li><strong>分辨率 (Resolution)：</strong>能察觉出的最小物理变化台阶。</li>
              <li><strong>迟滞 (Hysteresis)：</strong>升温走出的曲线和降温走出的曲线不重合，多见于机械形变与湿度传感器。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>观察者效应（Observer Effect）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              测量本身不能干扰被测对象！典型反面教材：用 <code>100Ω</code> 小电阻给 NTC 热敏电阻分压测室温，大电流让 NTC 自己发热发烫，结果测的全是元件自热温度！正确做法是把激励电流限制在微安级（或间歇用 GPIO 通电采样后立刻断电）。
            </p>
          </div>
        </div>
      </section>

      {/* 6.2 */}
      <section id="sec-2" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.2 温度传感器（NTC / RTD 三线制 / 热电偶）与惠斯通电桥（Scherz 6.2）
        </h2>
        <div className="technical-card p-4 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                <th className="py-1.5 pr-3">温度传感分类</th>
                <th className="py-1.5 pr-3">测温范围与线性度</th>
                <th className="py-1.5">原理图实战关键点</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['NTC 负温度系数热敏电阻', '−40°C ~ 150°C（高度非线性！）', '温度越高阻值指数下跌；串联 10kΩ 分压进 ADC，程序靠 B 值公式或查表换算'],
                ['RTD 铂电阻 (PT100 / PT1000)', '−200°C ~ 850°C（极线性精确）', '阻值随温度微弱升高；长线连接必须用“三线制”接入电桥相邻桥臂自动抵消导线电阻！'],
                ['热电偶 (K型 / J型)', '可达 +1200°C 以上（锅炉/焊台）', '两根不同金属焊接处产生每度 ~41µV 微伏电动势；接线端必须配芯片做“冷端室温补偿”！'],
                ['半导体 IC (TMP36 / DS18B20)', '−55°C ~ +150°C', '出厂已线性校准，DS18B20 直接一根线输出数字温度（需 4.7kΩ 上拉）'],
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
            当应变片用力压弯从 <code>1000Ω</code> 变成 <code>1001Ω</code>（仅千分之一变化）时，简单分压器会把 <code>2.500V</code> 变成 <code>2.5012V</code>——想放大 100 倍就会把 2.5V 背景一起放大到 250V 爆表！而<strong>惠斯通电桥</strong>把两路分压器相减，直接把共同的 <code>2.5V</code> 抵消归零，只吐出纯纯的 <code>1.2mV</code> 差值送给仪表放大器！
          </p>
        </div>

        <FormulaBox
          title="惠斯通电桥差分输出公式"
          formula="V_diff = VB − VA = Vin × [ R_x / (R2 + R_x) − R3 / (R1 + R3) ]"
          vars={['当四臂全相等时，V_diff = 0.000 V（电桥平衡）']}
        />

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
          takeaway="如果将 ADC 参考电压 VREF+ 与电桥激励共用同一电源（比率式测量），电源轻微波动还能自动相互抵消！"
        />

        <WheatstoneBridgeLab />
      </section>

      {/* 6.3 */}
      <section id="sec-3" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.3 接近和触摸传感器：电阻屏、超声波、红外反射与电容触摸（Scherz 6.3）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>四大测距与触摸机理</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>4 线电阻触摸屏 (6.3.1)：</strong>上下两层导电膜，X/Y 分时轮流做分压器读取按压点坐标（ADC 输入阻抗必须高）。</li>
              <li><strong>超声波测距 (6.3.2)：</strong>发 40kHz 脉冲计回波时间（量程约 5m；0°C 声速 331m/s，25°C 为 346m/s）。</li>
              <li><strong>红外反射测距 (6.3.3)：</strong>如 Sharp GP2Y，输出非线性；在 <code>&lt; 5cm</code> 极近距离电压会回折产生二义性，安装需内缩留盲区！</li>
              <li><strong>2 脚电容触摸 (6.3.4)：</strong>两 GPIO 间跨电阻，感应板接接收脚；手靠近增加对地电容使翻转延迟变长，可隔着玻璃面板触发。</li>
            </ul>
          </div>

          <WorkedExample
            number="6.2"
            title="超声波测距往返时间换算（Scherz 6.3.2 书中例）"
            problem="20°C 空气声速 v = 340 m/s。发出 10µs TRIG 触发后，ECHO 高电平持续 t = 10 ms。前方物体距离多远？"
            diagram={<UltrasonicTimingSvg />}
            steps={[
              'ECHO 记录的是声波“飞过去 + 反射回来”的往返总时间！',
              '往返路程 s = 340 × 0.010 = 3.40 m ⇒ 实际单程距离 d = 3.40 ÷ 2 = 1.70 m！',
              '速算口诀：d(cm) ≈ ECHO 脉宽(µs) ÷ 58.8；注意 5V 模块 ECHO 进 3.3V 单片机须分压！',
            ]}
            takeaway="超声波最常犯的两个错误：忘记除以 2，以及 5V ECHO 直灌烧毁 3.3V IO。"
          />
        </div>
      </section>

      {/* 6.4 */}
      <section id="sec-4" className="space-y-4 scroll-mt-20">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">
          6.4 运动、力及压力检测：PIR、加速度计、编码器与压电（Scherz 6.4）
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
                ['PIR 人体红外 (6.4.1)', '配菲涅尔透镜探测人体红外热量移动', '不少模块为集电极开路 (OC) 输出，务必外接 10kΩ 上拉电阻！'],
                ['MEMS 加速度计 (6.4.2)', '内部质量块弹簧电容测位移（含重力倾角）', '通常已集成 3 轴 ADC，直接 I²C / SPI 输出（如 MMA8452Q）'],
                ['正交 / 格雷码编码器 (6.4.3)', 'A/B 相差 90°（顺时针 LL→LH→HH→HL）；格雷码每次仅变 1 位', '开关脚加 10kΩ 上拉与 100nF 消抖电容'],
                ['FSR / 应变片称重 (6.4.5)', '薄膜受压降阻 / 全桥微变电阻（如 4 线红黑绿白）', '4 线称重必须接入专用 24 位桥式 ADC（如 HX711）或仪表放大器'],
                ['压电振动陶瓷片 (6.4.7)', '受撞产生极高内阻交流电压尖峰（静置电荷漂移）', '务必并联 10MΩ 泄放电阻消漂移 + 双向二极管钳位防高压打穿 ADC'],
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
              <li><strong>MQ-4 甲烷等气体传感器：</strong>内部有 <strong>5V 加热丝</strong>持续吃电数十到上百毫安——<strong>严禁 GPIO 直供</strong>，传感端串固定负载电阻分压进 ADC！</li>
              <li><strong>烟雾探测器：</strong>光学散射式与电离微电流式；<strong>湿度电容：</strong>湿度改变介质常数，多以校准 I²C 模块出售。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>辐射 GM 管与霍尔（6.6）</div>
            <ul className="space-y-1 list-disc list-inside" style={{ color: 'var(--text-secondary)' }}>
              <li><strong>盖革-米勒管：</strong>需 <strong>400–500V</strong> 高压偏置加限流电阻产生咔嗒脉冲（原理图须隔离标注高压区）。</li>
              <li><strong>霍尔效应：</strong><code>V_H = I·B / (n·e·d)</code>，能测静止磁铁（线圈做不到！）。开关型开漏需上拉；线性型直接输出比例电压。</li>
            </ul>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>GPS 卫星定位模组（6.7）</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              解算多颗卫星时间差定位；接口极简，原理图只需画好 <strong>3.3V 稳压供电、UART TX↔RX 交叉连线、50Ω 有源陶瓷天线馈电</strong>，芯片会持续串口吐出 NMEA 语句（须室外可见天空）。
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
          如果原理图编辑器内置“传感器外围自检模板”（例如放置 PIR/霍尔开关芯片提醒添加上拉、放置称重全桥提示选配 24 位桥式 ADC），新手首次采集传感器就能一次点亮成功。
        </p>
      </DevInsightCallout>
    </div>
  );
};
