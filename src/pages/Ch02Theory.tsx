import React from 'react';
import { DevInsightCallout, SectionHeader } from '../components/InfoCallouts';
import { ChapterToc, FaqList } from '../components/TextbookWidgets';
import { Ch02DcPart } from './ch02/Ch02DcPart';
import { Ch02AcPart } from './ch02/Ch02AcPart';

export const Ch02Theory: React.FC = () => {
  return (
    <div className="space-y-10">
      <SectionHeader
        badge="CHAPTER 02 · 基本理论（Scherz 2.1–2.37）"
        title="第2章 基本理论：直流欧姆/分压/KVL、交流复阻抗、傅里叶与 SPICE"
        subtitle="1:1 对齐第 2 章全部 37 节：前半程吃透欧姆定律、分压塌陷、KVL/戴维南与仪表加载；后半程打通交流 RMS、电力网、电容电感、复数相量、傅里叶方波与 SPICE 网表。"
        sources={['Scherz Ch.2.1–2.37 基本理论', 'Scherz 7.2.1', 'SparkFun']}
      />

      <ChapterToc
        items={[
          { id: 'sec-1', label: '2.1–2.4 电流、电压与微观结构' },
          { id: 'sec-2', label: '2.5–2.8 电阻率、热功与热阻' },
          { id: 'sec-3', label: '2.9–2.11 导线 AWG、接地与规范' },
          { id: 'sec-4', label: '2.12 欧姆定律、串并联与分压' },
          { id: 'sec-5', label: '2.13–2.16 电源、加载误差与开短路' },
          { id: 'sec-6', label: '2.17–2.19 基尔霍夫、叠加与戴维南' },
          { id: 'sec-7', label: '2.20–2.22 交流 RMS 与电力网' },
          { id: 'sec-8', label: '2.23–2.24 电容物理与 RC 充放' },
          { id: 'sec-9', label: '2.25–2.29 复数相量、功率与交流戴维南' },
          { id: 'sec-10', label: '2.30–2.32 RLC 谐振、dB 与阻抗匹配' },
          { id: 'sec-11', label: '2.33–2.36 二端口、瞬态与傅里叶' },
          { id: 'sec-12', label: '2.37 SPICE 仿真矩阵与网表' },
        ]}
      />

      <Ch02DcPart />
      <Ch02AcPart />

      <FaqList
        items={[
          {
            q: '既然空载分压公式只看 R2/(R1+R2) 的比例，那用两颗 100Ω、10kΩ 还是 1MΩ 有啥区别？',
            a: '区别极大！100Ω 会白白流过 25mA 耗电发热；1MΩ 戴维南内阻高达 500kΩ，一碰万用表或 ADC 就电压塌陷飘移。所以传感器/ADC 分压最常落在 1kΩ–47kΩ 的黄金折中区间。',
          },
          {
            q: '“接地（GND）”在原理图里是插进地球泥土里吗？便携式电池设备没接地线怎么办？',
            a: '不是！绝大多数原理图里的 GND 符号只是“全电路约定的 0V 公共回流基准点（Common）”。充电宝供电的电路完全浮空，它的电池负极就是 0V GND；只有市电三孔外壳才需接大地（PE）。',
          },
          {
            q: '为什么不能用两颗电阻分压把 5V 降成 3.3V 给单片机供电？',
            a: '芯片耗电在 1mA–80mA 跳变时，分压器较大的戴维南内阻（R1 // R2）会让输出电压随之剧烈崩塌重启。供电降压务必用第 11 章的 LDO 或 Buck 稳压芯片。',
          },
          {
            q: '为什么方波时钟走线需要比标记频率高 5–10 倍的电路带宽？',
            a: '根据 2.35 节傅里叶级数，方波是由基波加 3 倍、5 倍、7 倍等高次奇次谐波叠加而成的。如果高频通路把 3 次、5 次谐波全部滤掉了，方波的陡峭直角就会塌成圆鼓鼓的波浪导致数字误触发。',
          },
          {
            q: 'SPICE 里写电容值 1M，为什么仿真器当成 0.001µF 跑而不当成 10⁶？',
            a: 'SPICE 网表语法不区分大小写，所以 m 和 M 都代表“毫（10⁻³）”！想表达“兆（10⁶，比如 1MHz 或 1MΩ）”，网表里必须写成 MEG（Scherz 2.37 重点坑！）。',
          },
        ]}
      />

      <DevInsightCallout>
        <p>
          如果原理图编辑器能在属性栏内置“分压带载塌陷预警”、“单位校验（SPICE 网表自动将 <code>M</code> 转为 <code>MEG</code>）”及“功率/AWG 载流自动提示”，就能把第 2 章核心理论直接转化为设计护栏。
        </p>
      </DevInsightCallout>
    </div>
  );
};
