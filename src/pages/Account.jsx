import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, loadRazorpay } from '../api.js';
import Logo from '../Logo.jsx';
import BuiltBy from '../BuiltBy.jsx';

const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const fmtMoney = (paise, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(paise / 100);

export default function Account({ user, onLogout: clearSession }) {
  const navigate = useNavigate();
  const onLogout = useCallback(() => {
    clearSession();
    navigate('/', { replace: true });
  }, [clearSession, navigate]);
  const [status, setStatus] = useState(null);
  const [payments, setPayments] = useState([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [paying, setPaying] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [s, p] = await Promise.all([api('/billing/status'), api('/billing/payments')]);
      setStatus(s);
      setPayments(p.payments);
    } catch (err) {
      if (err.status === 401) return onLogout();
      setError(err.message);
    }
  }, [onLogout]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function pay() {
    setError('');
    setNotice('');
    setPaying(true);
    try {
      await loadRazorpay();
      const order = await api('/billing/order', { method: 'POST' });
      const rzp = new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: 'Biltora',
        description: `Unlimited projects · ${status.plan.days} days`,
        image: `${window.location.origin}/favicon.svg`,
        prefill: order.prefill,
        theme: { color: '#F26B1D' },
        handler: async (response) => {
          try {
            const s = await api('/billing/verify', { method: 'POST', body: response });
            setStatus(s);
            setNotice(`Payment successful. Unlimited projects until ${fmtDate(s.plan.expiresAt)}.`);
            refresh();
          } catch (err) {
            setError(err.message);
          } finally {
            setPaying(false);
          }
        },
        modal: { ondismiss: () => setPaying(false) },
      });
      rzp.on('payment.failed', (resp) => {
        setError(resp.error?.description || 'Payment failed. No money was taken.');
      });
      rzp.open();
    } catch (err) {
      setError(err.message);
      setPaying(false);
    }
  }

  const plan = status?.plan;
  const projects = status?.projects;

  return (
    <div className="page">
      <header className="topbar">
        <Logo />
        <div className="who">
          <span className="muted">{user.name}</span>
          <button className="btn ghost" onClick={onLogout}>
            Log out
          </button>
        </div>
      </header>

      <main className="content">
        <h1>Your plan</h1>
        {error && <p className="error banner">{error}</p>}
        {notice && <p className="success banner">{notice}</p>}

        {!status ? (
          !error && <p className="muted">Loading…</p>
        ) : (
          <>
            <section className="grid">
              <div className="card">
                <p className="eyebrow">Current plan</p>
                {plan.active ? (
                  <>
                    <h2>
                      Unlimited <span className="pill green">Active</span>
                    </h2>
                    <p className="muted">Create as many projects as you need until {fmtDate(plan.expiresAt)}.</p>
                  </>
                ) : (
                  <>
                    <h2>
                      Free <span className="pill">{projects.freeLimit} project</span>
                    </h2>
                    <p className="muted">
                      {plan.expiresAt ? `Your unlimited plan ended on ${fmtDate(plan.expiresAt)}. ` : ''}
                      The free plan includes {projects.freeLimit} project.
                    </p>
                  </>
                )}
                <div className="stat">
                  <span className="big">{projects.used}</span>
                  <span className="muted">
                    {plan.active ? 'projects created' : `of ${projects.freeLimit} free project${projects.freeLimit === 1 ? '' : 's'} used`}
                  </span>
                </div>
                {projects.readOnly > 0 && (
                  <p className="warn">
                    {projects.readOnly} project{projects.readOnly === 1 ? ' is' : 's are'} read-only. Renew to make every project
                    editable again. Nothing has been deleted.
                  </p>
                )}
                {!projects.canCreate && projects.readOnly === 0 && (
                  <p className="warn">You've reached the project limit. Upgrade to create more projects.</p>
                )}
                {plan.active && Date.parse(plan.expiresAt) - Date.now() < 3 * 86_400_000 && projects.used > projects.freeLimit && (
                  <p className="warn">
                    Your plan ends on {fmtDate(plan.expiresAt)}. After that, only {projects.freeLimit} project stays editable.
                  </p>
                )}
              </div>

              <div className="card dark">
                <p className="eyebrow">Unlimited</p>
                <h2 className="price">
                  ₹{plan.price.toLocaleString('en-IN')}
                  <span>/ month</span>
                </h2>
                <ul className="perks">
                  <li>Unlimited projects</li>
                  <li>Invite every client to their project</li>
                  <li>Daily updates, photos and requests on all sites</li>
                </ul>
                <button className="btn primary" disabled={paying || !status.paymentsEnabled} onClick={pay}>
                  {paying ? 'Opening payment…' : plan.active ? `Add ${plan.days} more days` : `Pay ₹${plan.price.toLocaleString('en-IN')}`}
                </button>
                <p className="small faint">
                  {status.paymentsEnabled
                    ? `One-time payment via Razorpay for ${plan.days} days. No auto-debit.${plan.active ? ' Extra days are added after your current end date.' : ''}`
                    : 'Payments are not available right now. Please try again later.'}
                </p>
              </div>
            </section>

            <section className="card">
              <p className="eyebrow">Payment history</p>
              {payments.length === 0 ? (
                <p className="muted">No payments yet.</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Period</th>
                      <th>Payment ID</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p) => (
                      <tr key={p.id}>
                        <td>{fmtDate(p.paidAt)}</td>
                        <td>{fmtMoney(p.amount, p.currency)}</td>
                        <td>{p.periodStart ? `${fmtDate(p.periodStart)} – ${fmtDate(p.periodEnd)}` : '—'}</td>
                        <td className="mono">{p.paymentId || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          </>
        )}
      </main>
      <footer className="account-footer">
        <span>© {new Date().getFullYear()} Biltora</span>
        <BuiltBy />
      </footer>
    </div>
  );
}
