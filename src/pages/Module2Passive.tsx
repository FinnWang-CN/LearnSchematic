import React from 'react';
import { BookCallout, DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { RcFilterLab } from '../components/diagrams/RcFilterLab';
import { SymbolExplorer } from '../components/diagrams/SymbolExplorer';
import { SymbolToFootprintDemo } from '../components/diagrams/SymbolToFootprintDemo';

export const Module2Passive: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        badge="MODULE 02 · 电容、电感、去耦滤波与元器件符号"
        title="读懂无源器件：电容“水缸”、电感“飞轮”与符号图鉴"
        subtitle="明白电容为什么能去耦滤波、电感为什么怕突然断电，并掌握 18 种高频元器件符号与封装映射。"
        sources={['Scherz Ch.2.23-24', 'Scherz 3.6.7 去耦', 'Scherz Ch.9 滤波器', 'All About Circuits']}
      />

      {/* 2.1 Capacitor & Inductor Water Analogies */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.1 一句话记住电容和电感的脾气（Scherz 2.23.6 & 2.24.5）</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="technical-card p-5 space-y-2">
            <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-cobalt)' }}>
              CAPACITOR · 电容器 (C)
            </div>
            <h3 className="font-bold text-base">管道里的弹性橡皮膜：电压不能突变</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              直流水推一下橡皮膜绷紧后水流就停了（<strong>隔直流</strong>）；来回震荡的交流水波却能推动橡皮膜来回鼓动把振动传过去（<strong>通交流</strong>）。
              因为水压（电压）要靠蓄水慢慢充起来，所以电容两端电压永远无法在零秒内瞬间跳变——这是“上电延时复位”和“稳压储能”的物理根源。
            </p>
          </div>

          <div className="technical-card p-5 space-y-2">
            <div className="font-mono-tech text-xs font-bold" style={{ color: 'var(--accent-copper)' }}>
              INDUCTOR · 电感器 (L)
            </div>
            <h3 className="font-bold text-base">管道里的重型飞轮：电流不能突变</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              平缓的直流水流可以轻松推着重飞轮转起来（<strong>通直流</strong>）；但高频快速正反转的水波刚想推动飞轮，惯性就把它死死顶住（<strong>阻高频/交流</strong>）。
              更关键的是：一旦飞轮高速转起来你却猛然关闸断电，飞轮巨大的惯性会产生极高的反向压力尖峰（<span className="font-mono-tech">V = L·di/dt</span>），足以炸毁开关管！
            </p>
          </div>
        </div>
      </section>

      {/* 2.2 RC Filter Lab */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.2 电容最重要的两大定量规律：RC 延时与低通滤波</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          把一颗电阻和一颗电容串联起来，就能实现硬件里最百搭的两种功能：放在芯片复位脚上做<strong>上电延时复位</strong>，或者放在传感器信号线上滤除高频毛刺（<strong>无源低通滤波器</strong>）。动手拖动滑块感受参数变化：
        </p>

        <RcFilterLab />
      </section>

      {/* 2.3 Decoupling Capacitor Deep Dive */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.3 新手必问：芯片旁边为什么总是紧贴着 100nF (0.1µF) 电容？</h2>
        <div className="technical-card p-5 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-6">
              <svg viewBox="0 0 380 175" className="w-full h-auto">
                <text x="20" y="34" fontSize="10.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-red)">主电源 +3.3V (长铜线含寄生电感)</text>
                <path d="M 35 45 L 95 45 Q 102 35 109 45 Q 116 35 123 45 Q 130 35 137 45 L 260 45" fill="none" stroke="var(--accent-red)" strokeWidth="2.4" />
                <text x="116" y="62" textAnchor="middle" fontSize="9" fill="var(--accent-copper)">PCB走线寄生电感阻碍瞬时补水!</text>

                {/* Bulk Cap 10uF */}
                <circle cx="170" cy="45" r="3.5" fill="var(--svg-wire)" />
                <line x1="170" y1="45" x2="170" y2="85" stroke="var(--svg-wire)" strokeWidth="2" />
                <rect x="158" y="85" width="24" height="32" rx="3" fill="var(--bg-canvas)" stroke="var(--accent-copper)" strokeWidth="2" />
                <text x="170" y="105" textAnchor="middle" fontSize="9" fontWeight="700" className="font-mono-tech" fill="var(--accent-copper)">10µF</text>
                <line x1="170" y1="117" x2="170" y2="145" stroke="var(--svg-wire)" strokeWidth="2" />
                <line x1="158" y1="145" x2="182" y2="145" stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="170" y="160" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">大水池(低频)</text>

                {/* Decoupling Cap 100nF close to MCU */}
                <circle cx="242" cy="45" r="3.5" fill="var(--accent-emerald)" />
                <line x1="242" y1="45" x2="242" y2="88" stroke="var(--accent-emerald)" strokeWidth="2.2" />
                <line x1="230" y1="88" x2="254" y2="88" stroke="var(--accent-emerald)" strokeWidth="2.5" />
                <line x1="230" y1="95" x2="254" y2="95" stroke="var(--accent-emerald)" strokeWidth="2.5" />
                <line x1="242" y1="95" x2="242" y2="145" stroke="var(--accent-emerald)" strokeWidth="2.2" />
                <line x1="230" y1="145" x2="254" y2="145" stroke="var(--svg-wire)" strokeWidth="2" />
                <text x="242" y="160" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent-emerald)">100nF 应急水缸</text>

                {/* MCU */}
                <rect x="278" y="34" width="84" height="110" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cobalt)" strokeWidth="2.2" />
                <text x="320" y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" className="font-mono-tech" fill="var(--accent-cobalt)">MCU</text>
                <text x="320" y="102" textAnchor="middle" fontSize="9" fill="var(--text-muted)">瞬时抽水脉冲!</text>
                <line x1="260" y1="45" x2="278" y2="45" stroke="var(--accent-red)" strokeWidth="2.4" />
                <line x1="320" y1="144" x2="320" y2="160" stroke="var(--svg-wire)" strokeWidth="2" />
              </svg>
            </div>
            <div className="md:col-span-6 text-xs space-y-2.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <p>
                <strong>1. 为什么叫“去耦（Decoupling）”？</strong> 数字芯片内部几百万个晶体管在时钟跳变沿会瞬间同时吸水（纳秒级脉冲大电流）。如果电源从几厘米外的稳压芯片跑过来，PCB 铜走线的寄生电感会像“飞轮”一样卡住瞬时大水流，导致芯片引脚电压瞬间塌陷重启！在引脚正旁边放一颗 <strong>100nF（0.1µF）小水缸</strong>，就能在 1 纳秒内就近供水，并把高频噪声就近导流回地。
              </p>
              <p>
                <strong>2. 为什么必须用陶瓷电容而不能只用一颗 100µF 电解电容？</strong> Scherz 3.6.7（p.378–379）揭秘了真实电容的<strong>等效串联电感（ESL）</strong>：铝电解电容内部是两片金属箔卷成卷的，高频下自感极大，超过几 MHz 就变成“电感”彻底失去滤波能力；而多层贴片陶瓷电容（MLCC）ESL 极低，是高频去耦的黄金搭档（通常 10µF 电解/大电容管低频 + 100nF 陶瓷管高频）。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2.4 18 Symbols & Symbol-Footprint */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.4 核心元器件符号百科（美标 ANSI / 欧标 IEC）</h2>
        <SymbolExplorer />
      </section>

      <section className="space-y-4">
        <h2 className="font-serif-display text-xl sm:text-2xl font-bold">2.5 原理图符号（Symbol）与物理封装（Footprint）解耦</h2>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          在纸上看原理图只认符号，但画完准备做电路板时，软件必须知道这颗元件在现实中长什么样（0402 微型贴片还是 TO-220 大功率直插）。两者靠引脚号（Pin Number）映射——一旦映射出错，直接烧板！
        </p>
        <SymbolToFootprintDemo />
      </section>

      <BookCallout source="Scherz 4.6.1 · 多封装复用">
        <p>
          原书建议创客与工程师：同一款芯片往往同时有方便插面包板手焊的 DIP/SOIC 封装和体积微小的 QFN 封装；保持逻辑符号不变而替换封装，即可实现“先原型验证、再小型化量产”。
        </p>
      </BookCallout>

      <DevInsightCallout>
        <p>
          对于原理图软件开发：若能从“去耦检查”与“Pin⇄Pad 映射交叉预览”切入，就能在第一时间抓住硬件工程师最常踩的底层实操痛点。
        </p>
      </DevInsightCallout>
    </div>
  );
};
