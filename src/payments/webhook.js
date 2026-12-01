const retry = (fn, n) => async (...a) => { for (let i = 0; i < n; i++) { try { return await fn(...a); } catch (e) { if (i === n - 1) throw e; } } };
async function handle(event) { /* process Stripe event */ }
module.exports.handle = retry(handle, 3);
