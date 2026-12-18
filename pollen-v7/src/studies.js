// The glass and the pollen occupy one moving mesh. The translucent areas
// follow the illuminated shoulders of the notes, the rim and the fingertip.
export const studies=`
      float cap=1.-smoothstep(.19,.274,r);
      float cup=bell((r-.21)*38.);
      float west=bell((p.x+.101)*11.8)*bell((p.y+.028)*7.4);
      float window=west*(.77+.23*sin(t*.4+1.));
      float moonbow=bell((r-.151-.027*sin(a+.7))*38.)*bell((p.x+.116)*8.)*bell(p.y*8.);
      float shoulder=cap*(.35+.65*lamp(R,vec3(-.2,.82,-.38),3.));
      float ringTone=fore*(1.-smoothstep(9.15,9.85,vF.y));
      float warm=sat(.47+caress*.6+spot*.21-N.x*.31);
      vec3 pearl=vec3(.895,.991,.926);
      vec3 fern=vec3(.027,.588,.459);
      vec3 sand=vec3(1.,.823,.553);
      vec3 glimmer=mix(mint,sand,warm);
      vec3 tap=cream*(.53*pulse+contact*(.24*hover+1.25*touch*touch))+
          straw*(.14*spot+.19*bell((distanceToFinger-.085)*13.))*touch;
      vec3 crystalLight=outRGB+fore*(mint*shoulder*.105+window*mix(sand,pearl,.36)*(.226*cap+.121*cup)+moonbow*glimmer*.141)*aura;
      vec3 filament=ringTone*(.061*soft+.234*ring)*glimmer*(.39+caress+spot);
      vec3 inner=(body*.121+fern*(.078*fore+.127*fres)+filament+tap*.78)*aura;
      // Light leaves the material first at grazing angles. The lens of
      // emerald survives a little longer between the rings and at its core.
      float granules=sat(.31+1.45*rip+.24*sin(5.*p.x-3.*p.y+t*.216));
      float scatter=sat(.62*(1.-grazing)+.66*(1.-feather)+.27*(1.-bottom)+
                         .36*soft+.36*granules+.21*spot*touch+.13*fres);
      float halfWay=4.*fusion*(1.-fusion);
      float mist=sat(fusion+(.68*scatter-.29)*halfWay);
      outRGB=mix(crystalLight,inner,mist);
      outRGB+=halfWay*fore*aura*(.033*seafoam*soft+.009*fern*basin+.062*glimmer*spot*touch);
      extinction*=1.-.514*mist;
`;
