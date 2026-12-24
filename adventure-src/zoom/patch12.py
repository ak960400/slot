import sys; sys.path.insert(0,'/home/claude/adv')
from tune import run
run([
('{ let q = 1 - (1 - ZO.v) / .72 * .75; sn.lookAt(T.x - w * q * Math.cos(t), (e ? 1.1 - .14 * menuR() : 1.25) * q + 1.75 * (1 - q), T.z + w * q * Math.sin(t)) }','(q => sn.lookAt(T.x - w * q * Math.cos(t), (e ? 1.1 - .14 * menuR() : 1.25) * q + 1.75 * (1 - q), T.z + w * q * Math.sin(t)))(1 - (1 - ZO.v) / .72 * .75)'),
('off = e => { P.delete(e.pointerId);','off = e => { let p0 = P.get(e.pointerId); if (p0 && p0.z) e.stopPropagation(); P.delete(e.pointerId);'),
('ZO.on = 1; ZO.d0 =','for (let a of P.values()) a.z = 1; ZO.on = 1; ZO.d0 ='),
])
