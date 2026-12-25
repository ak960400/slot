# 제미나이 그림 -> 게임용 크기 (assets/a). bg_ 배경, rm_ 비밀의 방, n_ 마을 사람, b_ 보스, h_ 주인공
import sys; from pathlib import Path; from PIL import Image
A=Path(sys.argv[1]); P=Path(sys.argv[2]); O=Path(__file__).resolve().parent.parent/'assets/a'
f=lambda i: next(q for q in A.iterdir() if q.stem==str(i)); g=lambda n: next(P.rglob(n+'.jpg'))
W={'bg_c0':g('서리의성채'),'bg_c1':f(25),'bg_c2':f(29),'bg_c3':f(50),'bg_f0':g('화염의심연'),'bg_f1':f(26),'bg_f2':f(41),'bg_f3':f(37),'bg_l0':g('폭풍의첨탑'),'bg_l1':f(21),'bg_l2':f(35),'bg_l3':f(36),'bg_p0':g('역병의늪'),'bg_p1':f(40),'bg_p2':f(47),'bg_p3':f('04'),'bg_v':g('모험자들의마을'),
 'rm_feast':f(27),'rm_flip':f(17),'rm_door':f('09'),'rm_mirror':f(20),'rm_book':f(32),'rm_grave':f(28),'rm_mimic':f(51),'rm_inn':f('06'),'rm_thirteen':f(12),'rm_shop':f(39),'rm_goblin':f(30),'rm_five':f(14)}
N={'n_elia':f('05'),'n_mor':f(11),'n_sila':f(22),'n_orn':f(16),'n_neri':f('03'),'n_tar':f(38),'n_mio':f(48),'n_mask':f(44),'n_karen':f(49),'n_dolf':f('07'),'n_leo':f(34),'n_hus':f(33),'b_c':g('서리의지배자'),'b_f':g('화염의지배자'),'b_l':g('폭풍의지배자'),'b_p':g('역병의지배자'),'h_k':g('전사_남'),'h_m':g('마법사_여'),'h_r':g('궁수_남')}
t=0
for D,s,q in((W,(1280,720),66),(N,(540,720),74)):
    for n,p in D.items():
        im=Image.open(p).convert('RGB'); im.thumbnail(s,Image.LANCZOS); im.save(O/f'{n}.webp',quality=q,method=6); t+=(O/f'{n}.webp').stat().st_size
print(len(W)+len(N),'장',t//1000,'KB')
for c,n in(('k','전사_남'),('m','마법사_여'),('r','궁수_남')): Image.open(g(n)).convert('RGB').save(O/f'big_{c}.webp',quality=84,method=6)   # 첫 화면 큰 그림
