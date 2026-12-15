import React, { useMemo } from 'react';

const colorChannelMixer = (colorChannelA: number, colorChannelB: number, amountToMix: number) => {
  let channelA = colorChannelA * amountToMix;
  let channelB = colorChannelB * (1 - amountToMix);
  return channelA + channelB;
};

const colorMixer = (rgbA: number[], rgbB: number[], amountToMix: number) => {
  let r = colorChannelMixer(rgbA[0], rgbB[0], amountToMix);
  let g = colorChannelMixer(rgbA[1], rgbB[1], amountToMix);
  let b = colorChannelMixer(rgbA[2], rgbB[2], amountToMix);
  return `rgb(${r}, ${g}, ${b})`;
};

const COLORS = {
  danger: [239, 68, 68], // WHDR --danger #ef4444
  success: [16, 185, 129], // WHDR --success #10b981
  warning: [245, 158, 11], // WHDR --warning #f59e0b
};

const WeightBar: React.FC<{ percent: number; durability?: boolean }> = ({ percent, durability }) => {
  const clamped = Math.max(0, Math.min(100, percent));

  const fillStyle = useMemo(() => {
    if (durability) {
      const bg =
        clamped < 50
          ? colorMixer(COLORS.warning, COLORS.danger, clamped / 50)
          : colorMixer(COLORS.success, COLORS.warning, (clamped - 50) / 50);
      return { background: bg, boxShadow: `0 0 8px ${bg}` };
    }

    if (clamped >= 90) {
      return { background: 'var(--danger)', boxShadow: '0 0 10px var(--danger)' };
    }
    if (clamped >= 75) {
      return { background: 'var(--warning)', boxShadow: '0 0 10px var(--warning)' };
    }
    return {
      background: 'linear-gradient(90deg, var(--primary), var(--secondary-accent))',
      boxShadow: '0 0 12px var(--primary)',
    };
  }, [durability, clamped]);

  return (
    <div className={durability ? 'durability-bar' : 'weight-bar'}>
      <div
        style={{
          visibility: clamped > 0 ? 'visible' : 'hidden',
          height: '100%',
          width: `${clamped}%`,
          borderRadius: 'var(--radius-pill)',
          ...fillStyle,
          transition: 'background 0.28s ease, width 0.28s ease',
        }}
      ></div>
    </div>
  );
};
export default WeightBar;
