"""Rebuild the synthetic data and test results used by the Thoughts essay.

Run python experiment.py in an empty directory. Tested with Python 3.14,
numpy 2.5.4, scipy 1.18.1 and statsmodels 0.15.0.
"""
import json
import warnings
from pathlib import Path

import numpy as np
from statsmodels.tsa.stattools import adfuller, coint
from statsmodels.tsa.vector_ar.vecm import coint_johansen, select_coint_rank

SIZES = (120, 300, 600)
LAGS = (0, 1, 2, 4, 8)
SEEDS = (1, 2, 3, 4, 5)
MODELS = ("shared", "memory", "walks", "stable")


def ar(noise, phi):
    y = np.zeros_like(noise)
    for i in range(1, len(y)):
        y[i] = phi * y[i - 1] + noise[i]
    return y


def simulate(seed, model):
    # A and B are synthetic log levels in scaled units. Burn in AR components.
    u, v = np.random.default_rng(seed).standard_normal((2, max(SIZES) + 200))
    b = np.cumsum(u[200:])
    if model == "shared":
        s = ar(v, .86)[200:]
    elif model == "memory":
        s = np.cumsum(ar(v, -.70)[200:])
    elif model == "walks":
        s = np.cumsum(v[200:])
    elif model == "stable":
        b = ar(u, .75)[200:]
        s = ar(v, .86)[200:]
    a = 1.3 * b + s
    return np.column_stack([a, b])


def unit_root(z, lag):
    fit = adfuller(z, regression="c", maxlag=lag, autolag=None,
                   regresults=True, result_object=True)
    residual = fit.resstore.resols.resid
    assert fit.nobs == len(z) - lag - 1
    assert np.isclose(fit.statistic, fit.resstore.resols.tvalues[0])
    # Frisch-Waugh-Lovell, checked against the full ADF regression.
    dx = np.diff(z)
    w = np.column_stack([np.ones(len(dx)-lag)] +
                        [dx[lag-j:-j] for j in range(1, lag+1)])
    q, _ = np.linalg.qr(w)
    def residualize(x):
        return x - q @ (q.T @ x)
    x, y = residualize(z[lag:-1]), residualize(dx[lag:])
    gamma = (x @ y) / (x @ x)
    np.testing.assert_allclose(y - gamma*x, residual, atol=1e-10)
    se = np.linalg.norm(residual) / np.sqrt((len(x)-lag-2) * (x @ x))
    np.testing.assert_allclose(gamma / se, fit.statistic, atol=1e-10)
    return dict(gamma=gamma, se=se, stat=fit.statistic, cv=fit.critical_values["5%"],
                ac=np.corrcoef(residual[1:], residual[:-1])[0, 1])


def window(pair):
    a, b = pair.T
    tests = {name: {p: unit_root(z, p) for p in LAGS} for name, z in
             [("spread", a - 1.3*b), ("wrong", a - b), ("a", a), ("b", b)]}
    # The system is unchanged when the selected scalar series or ADF lag changes.
    with warnings.catch_warnings():
        # NumPy 2.5 can return complex dtype for real eigenpairs. Verify below.
        warnings.filterwarnings("ignore", category=np.exceptions.ComplexWarning, module="statsmodels.tsa.vector_ar.vecm")
        check = select_coint_rank(pair, 0, 1, method="trace", signif=.05)
        joh = coint_johansen(pair, det_order=0, k_ar_diff=1)
    assert np.max(np.abs(joh.eig.imag)) < 1e-12 and np.max(np.abs(joh.evec.imag)) < 1e-12
    trace = joh.trace_stat
    cv = joh.trace_stat_crit_vals[:, 1]
    rank = 0 if trace[0] <= cv[0] else (1 if trace[1] <= cv[1] else 2)
    assert rank == check.rank
    np.testing.assert_allclose(trace, -(len(a)-2)*np.cumsum(np.log1p(-joh.eig[::-1]))[::-1])
    # Independent geometric calculation on rows t=3,...,n (one-based).
    d = np.diff(pair, axis=0)
    q, _ = np.linalg.qr(np.column_stack([np.ones(len(d)-1), d[:-1]]))
    def basis(x):
        return np.linalg.qr(x - q @ (q.T @ x))[0]
    q0, q1 = basis(d[1:]), basis(pair[1:-1])
    cosines = np.linalg.svd(q0.T @ q1, compute_uv=False)
    np.testing.assert_allclose(cosines**2, joh.eig.real, atol=1e-10)
    # Normalize the leading eigenvector to (1, -h) only under estimated rank one.
    hedge = -joh.evec[1, 0].real / joh.evec[0, 0].real if rank == 1 else None
    # A separate residual-based test with an estimated intercept and hedge.
    eg, _, eg_cv = coint(a, b, trend="c", maxlag=1, autolag=None)
    return dict(tests=tests, cosines=cosines.tolist(), trace=trace.tolist(), cv=cv.tolist(), rank=rank,
                hedge=hedge, eg=eg, egCV=eg_cv[1])


def generate():
    data = {}
    for model in MODELS:
        data[model] = []
        for seed in SEEDS:
            pair = simulate(seed, model)
            data[model].append(dict(seed=seed, a=pair[:, 0].round(7).tolist(),
                                    b=pair[:, 1].round(7).tolist(),
                                    windows={n: window(pair[:n]) for n in SIZES}))
    return data


if __name__ == "__main__":
    Path("examples.json").write_text(json.dumps(generate(), separators=(",", ":"), allow_nan=False))
