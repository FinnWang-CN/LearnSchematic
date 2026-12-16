import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { HBridgeMotorLab } from '../components/diagrams/HBridgeMotorLab';

export const Module9McuMotorsAudio: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="CHAPTER 09 · 三大通信总线、H 桥电机与音频电路"
        title="单片机外设全景：UART / SPI / I²C、H 桥与音频分频"
        subtitle="看懂开发板原理图最常连的三大串行总线、矩阵键盘防鬼键二极管、直流/步进/舵机驱动与麦克风/功放分频电路。"
        sources={['Scherz Ch.13 微控制器接口', 'Scherz Ch.14 电机', 'Scherz Ch.15 音频']}
      />

      {/* 9.1 UART / SPI / I2C Comparison */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">9.1 原理图上最常见的三大通信总线：UART vs SPI vs I²C（Scherz 13.5.5）</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>
              UART (串口 · 2 根线)
            </div>
            <svg viewBox="0 0 220 82" className="w-full h-auto rounded border p-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <rect x="8" y="14" width="54" height="54" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="35" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">MCU</text>
              <rect x="158" y="14" width="54" height="54" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="185" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">模块</text>
              <line x1="62" y1="28" x2="158" y2="54" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <line x1="62" y1="54" x2="158" y2="28" stroke="var(--accent-copper)" strokeWidth="2" />
              <text x="110" y="16" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent-red)">TX 必须交叉接 RX!</text>
            </svg>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>异步全双工点对点：</strong>无需时钟线，靠双方约定波特率（如 115200）。原理图经典新手坑：把 <code>TX-TX</code> 直连了！记住发送(TX)必须交叉接接收(RX)。
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>
              SPI (高速总线 · 4 根线)
            </div>
            <svg viewBox="0 0 220 82" className="w-full h-auto rounded border p-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <rect x="8" y="10" width="54" height="62" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="35" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">MCU</text>
              <rect x="158" y="10" width="54" height="62" rx="4" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.6" />
              <text x="185" y="45" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" fill="var(--text-primary)">屏幕/Flash</text>
              {[20, 34, 48, 62].map((y, idx) => (
                <g key={y}>
                  <line x1="62" y1={y} x2="158" y2={y} stroke="var(--accent-emerald)" strokeWidth="1.7" />
                  <text x="110" y={y - 2} textAnchor="middle" fontSize="7.5" className="font-mono-tech" fill="var(--text-muted)">
                    {['MOSI', 'MISO', 'SCK', 'CS (片选)'][idx]}
                  </text>
                </g>
              ))}
            </svg>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>高速推挽全双工（10~80MHz）：</strong>驱动彩屏、SD 卡、Flash 首选。每多挂一个从设备，需多占 MCU 一根 <code>CS</code> 片选线；无需上拉电阻。
            </p>
          </div>

          <div className="technical-card p-4 space-y-2">
            <div className="font-mono-tech font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>
              I²C (省线总线 · 2 根线+上拉)
            </div>
            <svg viewBox="0 0 220 82" className="w-full h-auto rounded border p-1.5" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <text x="110" y="14" textAnchor="middle" fontSize="8.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">+3.3V 经两颗 4.7k 上拉!</text>
              <line x1="20" y1="42" x2="200" y2="42" stroke="var(--accent-copper)" strokeWidth="2" />
              <line x1="20" y1="62" x2="200" y2="62" stroke="var(--accent-cobalt)" strokeWidth="2" />
              <rect x="20" y="24" width="44" height="50" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
              <text x="42" y="52" textAnchor="middle" fontSize="9" className="font-mono-tech" fill="var(--text-primary)">MCU</text>
              <rect x="92" y="24" width="44" height="50" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
              <text x="114" y="52" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">传感器1</text>
              <rect x="158" y="24" width="44" height="50" rx="3" fill="var(--bg-surface)" stroke="var(--svg-wire)" strokeWidth="1.5" />
              <text x="180" y="52" textAnchor="middle" fontSize="8.5" className="font-mono-tech" fill="var(--text-primary)">OLED</text>
            </svg>
            <p style={{ color: 'var(--text-secondary)' }}>
              <strong>开漏地址寻址（100k~400kHz）：</strong>只用 <code>SDA/SCL</code> 两根线就能并联几十个传感器！必配外部上拉电阻，注意从设备 7 位 I²C 地址不能撞车。
            </p>
          </div>
        </div>
      </section>

      {/* 9.2 Switch Debounce & Matrix Keyboard */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">9.2 机械按键消抖与矩阵键盘防鬼键二极管（Scherz 13.5.1）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>硬件 RC 消抖电路</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              机械按键弹片按下瞬间会物理弹跳 5~15 毫秒，产生一连串脉冲让程序误以为连按了 5 次！除了软件延时 20ms，硬件原理图常在按键两端并联一颗 <code>100nF</code> 电容配合 <code>10kΩ</code> 上拉电阻直接把弹跳毛刺滤平。
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-copper)' }}>机械键盘原理图秘诀：每个按键串联 1N4148 二极管</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              4×4 矩阵只需 8 根线扫描 16 个键，但同时按下 3 个键时电流会绕道形成“鬼键（Ghosting）”误判第 4 个键也按下了！在每个交叉开关旁串联一颗 <code>1N4148</code> 小信号二极管单向导通，就能实现全键无冲（NKRO）。
            </p>
          </div>
        </div>
      </section>

      {/* 9.3 Motors & H-Bridge Lab */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">9.3 电机控制全景：H 桥、舵机与步进电机（Scherz Ch.14）</h2>
        <HBridgeMotorLab />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-emerald)' }}>航模舵机 (RC Servo · 14.4)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              三根线（红正电源、黑/棕 GND、黄/橙信号）：输入固定 <code>50Hz</code>（周期 20ms）方波，高电平脉宽在 <code>1.0ms ~ 2.0ms</code> 之间连续变化，舵机内部闭环电路就自动转到对应 <code>0° ~ 180°</code> 角度！注意舵机堵转电流很大，别直接从 MCU 的 3.3V LDO 取电！
            </p>
          </div>
          <div className="technical-card p-4 space-y-1.5">
            <div className="font-bold text-sm" style={{ color: 'var(--accent-cobalt)' }}>步进电机 (Stepper Motor · 14.5–14.8)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              常见 4 线双极性步进电机内部有两组独立线圈，需要<strong>双 H 桥驱动芯片</strong>（如 A4988 / TMC2209），单片机只发 <code>STEP (脉冲走一步)</code> 和 <code>DIR (方向)</code> 两个信号即可精准走位（如 3D 打印机）。
            </p>
          </div>
        </div>
      </section>

      {/* 9.4 Audio Electronics */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">9.4 音频电路精粹：麦克风偏置、隔直电容与音箱二分频（Scherz Ch.15）</h2>
        <BookCallout source="Scherz 15.2 – 15.9 · Audio Electronics">
          <ul className="space-y-1.5 list-disc list-inside">
            <li><strong>驻极体麦克风原理图：</strong>内部藏着一颗需要供电的 JFET，因此正极必须经一颗 <code>2.2kΩ~10kΩ</code> 偏置电阻接 VCC，再串一颗 <code>1µF</code> 隔直电容只把交流声音信号送给运放前置放大！</li>
            <li><strong>音箱分频器 (Crossover Network)：</strong>低音喇叭靠串联大电感（阻高频放行低音），高音喇叭靠串联无极性电容（隔低音放行高频）各自吃对频段不烧喇叭。</li>
          </ul>
        </BookCallout>
      </section>

      <DevInsightCallout>
        <p>
          原理图里遇到大电流电机或舵机供电时，一定要把“功率电源（如 12V_MOTOR）”与“MCU 逻辑电源（3.3V）”的走线和接地做好分隔或单点汇合，防止电机启动拉垮单片机电源重启。
        </p>
      </DevInsightCallout>
    </div>
  );
};
