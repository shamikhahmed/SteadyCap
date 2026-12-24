'use strict';
const RecoveryEngine = (() => {
  function hoursClean(quitTime) {
    return Math.max(0, (Date.now() - new Date(quitTime).getTime()) / 3600000);
  }

  function daysClean(quitTime) {
    return Math.floor(hoursClean(quitTime) / 24);
  }

  function recoveryPhase(hours) {
    /* colour = theme AA signal tokens (text + dots); not bright SCBrand fills. */
    if (hours < 72) return { name: 'Withdrawal', color: 'var(--signal-red)', description: 'The first days are often the hardest, and cravings are common. If you are stopping alcohol, sedatives or opioids, get medical advice: withdrawal can be serious.' };
    if (hours < 336) return { name: 'Adjustment', color: 'var(--signal-orange)', description: 'The first withdrawal often eases around now. Sleep and mood can still go up and down.' };
    if (hours < 1344) return { name: 'Recalibration', color: 'var(--signal-gold)', description: 'Many people notice everyday things feeling more rewarding again. The pace varies from person to person.' };
    if (hours < 4320) return { name: 'Stabilisation', color: 'var(--signal-teal)', description: 'Cravings are often less frequent and less intense by now. Your new routine is taking hold.' };
    return { name: 'Optimisation', color: 'var(--signal-green)', description: 'You have done the hard work. Keep the routines and support that got you here.' };
  }

  function getTimeline(habitType) {
    return (window.RECOVERY_TIMELINES && window.RECOVERY_TIMELINES[habitType]) || [];
  }

  function currentMilestone(habitType, quitTime) {
    const h = hoursClean(quitTime);
    const tl = getTimeline(habitType);
    let last = null;
    for (const m of tl) {
      if (h >= m.hours) last = m;
    }
    return last || tl[0] || null;
  }

  function nextMilestone(habitType, quitTime) {
    const h = hoursClean(quitTime);
    const tl = getTimeline(habitType);
    return tl.find(m => m.hours > h) || null;
  }

  function progressToNext(habitType, quitTime) {
    const h = hoursClean(quitTime);
    const tl = getTimeline(habitType);
    const nextIdx = tl.findIndex(m => m.hours > h);
    if (nextIdx === -1) return 100;
    if (nextIdx === 0) return Math.min(100, (h / tl[0].hours) * 100);
    const prev = tl[nextIdx - 1];
    const next = tl[nextIdx];
    return Math.min(100, ((h - prev.hours) / (next.hours - prev.hours)) * 100);
  }

  function timeUntilNext(habitType, quitTime) {
    const next = nextMilestone(habitType, quitTime);
    if (!next) return 'Complete';
    const h = hoursClean(quitTime);
    const remaining = next.hours - h;
    return formatDuration(remaining);
  }

  function recoveryScore(habits) {
    if (!habits || habits.length === 0) return 0;
    if (window.LinkedRecoveryEngine) {
      return LinkedRecoveryEngine.linkedRecoveryScore(habits);
    }
    let total = 0;
    for (const habit of habits) {
      const h = hoursClean(habit.quitTime);
      const relapses = (habit.relapses || []).length;
      const base = Math.min(100, Math.log10(Math.max(1, h) + 1) * 38);
      const penalty = Math.min(50, relapses * 8);
      total += Math.max(0, base - penalty);
    }
    return Math.round(total / habits.length);
  }

  function formatDuration(hours) {
    if (hours < 1) return `${Math.round(hours * 60)}m`;
    if (hours < 24) return `${Math.round(hours)}h`;
    if (hours < 168) return `${Math.round(hours / 24)}d`;
    if (hours < 720) return `${Math.round(hours / 168)}w`;
    return `${Math.round(hours / 720)}mo`;
  }

  function todayInsight() {
    const insights = window.DAILY_INSIGHTS || [];
    if (!insights.length) return null;
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return insights[dayOfYear % insights.length];
  }

  return { hoursClean, daysClean, recoveryPhase, currentMilestone, nextMilestone, progressToNext, timeUntilNext, recoveryScore, formatDuration, todayInsight };
})();
window.RecoveryEngine = RecoveryEngine;
