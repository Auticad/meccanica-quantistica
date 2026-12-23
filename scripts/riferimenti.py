"""Valori di riferimento per le prove del motore, calcolati con un metodo diverso (collocazione di Chebyshev, SciPy).

Uso: python scripts/riferimenti.py   (serve scipy; riscrive frontend/tests/riferimenti.json)
Il motore usa differenze finite e bisezione: se i due metodi coincidono, l'accordo non dipende da un errore comune.
"""
import json
from pathlib import Path

import numpy as np
from scipy.linalg import eig

K = 197.3269804**2 / (2 * 510998.95)  # hbar^2 / 2m, eV nm^2


def levels(v, half, count, n=220):
    j = np.arange(n + 1)
    x = np.cos(np.pi * j / n)
    c = np.where((j == 0) | (j == n), 2.0, 1.0) * (-1.0) ** j
    dx = x[:, None] - x[None, :] + np.eye(n + 1)
    d = np.outer(c, 1 / c) / dx
    d -= np.diag(d.sum(axis=1))
    d2 = (d @ d)[1:-1, 1:-1] / half**2
    e = eig(-K * d2 + np.diag(v(x[1:-1] * half)), right=False)
    return sorted(e.real)[:count]


cases = {
    "doppia_buca": {"formula": "0.6*((x/1)^2-1)^2", "half": 3.0, "energies": levels(lambda x: 0.6 * (x**2 - 1) ** 2, 3.0, 6)},
    "quartico": {"formula": "0.5*x^4", "half": 3.0, "energies": levels(lambda x: 0.5 * x**4, 3.0, 6)},
    "asimmetrica": {"formula": "2*x^2+0.8*sin(3*x)", "half": 3.0, "energies": levels(lambda x: 2 * x**2 + 0.8 * np.sin(3 * x), 3.0, 6)},
}
out = Path(__file__).resolve().parent.parent / "frontend" / "tests" / "riferimenti.json"
out.write_text(json.dumps(cases, indent=1) + "\n", encoding="utf-8")
print({k: [round(e, 6) for e in c["energies"]] for k, c in cases.items()})
