for c in k m r; do sed -i 's/o_[kmr]1.png/o_'$c'1.png/;s/o_[kmr]2.png/o_'$c'2.png/' k.sh; A=2H_Melee_Idle; [ $c = m ] && A=Spellcast_Shoot; [ $c = r ] && A=2H_Ranged_Aiming; bash k.sh $c $A 2>&1 | cut -c1-90; done; python3 -c "
from PIL import Image
I=[Image.open(f'o_{c}{i}.png') for c in 'kmr' for i in (1,2)]; W=Image.new('RGB',(1720,1500)); 
for r in range(3): W.paste(I[r*2].crop((60,90,1130,640)).resize((960,493)),(0,r*500)); W.paste(I[r*2+1].crop((0,80,1100,580)).resize((760,345)),(960,r*500+70))
W.save('O.png')"
