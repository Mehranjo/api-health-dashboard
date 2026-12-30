function classify(code, ms, threshold) {
  if (code >= 500) return 'Unavailable';
  if (code >= 400) return 'Rejected';
  return ms > threshold ? 'Slow' : 'Healthy';
}

if (typeof module !== 'undefined') module.exports = classify;
