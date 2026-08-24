"use strict";
/* ═══════════════════════════════════════════════════════════════
   DEMON SLAYER — CHARACTER DEFINITIONS
   Each character: id, name, breathingStyle, description,
     viewmodel colors, forms[], animateForms(), specialUpdate()
   ═══════════════════════════════════════════════════════════════ */

/* ── Shared viewmodel builder ── */
function buildCharArm(vmG,c){
  while(vmG.children.length)vmG.remove(vmG.children[0]);
  const arm=new THREE.Group();
  const slM=new THREE.MeshStandardMaterial({color:c.sleeve,roughness:0.7});
  const acM=new THREE.MeshStandardMaterial({color:c.accent||0x111111,roughness:0.7});
  const skM=new THREE.MeshStandardMaterial({color:c.skin||0xe8c4a0,roughness:0.6});
  const wrM=new THREE.MeshStandardMaterial({color:c.wrap||0x1a1a1a,roughness:0.5});
  const tsM=new THREE.MeshStandardMaterial({color:c.tsuba||0x222222,metalness:0.6,roughness:0.3});
  const blM=new THREE.MeshStandardMaterial({color:c.blade,metalness:0.95,roughness:0.1});
  const edM=new THREE.MeshStandardMaterial({color:c.edge||0x334455,metalness:0.95,roughness:0.05});
  // Forearm
  arm.add(new THREE.Mesh(new THREE.CylinderGeometry(0.032,0.038,0.22,8),slM));
  for(let s=0;s<3;s++){const st=new THREE.Mesh(new THREE.BoxGeometry(0.065,0.025,0.065),acM);st.position.y=-0.06+s*0.06;arm.add(st);}
  const wr=new THREE.Mesh(new THREE.CylinderGeometry(0.024,0.028,0.04,8),skM);wr.position.y=0.12;arm.add(wr);
  // Hand
  const hand=new THREE.Group();hand.position.y=0.16;arm.add(hand);
  hand.add(new THREE.Mesh(new THREE.BoxGeometry(0.05,0.035,0.045),skM));
  for(let i=0;i<4;i++){const fg=new THREE.Mesh(new THREE.BoxGeometry(0.052,0.014,0.018),skM);fg.position.set(0,-0.01+i*0.012,0.018);hand.add(fg);}
  const th=new THREE.Mesh(new THREE.BoxGeometry(0.018,0.03,0.02),skM);th.position.set(-0.025,0.005,-0.01);hand.add(th);
  // Katana
  const katana=new THREE.Group();hand.add(katana);
  const hdl=new THREE.Mesh(new THREE.CylinderGeometry(0.013,0.014,0.14,8),wrM);hdl.position.y=-0.04;katana.add(hdl);
  for(let w=0;w<6;w++){const wp=new THREE.Mesh(new THREE.BoxGeometry(0.028,0.008,0.028),new THREE.MeshStandardMaterial({color:c.wrapBand||0x660022,roughness:0.6}));wp.position.y=-0.09+w*0.022;wp.rotation.y=w%2===0?0:Math.PI/4;katana.add(wp);}
  const pom=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.013,0.025,8),new THREE.MeshStandardMaterial({color:c.pommel||0x8B4513}));pom.position.y=-0.12;katana.add(pom);
  const tsuba=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.008,12),tsM);tsuba.position.y=0.035;katana.add(tsuba);
  const tr=new THREE.Mesh(new THREE.TorusGeometry(0.03,0.004,6,12),tsM);tr.position.y=0.035;tr.rotation.x=Math.PI/2;katana.add(tr);
  const bLen=0.52;
  const blade=new THREE.Mesh(new THREE.BoxGeometry(0.025,bLen,0.006),blM);blade.position.y=0.035+bLen/2+0.01;katana.add(blade);
  const edge=new THREE.Mesh(new THREE.BoxGeometry(0.003,bLen,0.008),edM);edge.position.set(0.013,0.035+bLen/2+0.01,0);katana.add(edge);
  // Kissaki (katana tip) — asymmetric wedge tapering to sharp point on edge side
  const tipH=0.06;const tipY=0.035+bLen+0.01;
  const hw=0.0125,ht=0.003; // half-width & half-thickness matching blade cross-section
  const tipGeo=new THREE.BufferGeometry();
  // Base rect (bottom): 4 corners matching blade profile
  // Point (top): offset toward cutting edge (positive x)
  const tipVerts=new Float32Array([
    // 0: base back-left     1: base front-left    2: base front-right   3: base back-right
    -hw, 0, -ht,   -hw, 0, ht,   hw, 0, ht,   hw, 0, -ht,
    // 4: sharp tip point — offset toward edge side
    hw*0.7, tipH, 0
  ]);
  const tipIdx=[
    0,1,4, 1,2,4, 2,3,4, 3,0,4, // four triangular faces
    0,2,1, 0,3,2  // base cap
  ];
  tipGeo.setAttribute('position',new THREE.BufferAttribute(tipVerts,3));
  tipGeo.setIndex(tipIdx);tipGeo.computeVertexNormals();
  const tip=new THREE.Mesh(tipGeo,blM);tip.position.y=tipY;katana.add(tip);
  // Edge highlight on kissaki — triangle from blade edge to tip point
  const edgeTipGeo=new THREE.BufferGeometry();
  const etVerts=new Float32Array([
    hw, 0, -ht*1.3,  hw, 0, ht*1.3,  hw*0.7, tipH, 0
  ]);
  edgeTipGeo.setAttribute('position',new THREE.BufferAttribute(etVerts,3));
  edgeTipGeo.setIndex([0,1,2, 2,1,0]);edgeTipGeo.computeVertexNormals();
  const edgeTip=new THREE.Mesh(edgeTipGeo,edM);edgeTip.position.y=tipY;katana.add(edgeTip);
  const wg=new THREE.Mesh(new THREE.BoxGeometry(0.035,bLen*1.05,0.015),
    new THREE.MeshBasicMaterial({color:c.glow,transparent:true,opacity:0}));
  wg.position.y=blade.position.y;katana.add(wg);
  arm.position.set(0.22,-0.42,-0.35);arm.rotation.set(-0.15,0,-0.3);
  vmG.add(arm);vmG._arm=arm;vmG._bp=arm.position.clone();
  vmG._brx=arm.rotation.x;vmG._brz=arm.rotation.z;vmG._wg=wg;
}

/* ═══════════════════════════════════════════════════════════════
   WATER BREATHING — shared by Tanjiro Water & Giyu (forms 0-9)
   ═══════════════════════════════════════════════════════════════ */
function animWater(f,t,arm,bp,brx,brz,atk,ctx){
  if(f===0){ // Water Surface Slash — powerful diagonal kesa-giri (right to left)
    if(t<0.25){const w=t/0.25,e=w*w; // slow anticipation buildup
      arm.position.set(bp.x+0.18*e,bp.y+0.15*e,bp.z+0.06*e);
      arm.rotation.x=brx-0.5*e;arm.rotation.z=brz-0.7*e;arm.rotation.y=0.35*e;
    }else if(t<0.5){const s=(t-0.25)/0.25,e=1-Math.pow(1-s,4); // explosive slash
      arm.position.set(bp.x+0.18-0.48*e,bp.y+0.15-0.38*e,bp.z+0.06-0.18*e);
      arm.rotation.x=brx-0.5+1.4*e;arm.rotation.z=brz-0.7+2.0*e;arm.rotation.y=0.35-0.8*e;
      if(!atk.hitDone&&e>0.35){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.5)/0.5,e=r*r*(3-2*r); // smoothstep recovery
      arm.position.set(bp.x-0.30+0.30*e,bp.y-0.23+0.23*e,bp.z-0.12+0.12*e);
      arm.rotation.x=brx+0.9-0.9*e;arm.rotation.z=brz+1.3-1.3*e;arm.rotation.y=-0.45+0.45*e;}
  }else if(f===1){ // Water Wheel — full-body 360° spin
    const spin=t*Math.PI*2;
    arm.position.set(bp.x+Math.sin(spin)*0.22,bp.y+0.14+Math.sin(t*Math.PI)*0.16,bp.z-0.10);
    arm.rotation.x=brx+Math.sin(spin)*1.0;arm.rotation.z=brz+Math.cos(spin)*0.6;arm.rotation.y=Math.sin(spin)*0.45;
    if(t>0.3&&t<0.8&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;}
    if(Math.random()<0.5)ctx.spawnBurst(ctx.gp().add(new THREE.Vector3(0,1,0)),2,3,0.2);
  }else if(f===2){ // Flowing Dance — two wide lateral sweeps
    if(t<0.45){const s=t/0.45,e=Math.sin(s*Math.PI);
      arm.position.set(bp.x-0.28*e,bp.y+0.10*e,bp.z-0.14*e);
      arm.rotation.x=brx+0.2*e;arm.rotation.z=brz+1.3*e;arm.rotation.y=-0.5*e;
      if(s>0.4&&s<0.6&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const s=(t-0.45)/0.55,e=Math.sin(s*Math.PI);
      arm.position.set(bp.x+0.28*e,bp.y+0.10*e,bp.z-0.14*e);
      arm.rotation.x=brx+0.2*e;arm.rotation.z=brz-1.3*e;arm.rotation.y=0.5*e;
      if(s>0.4&&s<0.6){ctx.checkHits(f,1);}}
  }else if(f===3){ // Striking Tide — rapid 5-hit flurry
    const hitIdx=Math.floor(t*5);const sub=(t*5)%1;const e=Math.sin(sub*Math.PI);
    const angles=[0.9,-0.9,0,1.1,-1.1],heights=[0.16,-0.10,0.12,0.18,-0.12];
    arm.position.set(bp.x+Math.sin(angles[hitIdx])*0.18*e,bp.y+heights[hitIdx]*e,bp.z-0.16*e);
    arm.rotation.x=brx+0.35*e;arm.rotation.z=brz+angles[hitIdx]*1.2*e;arm.rotation.y=angles[hitIdx]*0.4*e;
    if(sub>0.3&&sub<0.5){const key='h'+hitIdx;if(!atk.hitFrames.includes(key)){atk.hitFrames.push(key);ctx.checkHits(f,hitIdx);}}
  }else if(f===4){ // Blessed Rain — heavy overhead mercy slash
    if(t<0.35){const w=t/0.35,e=w*w; // deliberate raise
      arm.position.set(bp.x,bp.y+0.28*e,bp.z+0.05*e);arm.rotation.x=brx-0.9*e;arm.rotation.z=brz;
    }else if(t<0.65){const s=(t-0.35)/0.3,e=1-Math.pow(1-s,4); // crushing downward
      arm.position.set(bp.x,bp.y+0.28-0.58*e,bp.z+0.05-0.16*e);arm.rotation.x=brx-0.9+2.2*e;arm.rotation.z=brz;
      if(e>0.5&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;
        ctx.spawnBurst(ctx.gp().add(ctx.gd().multiplyScalar(2)),12,4,0.4);}
    }else{const r=(t-0.65)/0.35,e=r*r*(3-2*r);
      arm.position.set(bp.x,bp.y-0.30+0.30*e,bp.z-0.11+0.11*e);arm.rotation.x=brx+1.3-1.3*e;arm.rotation.z=brz;}
  }else if(f===5){ // Whirlpool — wide vortex spin
    const spin=t*Math.PI*4;
    arm.position.set(bp.x+Math.sin(spin)*0.18,bp.y+0.08,bp.z-0.06+Math.cos(spin)*0.10);
    arm.rotation.x=brx+0.35;arm.rotation.z=brz+Math.sin(spin)*0.9;arm.rotation.y=Math.cos(spin)*0.5;
    if(t>0.25&&t<0.85){const key='w'+Math.floor(t*4);
      if(!atk.hitFrames.includes(key)){atk.hitFrames.push(key);ctx.checkHits(f,0);}}
    if(Math.random()<0.4){const a=Math.random()*Math.PI*2;
      ctx.spawnVFX(ctx.gp().add(new THREE.Vector3(Math.cos(a)*3,1,Math.sin(a)*3)),
        new THREE.Vector3(-Math.sin(a)*4,0.5,Math.cos(a)*4),0.3);}
  }else if(f===6){ // Drop Ripple Thrust — committed forward stab
    if(t<0.3){const w=t/0.3,e=w*w; // pull back
      arm.position.set(bp.x+0.06*e,bp.y-0.04*e,bp.z+0.15*e);arm.rotation.x=brx+0.5*e;arm.rotation.z=brz-0.1*e;
    }else if(t<0.55){const s=(t-0.3)/0.25,e=1-Math.pow(1-s,4); // explosive thrust
      arm.position.set(bp.x+0.06-0.10*e,bp.y-0.04+0.10*e,bp.z+0.15-0.42*e);arm.rotation.x=brx+0.5-0.2*e;arm.rotation.z=brz-0.1+0.2*e;
      if(e>0.5&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;
        ctx.spawnAura(ctx.gp().add(ctx.gd().multiplyScalar(2)),0.3,0.3);}
    }else{const r=(t-0.55)/0.45,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.04+0.04*e,bp.y+0.06-0.06*e,bp.z-0.27+0.27*e);arm.rotation.x=brx+0.3-0.3*e;arm.rotation.z=brz+0.1-0.1*e;}
  }else if(f===7){ // Waterfall Basin — massive overhead slam
    if(t<0.35){const w=t/0.35,e=w*w; // heavy raise
      arm.position.set(bp.x-0.06*e,bp.y+0.32*e,bp.z+0.06*e);arm.rotation.x=brx-1.0*e;arm.rotation.z=brz+0.25*e;
    }else if(t<0.6){const s=(t-0.35)/0.25,e=1-Math.pow(1-s,3); // devastating slam
      arm.position.set(bp.x-0.06,bp.y+0.32-0.72*e,bp.z+0.06-0.22*e);arm.rotation.x=brx-1.0+2.6*e;arm.rotation.z=brz+0.25-0.12*e;
      if(e>0.5&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;
        const ip=ctx.gp().add(ctx.gd().multiplyScalar(2));ctx.spawnBurst(ip,15,5,0.5);ctx.spawnAura(ip,1.5,0.5);}
    }else{const r=(t-0.6)/0.4,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.06+0.06*e,bp.y-0.40+0.40*e,bp.z-0.16+0.16*e);arm.rotation.x=brx+1.6-1.6*e;arm.rotation.z=brz+0.13-0.13*e;}
  }else if(f===8){ // Splashing Water Flow — dashing multi-slash
    const hitIdx=Math.floor(t*4);const sub=(t*4)%1;const e=Math.sin(sub*Math.PI);
    const angs=[0.8,-1.0,0.5,-0.7];
    arm.position.set(bp.x+Math.sin(angs[hitIdx])*0.16*e,bp.y+e*0.10,bp.z-0.18*e);
    arm.rotation.x=brx+0.25*e;arm.rotation.z=brz+angs[hitIdx]*1.0*e;arm.rotation.y=angs[hitIdx]*0.35*e;
    if(sub>0.3&&sub<0.5){const key='s'+hitIdx;
      if(!atk.hitFrames.includes(key)){atk.hitFrames.push(key);ctx.checkHits(f,hitIdx);}}
    if(Math.random()<0.7)ctx.spawnVFX(ctx.gp().add(new THREE.Vector3((Math.random()-0.5)*2,0.5,(Math.random()-0.5)*2)),
      new THREE.Vector3((Math.random()-0.5)*3,Math.random()*2,(Math.random()-0.5)*3),0.2);
  }else if(f===9){ // Constant Flux — accelerating spiral
    const spin=t*Math.PI*6;
    arm.position.set(bp.x+Math.sin(spin)*0.20,bp.y+0.08+Math.sin(spin*2)*0.05,bp.z-0.08);
    arm.rotation.x=brx+Math.sin(spin)*1.0;arm.rotation.z=brz+Math.cos(spin)*0.45;arm.rotation.y=Math.sin(spin*0.7)*0.5;
    const hitKey='c'+Math.floor(t*8);
    if(!atk.hitFrames.includes(hitKey)){atk.hitFrames.push(hitKey);
      const scaledDmg=20+Math.min(30,t*30);ctx.forms[9].dmg=scaledDmg;ctx.checkHits(f,0);ctx.forms[9].dmg=20;}
    if(Math.random()<0.5)ctx.spawnBurst(ctx.gp().add(new THREE.Vector3(0,1,0)),2,3,0.2);
  }
}
function specialWater(dt,ctx){
  const atk=ctx.atkAnim;if(!atk.active)return;
  const t=1-atk.time/atk.dur;
  if(atk.form===1&&t>0.05&&t<0.2)ctx.jumpBoost=8;
  if(atk.form===5){const pp=ctx.gp();for(const d of ctx.demons){if(!d.mesh.parent)continue;
    const dist=pp.distanceTo(d.mesh.position);if(dist<7&&dist>1){d.mesh.position.add(pp.clone().sub(d.mesh.position).normalize().multiplyScalar(8*dt));}}}
  if(atk.form===8)ctx.dashSpeed=18;
}

/* ═══════════════════════════════════════════════════════════════
   SUN BREATHING — Hinokami Kagura (Tanjiro)
   ═══════════════════════════════════════════════════════════════ */
function animSun(f,t,arm,bp,brx,brz,atk,ctx){
  if(f===0){ // Dance (Enbu) — devastating vertical downward slash
    if(t<0.25){const w=t/0.25,e=w*w;
      arm.position.set(bp.x,bp.y+0.32*e,bp.z+0.06*e);arm.rotation.x=brx-1.0*e;arm.rotation.z=brz;
    }else if(t<0.5){const s=(t-0.25)/0.25,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x,bp.y+0.32-0.68*e,bp.z+0.06-0.20*e);arm.rotation.x=brx-1.0+2.6*e;arm.rotation.z=brz;
      if(!atk.hitDone&&e>0.4){ctx.checkHits(f,0);atk.hitDone=true;ctx.spawnBurst(ctx.gp().add(ctx.gd().multiplyScalar(2)),10,4,0.4);}
    }else{const r=(t-0.5)/0.5,e=r*r*(3-2*r);
      arm.position.set(bp.x,bp.y-0.36+0.36*e,bp.z-0.14+0.14*e);arm.rotation.x=brx+1.6-1.6*e;arm.rotation.z=brz;}
  }else if(f===1){ // Clear Blue Sky — full 360° spin
    const spin=t*Math.PI*2;
    arm.position.set(bp.x+Math.sin(spin)*0.24,bp.y+0.16+Math.sin(t*Math.PI)*0.14,bp.z-0.10);
    arm.rotation.x=brx+Math.sin(spin)*1.1;arm.rotation.z=brz+Math.cos(spin)*0.55;arm.rotation.y=Math.sin(spin)*0.5;
    if(t>0.25&&t<0.75&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;}
    if(Math.random()<0.6)ctx.spawnBurst(ctx.gp().add(new THREE.Vector3(0,1,0)),2,3,0.25);
  }else if(f===2){ // Raging Sun — two fierce horizontal slashes
    if(t<0.45){const s=t/0.45,e=Math.sin(s*Math.PI);
      arm.position.set(bp.x+0.30*e,bp.y+0.10*e,bp.z-0.14*e);
      arm.rotation.x=brx+0.2*e;arm.rotation.z=brz-1.4*e;arm.rotation.y=-0.5*e;
      if(s>0.35&&s<0.55&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const s=(t-0.45)/0.55,e=Math.sin(s*Math.PI);
      arm.position.set(bp.x-0.30*e,bp.y+0.10*e,bp.z-0.14*e);
      arm.rotation.x=brx+0.2*e;arm.rotation.z=brz+1.4*e;arm.rotation.y=0.5*e;
      if(s>0.35&&s<0.55){ctx.checkHits(f,1);}}
  }else if(f===3){ // Burning Bones, Summer Sun — crushing downward
    if(t<0.3){const w=t/0.3,e=w*w;
      arm.position.set(bp.x-0.06*e,bp.y+0.35*e,bp.z+0.05*e);arm.rotation.x=brx-1.1*e;arm.rotation.z=brz+0.2*e;
    }else if(t<0.55){const s=(t-0.3)/0.25,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x-0.06,bp.y+0.35-0.72*e,bp.z+0.05-0.18*e);arm.rotation.x=brx-1.1+2.8*e;arm.rotation.z=brz+0.2-0.12*e;
      if(e>0.5&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;
        ctx.spawnBurst(ctx.gp().add(ctx.gd().multiplyScalar(2)),15,5,0.5);ctx.spawnAura(ctx.gp().add(ctx.gd().multiplyScalar(2)),1.2,0.5);}
    }else{const r=(t-0.55)/0.45,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.06+0.06*e,bp.y-0.37+0.37*e,bp.z-0.13+0.13*e);arm.rotation.x=brx+1.7-1.7*e;arm.rotation.z=brz+0.08-0.08*e;}
  }else if(f===4){ // Setting Sun Transformation — sweeping upward arc
    if(t<0.3){const w=t/0.3,e=w*w;
      arm.position.set(bp.x+0.14*e,bp.y-0.22*e,bp.z-0.06*e);arm.rotation.x=brx+0.7*e;arm.rotation.z=brz-0.4*e;
    }else if(t<0.6){const s=(t-0.3)/0.3,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x+0.14-0.22*e,bp.y-0.22+0.62*e,bp.z-0.06-0.12*e);arm.rotation.x=brx+0.7-1.9*e;arm.rotation.z=brz-0.4+1.2*e;
      if(!atk.hitDone&&e>0.4){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.6)/0.4,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.08+0.08*e,bp.y+0.40-0.40*e,bp.z-0.18+0.18*e);arm.rotation.x=brx-1.2+1.2*e;arm.rotation.z=brz+0.8-0.8*e;}
  }else if(f===5){ // Solar Heat Haze — rushing thrust
    if(t<0.2){const w=t/0.2,e=w*w;
      arm.position.set(bp.x,bp.y,bp.z+0.18*e);arm.rotation.x=brx+0.55*e;arm.rotation.z=brz;
    }else if(t<0.45){const s=(t-0.2)/0.25,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x-0.05*e,bp.y+0.08*e,bp.z+0.18-0.48*e);arm.rotation.x=brx+0.55-0.2*e;arm.rotation.z=brz+0.15*e;
      if(e>0.5&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;ctx.spawnAura(ctx.gp().add(ctx.gd().multiplyScalar(2)),0.4,0.3);}
    }else{const r=(t-0.45)/0.55,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.05+0.05*e,bp.y+0.08-0.08*e,bp.z-0.30+0.30*e);arm.rotation.x=brx+0.35-0.35*e;arm.rotation.z=brz+0.15-0.15*e;}
  }else if(f===6){ // Beneficent Radiance — wide upward sweep AOE
    const e=Math.sin(t*Math.PI);
    arm.position.set(bp.x-0.18+0.40*t,bp.y-0.15+0.45*e,bp.z-0.12*e);
    arm.rotation.x=brx-1.2*e;arm.rotation.z=brz+0.9*e;arm.rotation.y=-0.6+1.2*t;
    if(t>0.3&&t<0.7&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;ctx.spawnBurst(ctx.gp().add(new THREE.Vector3(0,1.5,0)),8,4,0.35);}
  }else if(f===7){ // Sunflower Thrust — deep committed stab
    if(t<0.25){const w=t/0.25,e=w*w;
      arm.position.set(bp.x+0.08*e,bp.y-0.04*e,bp.z+0.16*e);arm.rotation.x=brx+0.45*e;arm.rotation.z=brz-0.12*e;
    }else if(t<0.5){const s=(t-0.25)/0.25,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x+0.08,bp.y-0.04,bp.z+0.16-0.48*e);arm.rotation.x=brx+0.45+0.15*e;arm.rotation.z=brz-0.12;
      if(e>0.4&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.5)/0.5,e=r*r*(3-2*r);
      arm.position.set(bp.x+0.08-0.08*e,bp.y-0.04+0.04*e,bp.z-0.32+0.32*e);arm.rotation.x=brx+0.60-0.60*e;arm.rotation.z=brz-0.12+0.12*e;}
  }else if(f===8){ // Dragon Sun Halo Head Dance — multi-slash circle
    const hitIdx=Math.floor(t*4);const sub=(t*4)%1;const e=Math.sin(sub*Math.PI);
    const spin=t*Math.PI*3;
    arm.position.set(bp.x+Math.sin(spin)*0.20*e,bp.y+0.08+e*0.14,bp.z-0.12*e);
    arm.rotation.x=brx+Math.sin(spin)*0.9;arm.rotation.z=brz+Math.cos(spin)*0.7*e;arm.rotation.y=Math.sin(spin)*0.45;
    if(sub>0.3&&sub<0.5){const key='d'+hitIdx;if(!atk.hitFrames.includes(key)){atk.hitFrames.push(key);ctx.checkHits(f,hitIdx);}}
    if(Math.random()<0.5)ctx.spawnBurst(ctx.gp().add(new THREE.Vector3(0,1,0)),2,2,0.2);
  }else if(f===9){ // Fire Wheel — spinning fire wheel AOE
    const spin=t*Math.PI*2;
    arm.position.set(bp.x+Math.sin(spin)*0.26,bp.y+0.16+Math.sin(t*Math.PI)*0.18,bp.z-0.12);
    arm.rotation.x=brx+Math.sin(spin)*1.1;arm.rotation.z=brz+Math.cos(spin)*0.7;arm.rotation.y=Math.sin(spin)*0.5;
    if(t>0.2&&t<0.8&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;}
    if(Math.random()<0.6)ctx.spawnBurst(ctx.gp().add(new THREE.Vector3(0,1,0)),3,3,0.3);
  }
}
function specialSun(dt,ctx){
  const atk=ctx.atkAnim;if(!atk.active)return;
  const t=1-atk.time/atk.dur;
  if(atk.form===5)ctx.dashSpeed=20; // Solar Heat Haze dash
  if(atk.form===9&&t>0.05&&t<0.2)ctx.jumpBoost=8; // Fire Wheel jump
}

/* ═══════════════════════════════════════════════════════════════
   GIYU — Water Breathing + Dead Calm (form 9)
   ═══════════════════════════════════════════════════════════════ */
function animGiyu(f,t,arm,bp,brx,brz,atk,ctx){
  if(f<9){animWater(f,t,arm,bp,brx,brz,atk,ctx);return;}
  // Form 9: Dead Calm — centered defensive stance, blade forward
  const breathe=Math.sin(ctx.time*2)*0.03;
  const sway=Math.sin(ctx.time*1.2)*0.015;
  arm.position.set(bp.x-0.08+sway,bp.y-0.06+breathe,bp.z-0.14);
  arm.rotation.x=brx+0.45;arm.rotation.z=brz+0.2;arm.rotation.y=0;
  if(Math.random()<0.3){const a=Math.random()*Math.PI*2;
    ctx.spawnVFX(ctx.gp().add(new THREE.Vector3(Math.cos(a)*1.5,0.5+Math.random()*1.5,Math.sin(a)*1.5)),
      new THREE.Vector3(0,0.5,0),0.5,0.03);}
}
function specialGiyu(dt,ctx){
  const atk=ctx.atkAnim;if(!atk.active)return;
  if(atk.form<9){specialWater(dt,ctx);return;}
  // Dead Calm: block damage + auto-counter
  ctx.deadCalmActive=true;
  if(Math.floor(ctx.time*2)!==Math.floor((ctx.time-dt)*2)){ctx.checkHits(9,0);}
}

/* ═══════════════════════════════════════════════════════════════
   THUNDER BREATHING — Zenitsu
   ═══════════════════════════════════════════════════════════════ */
function animThunder(f,t,arm,bp,brx,brz,atk,ctx){
  if(f===0){ // Thunderclap and Flash — lightning-fast iai slash
    if(t<0.15){const w=t/0.15,e=w*w*w; // coiled tension
      arm.position.set(bp.x+0.14*e,bp.y-0.10*e,bp.z-0.18*e);
      arm.rotation.x=brx+0.2*e;arm.rotation.z=brz-0.9*e;arm.rotation.y=0.3*e;
    }else if(t<0.35){const s=(t-0.15)/0.2,e=1-Math.pow(1-s,5); // explosive
      arm.position.set(bp.x+0.14-0.42*e,bp.y-0.10+0.28*e,bp.z-0.18+0.08*e);
      arm.rotation.x=brx+0.2-0.4*e;arm.rotation.z=brz-0.9+2.4*e;arm.rotation.y=0.3-0.7*e;
      if(!atk.hitDone&&e>0.35){ctx.checkHits(f,0);atk.hitDone=true;ctx.spawnBurst(ctx.gp().add(ctx.gd().multiplyScalar(1.5)),8,3,0.2);}
    }else{const r=(t-0.35)/0.65,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.28+0.28*e,bp.y+0.18-0.18*e,bp.z-0.10+0.10*e);
      arm.rotation.x=brx-0.2+0.2*e;arm.rotation.z=brz+1.5-1.5*e;arm.rotation.y=-0.4+0.4*e;}
  }else if(f===1){ // Sixfold — 6 rapid dashes
    const hitIdx=Math.floor(t*6);const sub=(t*6)%1;const e=Math.sin(sub*Math.PI);
    const angs=[0.8,-0.8,1.0,-1.0,0.7,-0.7];
    arm.position.set(bp.x+Math.sin(angs[hitIdx])*0.18*e,bp.y+e*0.08,bp.z-0.20*e);
    arm.rotation.x=brx+0.25*e;arm.rotation.z=brz+angs[hitIdx]*1.2*e;arm.rotation.y=angs[hitIdx]*0.35*e;
    if(sub>0.25&&sub<0.45){const key='s'+hitIdx;if(!atk.hitFrames.includes(key)){atk.hitFrames.push(key);ctx.checkHits(f,hitIdx);}}
  }else if(f===2){ // Eightfold — 8 rapid dashes
    const hitIdx=Math.floor(t*8);const sub=(t*8)%1;const e=Math.sin(sub*Math.PI);
    const angs=[0.7,-0.9,1.1,-0.6,0.8,-1.1,0.9,-0.8];
    arm.position.set(bp.x+Math.sin(angs[hitIdx])*0.20*e,bp.y+e*0.09,bp.z-0.18*e);
    arm.rotation.x=brx+0.22*e;arm.rotation.z=brz+angs[hitIdx]*1.1*e;arm.rotation.y=angs[hitIdx]*0.38*e;
    if(sub>0.2&&sub<0.4){const key='e'+hitIdx;if(!atk.hitFrames.includes(key)){atk.hitFrames.push(key);ctx.checkHits(f,hitIdx);}}
  }else if(f===3){ // Godspeed — extreme speed single devastating hit
    if(t<0.1){const w=t/0.1,e=w*w*w; // instant coil
      arm.position.set(bp.x+0.16*e,bp.y-0.10*e,bp.z-0.24*e);
      arm.rotation.x=brx+0.2*e;arm.rotation.z=brz-1.1*e;arm.rotation.y=0.35*e;
    }else if(t<0.25){const s=(t-0.1)/0.15,e=1-Math.pow(1-s,5); // ultra-explosive
      arm.position.set(bp.x+0.16-0.50*e,bp.y-0.10+0.32*e,bp.z-0.24+0.14*e);
      arm.rotation.x=brx+0.2-0.5*e;arm.rotation.z=brz-1.1+3.0*e;arm.rotation.y=0.35-0.85*e;
      if(!atk.hitDone&&e>0.35){ctx.checkHits(f,0);atk.hitDone=true;
        ctx.spawnBurst(ctx.gp().add(ctx.gd().multiplyScalar(2)),15,5,0.3);ctx.spawnAura(ctx.gp().add(ctx.gd().multiplyScalar(2)),1.0,0.4);}
    }else{const r=(t-0.25)/0.75,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.34+0.34*e,bp.y+0.22-0.22*e,bp.z-0.10+0.10*e);
      arm.rotation.x=brx-0.3+0.3*e;arm.rotation.z=brz+1.9-1.9*e;arm.rotation.y=-0.5+0.5*e;}
  }else if(f===4){ // Rice Spirit — upward slash with arc
    if(t<0.25){const w=t/0.25,e=w*w;
      arm.position.set(bp.x+0.12*e,bp.y-0.18*e,bp.z-0.06*e);arm.rotation.x=brx+0.6*e;arm.rotation.z=brz-0.3*e;
    }else if(t<0.55){const s=(t-0.25)/0.3,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x+0.12-0.16*e,bp.y-0.18+0.52*e,bp.z-0.06-0.10*e);arm.rotation.x=brx+0.6-1.6*e;arm.rotation.z=brz-0.3+0.9*e;
      if(!atk.hitDone&&e>0.45){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.55)/0.45,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.04+0.04*e,bp.y+0.34-0.34*e,bp.z-0.16+0.16*e);arm.rotation.x=brx-1.0+1.0*e;arm.rotation.z=brz+0.6-0.6*e;}
  }else if(f===5){ // Thunder Swarm — multi-directional AOE
    const hitIdx=Math.floor(t*5);const sub=(t*5)%1;const e=Math.sin(sub*Math.PI);
    const angs=[0.9,-1.1,0,-0.9,1.1],hts=[0.14,-0.08,0.16,-0.10,0.18];
    arm.position.set(bp.x+Math.sin(angs[hitIdx])*0.20*e,bp.y+hts[hitIdx]*e,bp.z-0.16*e);
    arm.rotation.x=brx+0.35*e;arm.rotation.z=brz+angs[hitIdx]*1.3*e;arm.rotation.y=angs[hitIdx]*0.45*e;
    if(sub>0.3&&sub<0.5){const key='t'+hitIdx;if(!atk.hitFrames.includes(key)){atk.hitFrames.push(key);ctx.checkHits(f,hitIdx);}}
  }else if(f===6){ // Distant Thunder — ranged forward slash
    if(t<0.2){const w=t/0.2,e=w*w;
      arm.position.set(bp.x-0.12*e,bp.y+0.10*e,bp.z+0.06*e);arm.rotation.x=brx-0.35*e;arm.rotation.z=brz-0.6*e;
    }else if(t<0.45){const s=(t-0.2)/0.25,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x-0.12+0.34*e,bp.y+0.10-0.16*e,bp.z+0.06-0.28*e);arm.rotation.x=brx-0.35+0.8*e;arm.rotation.z=brz-0.6+1.6*e;
      if(!atk.hitDone&&e>0.45){ctx.checkHits(f,0);atk.hitDone=true;ctx.spawnBurst(ctx.gp().add(ctx.gd().multiplyScalar(3)),10,4,0.35);}
    }else{const r=(t-0.45)/0.55,e=r*r*(3-2*r);
      arm.position.set(bp.x+0.22-0.22*e,bp.y-0.06+0.06*e,bp.z-0.22+0.22*e);arm.rotation.x=brx+0.45-0.45*e;arm.rotation.z=brz+1.0-1.0*e;}
  }else if(f===7){ // Heat Lightning — heavy downward slash
    if(t<0.2){const w=t/0.2,e=w*w;
      arm.position.set(bp.x,bp.y+0.28*e,bp.z+0.05*e);arm.rotation.x=brx-0.8*e;arm.rotation.z=brz;
    }else if(t<0.45){const s=(t-0.2)/0.25,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x,bp.y+0.28-0.56*e,bp.z+0.05-0.16*e);arm.rotation.x=brx-0.8+2.2*e;arm.rotation.z=brz;
      if(e>0.45&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;ctx.spawnBurst(ctx.gp().add(ctx.gd().multiplyScalar(1.5)),8,3,0.3);}
    }else{const r=(t-0.45)/0.55,e=r*r*(3-2*r);
      arm.position.set(bp.x,bp.y-0.28+0.28*e,bp.z-0.11+0.11*e);arm.rotation.x=brx+1.4-1.4*e;arm.rotation.z=brz;}
  }else if(f===8){ // Rumble and Flash — wide sweep AOE
    const e=Math.sin(t*Math.PI);
    arm.position.set(bp.x-0.22+0.48*t,bp.y+0.10*e,bp.z-0.15*e);
    arm.rotation.x=brx+0.25*e;arm.rotation.z=brz-0.9+1.8*t;arm.rotation.y=-0.5+1.0*t;
    if(t>0.3&&t<0.7&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;
      ctx.spawnBurst(ctx.gp().add(new THREE.Vector3(0,0.5,0)),10,5,0.3);ctx.spawnAura(ctx.gp(),1.5,0.5);}
  }else if(f===9){ // Honoikazuchi no Kami — ultimate fire-thunder slash
    if(t<0.3){const w=t/0.3,e=w*w;
      arm.position.set(bp.x+0.16*e,bp.y+0.22*e,bp.z-0.10*e);arm.rotation.x=brx-0.7*e;arm.rotation.z=brz-0.8*e;arm.rotation.y=0.3*e;
    }else if(t<0.55){const s=(t-0.3)/0.25,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x+0.16-0.50*e,bp.y+0.22-0.42*e,bp.z-0.10-0.14*e);
      arm.rotation.x=brx-0.7+2.2*e;arm.rotation.z=brz-0.8+2.6*e;arm.rotation.y=0.3-0.75*e;
      if(!atk.hitDone&&e>0.35){ctx.checkHits(f,0);atk.hitDone=true;
        const ip=ctx.gp().add(ctx.gd().multiplyScalar(2));ctx.spawnBurst(ip,20,6,0.5);ctx.spawnAura(ip,2.0,0.7);}
    }else{const r=(t-0.55)/0.45,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.34+0.34*e,bp.y-0.20+0.20*e,bp.z-0.24+0.24*e);
      arm.rotation.x=brx+1.5-1.5*e;arm.rotation.z=brz+1.8-1.8*e;arm.rotation.y=-0.45+0.45*e;}
    if(Math.random()<0.7)ctx.spawnBurst(ctx.gp().add(new THREE.Vector3(0,1,0)),3,3,0.25);
  }
}
function specialThunder(dt,ctx){
  const atk=ctx.atkAnim;if(!atk.active)return;
  if(atk.form===0)ctx.dashSpeed=22;
  if(atk.form===1)ctx.dashSpeed=20;
  if(atk.form===2)ctx.dashSpeed=20;
  if(atk.form===3)ctx.dashSpeed=28;
  if(atk.form===9)ctx.dashSpeed=24;
}

/* ═══════════════════════════════════════════════════════════════
   WAVE BREATHING — Ocean-themed combat
   ═══════════════════════════════════════════════════════════════ */
function animWave(f,t,arm,bp,brx,brz,atk,ctx){
  if(f===0){ // Rising Tide — sweeping upward slash
    if(t<0.25){const w=t/0.25,e=w*w;
      arm.position.set(bp.x+0.14*e,bp.y-0.22*e,bp.z-0.08*e);arm.rotation.x=brx+0.65*e;arm.rotation.z=brz-0.35*e;
    }else if(t<0.55){const s=(t-0.25)/0.3,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x+0.14-0.20*e,bp.y-0.22+0.60*e,bp.z-0.08-0.12*e);arm.rotation.x=brx+0.65-1.8*e;arm.rotation.z=brz-0.35+1.0*e;
      if(!atk.hitDone&&e>0.4){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.55)/0.45,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.06+0.06*e,bp.y+0.38-0.38*e,bp.z-0.20+0.20*e);arm.rotation.x=brx-1.15+1.15*e;arm.rotation.z=brz+0.65-0.65*e;}
  }else if(f===1){ // Crashing Wave — devastating overhead slam
    if(t<0.3){const w=t/0.3,e=w*w;
      arm.position.set(bp.x-0.05*e,bp.y+0.34*e,bp.z+0.06*e);arm.rotation.x=brx-1.0*e;arm.rotation.z=brz+0.16*e;
    }else if(t<0.55){const s=(t-0.3)/0.25,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x-0.05,bp.y+0.34-0.72*e,bp.z+0.06-0.22*e);arm.rotation.x=brx-1.0+2.6*e;arm.rotation.z=brz+0.16-0.10*e;
      if(e>0.45&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;
        const ip=ctx.gp().add(ctx.gd().multiplyScalar(2));ctx.spawnBurst(ip,14,5,0.45);ctx.spawnAura(ip,1.4,0.5);}
    }else{const r=(t-0.55)/0.45,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.05+0.05*e,bp.y-0.38+0.38*e,bp.z-0.16+0.16*e);arm.rotation.x=brx+1.6-1.6*e;arm.rotation.z=brz+0.06-0.06*e;}
  }else if(f===2){ // Undertow — pulling horizontal sweep
    const e=Math.sin(t*Math.PI);
    arm.position.set(bp.x+0.32*(1-2*t),bp.y+0.10*e,bp.z-0.15*e);
    arm.rotation.x=brx+0.25*e;arm.rotation.z=brz+(1.3-2.6*t)*e;arm.rotation.y=(-0.55+1.1*t)*e;
    if(t>0.3&&t<0.7&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;}
    if(Math.random()<0.4){const a=Math.random()*Math.PI*2;
      ctx.spawnVFX(ctx.gp().add(new THREE.Vector3(Math.cos(a)*3,0.5,Math.sin(a)*3)),
        new THREE.Vector3(-Math.sin(a)*5,0.3,Math.cos(a)*5),0.35);}
  }else if(f===3){ // Riptide — rapid 4-hit multi-slash
    const hitIdx=Math.floor(t*4);const sub=(t*4)%1;const e=Math.sin(sub*Math.PI);
    const angles=[1.0,-0.8,0.7,-1.1],heights=[0.14,-0.10,0.16,-0.08];
    arm.position.set(bp.x+Math.sin(angles[hitIdx])*0.20*e,bp.y+heights[hitIdx]*e,bp.z-0.18*e);
    arm.rotation.x=brx+0.3*e;arm.rotation.z=brz+angles[hitIdx]*1.3*e;arm.rotation.y=angles[hitIdx]*0.4*e;
    if(sub>0.3&&sub<0.5){const key='r'+hitIdx;if(!atk.hitFrames.includes(key)){atk.hitFrames.push(key);ctx.checkHits(f,hitIdx);}}
  }else if(f===4){ // Tsunami — massive forward AOE wave
    const spin=t*Math.PI*2;
    arm.position.set(bp.x+Math.sin(spin)*0.24,bp.y+0.14+Math.sin(t*Math.PI)*0.18,bp.z-0.12);
    arm.rotation.x=brx+Math.sin(spin)*1.1;arm.rotation.z=brz+Math.cos(spin)*0.65;arm.rotation.y=Math.sin(spin)*0.50;
    if(t>0.25&&t<0.75&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;}
    if(Math.random()<0.65)ctx.spawnBurst(ctx.gp().add(new THREE.Vector3(0,0.8,0)),3,4,0.3);
  }else if(f===5){ // Sea Serpent — weaving sinuous slash
    const wave=Math.sin(t*Math.PI*3);const prog=Math.sin(t*Math.PI);
    arm.position.set(bp.x+wave*0.20,bp.y+0.08*prog+wave*0.08,bp.z-0.14*prog);
    arm.rotation.x=brx+0.25*prog;arm.rotation.z=brz+wave*0.9;arm.rotation.y=wave*0.40;
    const hitKey='ss'+Math.floor(t*3);
    if(!atk.hitFrames.includes(hitKey)){atk.hitFrames.push(hitKey);ctx.checkHits(f,0);}
    if(Math.random()<0.5)ctx.spawnVFX(ctx.gp().add(new THREE.Vector3((Math.random()-0.5)*2,0.8,(Math.random()-0.5)*2)),
      new THREE.Vector3((Math.random()-0.5)*3,Math.random()*2,(Math.random()-0.5)*3),0.2);
  }else if(f===6){ // Tidal Bore — charging forward thrust
    if(t<0.25){const w=t/0.25,e=w*w;
      arm.position.set(bp.x,bp.y,bp.z+0.16*e);arm.rotation.x=brx+0.50*e;arm.rotation.z=brz;
    }else if(t<0.5){const s=(t-0.25)/0.25,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x-0.05*e,bp.y+0.08*e,bp.z+0.16-0.46*e);arm.rotation.x=brx+0.50-0.2*e;arm.rotation.z=brz+0.14*e;
      if(e>0.45&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;
        ctx.spawnAura(ctx.gp().add(ctx.gd().multiplyScalar(2)),0.4,0.3);}
    }else{const r=(t-0.5)/0.5,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.05+0.05*e,bp.y+0.08-0.08*e,bp.z-0.30+0.30*e);arm.rotation.x=brx+0.30-0.30*e;arm.rotation.z=brz+0.14-0.14*e;}
  }else if(f===7){ // Maelstrom — vortex spin pulling enemies
    const spin=t*Math.PI*5;
    arm.position.set(bp.x+Math.sin(spin)*0.18,bp.y+0.08,bp.z-0.06+Math.cos(spin)*0.10);
    arm.rotation.x=brx+0.35;arm.rotation.z=brz+Math.sin(spin)*0.9;arm.rotation.y=Math.cos(spin)*0.5;
    if(t>0.2&&t<0.85){const key='m'+Math.floor(t*5);
      if(!atk.hitFrames.includes(key)){atk.hitFrames.push(key);ctx.checkHits(f,0);}}
    if(Math.random()<0.45){const a=Math.random()*Math.PI*2;
      ctx.spawnVFX(ctx.gp().add(new THREE.Vector3(Math.cos(a)*3.5,0.8,Math.sin(a)*3.5)),
        new THREE.Vector3(-Math.sin(a)*4,0.6,Math.cos(a)*4),0.35);}
  }else if(f===8){ // Abyssal Surge — deep powerful downward strike
    if(t<0.35){const w=t/0.35,e=w*w;
      arm.position.set(bp.x-0.08*e,bp.y+0.32*e,bp.z+0.06*e);arm.rotation.x=brx-0.95*e;arm.rotation.z=brz+0.25*e;
    }else if(t<0.6){const s=(t-0.35)/0.25,e=1-Math.pow(1-s,4);
      arm.position.set(bp.x-0.08,bp.y+0.32-0.70*e,bp.z+0.06-0.22*e);arm.rotation.x=brx-0.95+2.5*e;arm.rotation.z=brz+0.25-0.12*e;
      if(e>0.5&&!atk.hitDone){ctx.checkHits(f,0);atk.hitDone=true;
        const ip=ctx.gp().add(ctx.gd().multiplyScalar(2));ctx.spawnBurst(ip,18,5,0.5);ctx.spawnAura(ip,1.8,0.6);}
    }else{const r=(t-0.6)/0.4,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.08+0.08*e,bp.y-0.38+0.38*e,bp.z-0.16+0.16*e);arm.rotation.x=brx+1.55-1.55*e;arm.rotation.z=brz+0.13-0.13*e;}
  }else if(f===9){ // Eternal Tide — continuous flowing spiral
    const spin=t*Math.PI*6;
    const sway=Math.sin(t*Math.PI*2)*0.14;
    arm.position.set(bp.x+Math.sin(spin)*0.20+sway,bp.y+0.08+Math.sin(spin*2)*0.07,bp.z-0.10);
    arm.rotation.x=brx+Math.sin(spin)*1.0;arm.rotation.z=brz+Math.cos(spin)*0.50;arm.rotation.y=Math.sin(spin*0.7)*0.5;
    const hitKey='et'+Math.floor(t*8);
    if(!atk.hitFrames.includes(hitKey)){atk.hitFrames.push(hitKey);
      const scaledDmg=25+Math.min(35,t*35);ctx.forms[9].dmg=scaledDmg;ctx.checkHits(f,0);ctx.forms[9].dmg=25;}
    if(Math.random()<0.55)ctx.spawnBurst(ctx.gp().add(new THREE.Vector3(0,0.9,0)),2,3,0.25);
  }
}
function specialWave(dt,ctx){
  const atk=ctx.atkAnim;if(!atk.active)return;
  const t=1-atk.time/atk.dur;
  if(atk.form===4&&t>0.05&&t<0.2)ctx.jumpBoost=7; // Tsunami jump
  if(atk.form===6)ctx.dashSpeed=16; // Tidal Bore dash
  // Undertow & Maelstrom: pull enemies inward
  if(atk.form===2||atk.form===7){const pp=ctx.gp();for(const d of ctx.demons){if(!d.mesh.parent)continue;
    const dist=pp.distanceTo(d.mesh.position);if(dist<8&&dist>1){d.mesh.position.add(pp.clone().sub(d.mesh.position).normalize().multiplyScalar(7*dt));}}}
}

/* ═══════════════════════════════════════════════════════════════
   CHARACTERS ARRAY
   ═══════════════════════════════════════════════════════════════ */
const CHARACTERS=[
  {
    id:'tanjiro-water',name:'Tanjiro Kamado',breathingStyle:'Water Breathing',
    description:'Fluid water techniques with balanced offense and defense',
    viewmodel:{sleeve:0x2a6b3a,blade:0x1a1a2e,edge:0x334455,glow:0x00bcd4,aura:0x4dd0e1,
      vfxColor:0x00bcd4,wrap:0x1a1a1a,wrapBand:0x660022,tsuba:0x222222,pommel:0x8B4513},
    forms:[
      {name:"Water Surface Slash",dmg:35,range:3.5,dur:0.45,aoe:false},
      {name:"Water Wheel",dmg:45,range:6,dur:0.8,aoe:true},
      {name:"Flowing Dance",dmg:25,range:4,dur:1.0,aoe:false,hits:2},
      {name:"Striking Tide",dmg:15,range:2.5,dur:0.7,aoe:false,hits:5},
      {name:"Blessed Rain After the Drought",dmg:80,range:3.5,dur:1.0,aoe:false,mercyKill:true},
      {name:"Whirlpool",dmg:40,range:7,dur:1.1,aoe:true},
      {name:"Drop Ripple Thrust",dmg:50,range:2.8,dur:0.5,aoe:false},
      {name:"Waterfall Basin",dmg:70,range:3.5,dur:1.2,aoe:true},
      {name:"Splashing Water Flow",dmg:30,range:12,dur:1.0,aoe:true},
      {name:"Constant Flux",dmg:20,range:5,dur:2.5,aoe:true}
    ],
    animateForms:animWater,specialUpdate:specialWater,
    onAttackStart:function(f,ctx){const pp=ctx.gp();
      if(f===1)ctx.spawnAura(pp,1,0.6);if(f===5)ctx.spawnAura(pp,2,0.8);if(f===7)ctx.spawnAura(pp,0.5,0.4);}
  },
  {
    id:'tanjiro-sun',name:'Tanjiro Kamado',breathingStyle:'Hinokami Kagura',
    description:'Powerful sun breathing — the origin of all breathing styles',
    viewmodel:{sleeve:0x8B0000,blade:0x2e1a0a,edge:0x553322,glow:0xff6600,aura:0xff8833,
      vfxColor:0xff6600,wrap:0x1a1a1a,wrapBand:0x441100,tsuba:0x333333,pommel:0x553311,accent:0x220000},
    forms:[
      {name:"Dance (Enbu)",dmg:40,range:3.5,dur:0.5,aoe:false},
      {name:"Clear Blue Sky",dmg:50,range:6,dur:0.8,aoe:true},
      {name:"Raging Sun",dmg:30,range:4,dur:0.7,aoe:false,hits:2},
      {name:"Burning Bones, Summer Sun",dmg:75,range:3.5,dur:0.6,aoe:true},
      {name:"Setting Sun Transformation",dmg:55,range:4,dur:0.8,aoe:false},
      {name:"Solar Heat Haze",dmg:45,range:3,dur:0.5,aoe:false},
      {name:"Beneficent Radiance",dmg:50,range:5,dur:0.7,aoe:true},
      {name:"Sunflower Thrust",dmg:40,range:2.8,dur:0.45,aoe:false},
      {name:"Dragon Sun Halo Head Dance",dmg:35,range:5,dur:1.2,aoe:true,hits:4},
      {name:"Fire Wheel",dmg:55,range:6,dur:0.9,aoe:true}
    ],
    animateForms:animSun,specialUpdate:specialSun,
    onAttackStart:function(f,ctx){const pp=ctx.gp();
      if(f===1)ctx.spawnAura(pp,1.2,0.6);if(f===3)ctx.spawnAura(pp,1,0.5);if(f===9)ctx.spawnAura(pp,1.5,0.7);}
  },
  {
    id:'giyu',name:'Giyu Tomioka',breathingStyle:'Water Breathing + Dead Calm',
    description:'Water Hashira with the ultimate defensive technique',
    viewmodel:{sleeve:0x1a3a5a,blade:0x1a1a2e,edge:0x334455,glow:0x2196f3,aura:0x64b5f6,
      vfxColor:0x2196f3,wrap:0x1a1a1a,wrapBand:0x002244,tsuba:0x222222,pommel:0x3a1a1a,accent:0x5a1a1a},
    forms:[
      {name:"Water Surface Slash",dmg:35,range:3.5,dur:0.45,aoe:false},
      {name:"Water Wheel",dmg:45,range:6,dur:0.8,aoe:true},
      {name:"Flowing Dance",dmg:25,range:4,dur:1.0,aoe:false,hits:2},
      {name:"Striking Tide",dmg:15,range:2.5,dur:0.7,aoe:false,hits:5},
      {name:"Blessed Rain After the Drought",dmg:80,range:3.5,dur:1.0,aoe:false,mercyKill:true},
      {name:"Whirlpool",dmg:40,range:7,dur:1.1,aoe:true},
      {name:"Drop Ripple Thrust",dmg:50,range:2.8,dur:0.5,aoe:false},
      {name:"Waterfall Basin",dmg:70,range:3.5,dur:1.2,aoe:true},
      {name:"Splashing Water Flow",dmg:30,range:12,dur:1.0,aoe:true},
      {name:"Dead Calm",dmg:40,range:3,dur:2.0,aoe:true}
    ],
    animateForms:animGiyu,specialUpdate:specialGiyu,
    onAttackStart:function(f,ctx){const pp=ctx.gp();
      if(f===1)ctx.spawnAura(pp,1,0.6);if(f===5)ctx.spawnAura(pp,2,0.8);if(f===7)ctx.spawnAura(pp,0.5,0.4);
      if(f===9)ctx.spawnAura(pp,2.5,1.0);}
  },
  {
    id:'zenitsu',name:'Zenitsu Agatsuma',breathingStyle:'Thunder Breathing',
    description:'Lightning-fast techniques — speed is everything',
    viewmodel:{sleeve:0xccaa00,blade:0x2e2e1a,edge:0x554433,glow:0xffeb3b,aura:0xfff176,
      vfxColor:0xffeb3b,wrap:0x1a1a1a,wrapBand:0x443300,tsuba:0x333322,pommel:0x554400,accent:0x332200},
    forms:[
      {name:"Thunderclap and Flash",dmg:45,range:4,dur:0.3,aoe:false},
      {name:"Thunderclap: Sixfold",dmg:12,range:4,dur:0.6,aoe:false,hits:6},
      {name:"Thunderclap: Eightfold",dmg:10,range:4.5,dur:0.8,aoe:false,hits:8},
      {name:"Thunderclap: Godspeed",dmg:90,range:5,dur:0.25,aoe:false},
      {name:"Rice Spirit",dmg:35,range:3.5,dur:0.5,aoe:false},
      {name:"Thunder Swarm",dmg:18,range:4,dur:0.7,aoe:true,hits:5},
      {name:"Distant Thunder",dmg:40,range:8,dur:0.6,aoe:false},
      {name:"Heat Lightning",dmg:55,range:3.5,dur:0.5,aoe:false},
      {name:"Rumble and Flash",dmg:45,range:6,dur:0.7,aoe:true},
      {name:"Honoikazuchi no Kami",dmg:100,range:5,dur:1.0,aoe:false}
    ],
    animateForms:animThunder,specialUpdate:specialThunder,
    onAttackStart:function(f,ctx){const pp=ctx.gp();
      if(f===3)ctx.spawnAura(pp,1.5,0.3);if(f===9)ctx.spawnAura(pp,2.0,0.6);}
  },
  {
    id:'wave',name:'Namito Uzushima',breathingStyle:'Wave Breathing',
    description:'Ocean-inspired techniques — relentless like the sea',
    viewmodel:{sleeve:0x1a4a6a,blade:0x1a2a3e,edge:0x2a4466,glow:0x00e5ff,aura:0x40f0ff,
      vfxColor:0x00e5ff,wrap:0x1a1a1a,wrapBand:0x003344,tsuba:0x2a3a4a,pommel:0x1a3a5a,accent:0x0a2a3a},
    forms:[
      {name:"Rising Tide",dmg:38,range:3.5,dur:0.5,aoe:false},
      {name:"Crashing Wave",dmg:70,range:4,dur:0.7,aoe:true},
      {name:"Undertow",dmg:35,range:6,dur:0.8,aoe:true},
      {name:"Riptide",dmg:18,range:3,dur:0.65,aoe:false,hits:4},
      {name:"Tsunami",dmg:55,range:7,dur:0.9,aoe:true},
      {name:"Sea Serpent",dmg:22,range:4.5,dur:0.85,aoe:false,hits:3},
      {name:"Tidal Bore",dmg:48,range:3,dur:0.5,aoe:false},
      {name:"Maelstrom",dmg:30,range:7,dur:1.2,aoe:true},
      {name:"Abyssal Surge",dmg:75,range:4,dur:1.0,aoe:true},
      {name:"Eternal Tide",dmg:25,range:5,dur:2.5,aoe:true}
    ],
    animateForms:animWave,specialUpdate:specialWave,
    onAttackStart:function(f,ctx){const pp=ctx.gp();
      if(f===1)ctx.spawnAura(pp,1.2,0.5);if(f===4)ctx.spawnAura(pp,1.5,0.7);if(f===7)ctx.spawnAura(pp,2,0.8);if(f===8)ctx.spawnAura(pp,0.6,0.4);}
  },

  /* ═══════════════════════════════════════════════════════════════
     GENYA SHINAZUGAWA — Shotgun + Demon Eating
     ═══════════════════════════════════════════════════════════════ */
  {
    id:'genya',name:'Genya Shinazugawa',breathingStyle:'Repetition Shooting',
    description:'Demon-slaying shotgun — raw power over technique',
    isGunChar:true,
    viewmodel:{sleeve:0x2a2a2a,blade:0x333333,edge:0x444444,glow:0xff6600,aura:0xff8833,
      vfxColor:0xff6600,wrap:0x1a1a1a,wrapBand:0x442200,tsuba:0x222222,pommel:0x3a2a1a,
      accent:0x1a1a1a,skin:0xd4a574,
      // Gun-specific colors
      gunMetal:0x2a2a2e,gunWood:0x5a3a1a,gunBarrel:0x1a1a1e,gunAccent:0x884400},
    forms:[
      {name:"Buckshot",dmg:30,range:18,dur:0.25,aoe:false,precision:0.85,gunType:'shotgun'},
      {name:"Double Tap",dmg:20,range:25,dur:0.35,aoe:false,precision:0.9,gunType:'pistol',hits:2},
      {name:"Slug Round",dmg:55,range:40,dur:0.3,aoe:false,precision:0.95,gunType:'slug'},
      {name:"Demon Fang Burst",dmg:40,range:15,dur:0.4,aoe:true,precision:0.5,gunType:'spread'},
      {name:"Piercing Shot",dmg:45,range:50,dur:0.35,aoe:false,precision:0.97,gunType:'pierce'},
      {name:"Explosive Shell",dmg:60,range:30,dur:0.5,aoe:true,precision:0.8,gunType:'explosive'},
      {name:"Rapid Fire",dmg:12,range:22,dur:0.6,aoe:false,precision:0.8,gunType:'rapid',hits:6},
      {name:"Ricochet",dmg:35,range:35,dur:0.4,aoe:true,precision:0.7,gunType:'ricochet'},
      {name:"Blood Bullet Barrage",dmg:18,range:30,dur:0.8,aoe:true,precision:0.6,gunType:'barrage',hits:8},
      {name:"Nichirin Demon Devourer",dmg:120,range:50,dur:0.7,aoe:true,precision:0.5,gunType:'ultimate'}
    ],
    buildViewModel:buildGunArm,
    animateForms:animGun,
    specialUpdate:specialGun,
    onAttackStart:function(f,ctx){
      const pp=ctx.gp();
      if(f===5)ctx.spawnAura(pp,1.5,0.4);
      if(f===9){ctx.spawnAura(pp,2.0,0.5);ctx.spawnAura(pp,1.0,0.3);}
    }
  }
];

/* ═══════════════════════════════════════════════════════════════
   GUN VIEWMODEL BUILDER — builds arm + shotgun instead of katana
   ═══════════════════════════════════════════════════════════════ */
function buildGunArm(vmG,c){
  while(vmG.children.length)vmG.remove(vmG.children[0]);
  const arm=new THREE.Group();
  const slM=new THREE.MeshStandardMaterial({color:c.sleeve,roughness:0.7});
  const skM=new THREE.MeshStandardMaterial({color:c.skin||0xd4a574,roughness:0.6});
  const gunMetalM=new THREE.MeshStandardMaterial({color:c.gunMetal||0x2a2a2e,metalness:0.8,roughness:0.25});
  const gunBarrelM=new THREE.MeshStandardMaterial({color:c.gunBarrel||0x1a1a1e,metalness:0.9,roughness:0.15});
  const gunWoodM=new THREE.MeshStandardMaterial({color:c.gunWood||0x5a3a1a,roughness:0.7});
  const gunAccentM=new THREE.MeshStandardMaterial({color:c.gunAccent||0x884400,metalness:0.4,roughness:0.5});

  // Forearm (sleeve)
  const forearm=new THREE.Mesh(new THREE.CylinderGeometry(0.032,0.038,0.20,8),slM);
  forearm.position.y=0;arm.add(forearm);
  // Wrist
  const wrist=new THREE.Mesh(new THREE.CylinderGeometry(0.024,0.028,0.04,8),skM);
  wrist.position.y=0.12;arm.add(wrist);
  // Hand gripping gun
  const hand=new THREE.Group();hand.position.y=0.16;arm.add(hand);
  hand.add(new THREE.Mesh(new THREE.BoxGeometry(0.05,0.035,0.045),skM));
  for(let i=0;i<4;i++){const fg=new THREE.Mesh(new THREE.BoxGeometry(0.052,0.014,0.016),skM);
    fg.position.set(0,-0.008+i*0.011,0.02);hand.add(fg);}
  const th=new THREE.Mesh(new THREE.BoxGeometry(0.018,0.03,0.02),skM);
  th.position.set(-0.028,0.008,0.005);hand.add(th);

  // ── SHOTGUN ──
  const gun=new THREE.Group();hand.add(gun);

  // Receiver / action body
  const receiver=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.05,0.16),gunMetalM);
  receiver.position.set(0,0.01,0.06);gun.add(receiver);

  // Double barrel
  const barrel1=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.013,0.38,8),gunBarrelM);
  barrel1.rotation.x=Math.PI/2;barrel1.position.set(-0.01,0.025,0.28);gun.add(barrel1);
  const barrel2=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.013,0.38,8),gunBarrelM);
  barrel2.rotation.x=Math.PI/2;barrel2.position.set(0.01,0.025,0.28);gun.add(barrel2);

  // Barrel shroud / rib
  const rib=new THREE.Mesh(new THREE.BoxGeometry(0.008,0.008,0.34),gunMetalM);
  rib.position.set(0,0.04,0.26);gun.add(rib);

  // Barrel tip (muzzle)
  const muzzleRing=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.016,0.015,10),gunMetalM);
  muzzleRing.rotation.x=Math.PI/2;muzzleRing.position.set(0,0.025,0.47);gun.add(muzzleRing);

  // Forend (front grip — wood)
  const forend=new THREE.Mesh(new THREE.BoxGeometry(0.042,0.035,0.12),gunWoodM);
  forend.position.set(0,-0.01,0.14);gun.add(forend);

  // Grip
  const grip=new THREE.Mesh(new THREE.BoxGeometry(0.032,0.08,0.035),gunWoodM);
  grip.position.set(0,-0.05,-0.02);grip.rotation.x=0.25;gun.add(grip);

  // Trigger guard
  const tgOuter=new THREE.Mesh(new THREE.TorusGeometry(0.018,0.003,6,10,Math.PI),gunMetalM);
  tgOuter.position.set(0,-0.025,0.01);tgOuter.rotation.y=Math.PI/2;tgOuter.rotation.x=-0.3;gun.add(tgOuter);

  // Trigger
  const trigger=new THREE.Mesh(new THREE.BoxGeometry(0.006,0.018,0.006),gunMetalM);
  trigger.position.set(0,-0.02,0.01);gun.add(trigger);

  // Stock (wooden)
  const stock=new THREE.Mesh(new THREE.BoxGeometry(0.038,0.06,0.14),gunWoodM);
  stock.position.set(0,-0.02,-0.12);stock.rotation.x=-0.08;gun.add(stock);
  // Stock butt pad
  const buttPad=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.065,0.012),new THREE.MeshStandardMaterial({color:0x111111,roughness:0.9}));
  buttPad.position.set(0,-0.025,-0.19);gun.add(buttPad);

  // Side accent strips on receiver
  const strip1=new THREE.Mesh(new THREE.BoxGeometry(0.042,0.004,0.08),gunAccentM);
  strip1.position.set(0,0.035,0.04);gun.add(strip1);

  // Nichirin engravings glow (subtle)
  const engraveGlow=new THREE.Mesh(new THREE.BoxGeometry(0.042,0.003,0.06),
    new THREE.MeshBasicMaterial({color:c.glow,transparent:true,opacity:0.12}));
  engraveGlow.position.set(0,0.037,0.05);gun.add(engraveGlow);

  // Muzzle flash mesh (hidden by default)
  const muzzleFlash=new THREE.Mesh(new THREE.SphereGeometry(0.06,6,6),
    new THREE.MeshBasicMaterial({color:0xffaa22,transparent:true,opacity:0}));
  muzzleFlash.position.set(0,0.025,0.50);gun.add(muzzleFlash);

  // Muzzle flash light (hidden by default)
  const muzzleLight=new THREE.PointLight(0xff8800,0,8);
  muzzleLight.position.copy(muzzleFlash.position);gun.add(muzzleLight);

  // Weapon glow (used by existing systems for attack feedback)
  const wg=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.05,0.4),
    new THREE.MeshBasicMaterial({color:c.glow,transparent:true,opacity:0}));
  wg.position.set(0,0.025,0.28);gun.add(wg);

  // Position: gun held at hip/chest level, slightly right
  arm.position.set(0.18,-0.35,-0.30);arm.rotation.set(-0.3,0,-0.2);

  vmG.add(arm);vmG._arm=arm;vmG._bp=arm.position.clone();
  vmG._brx=arm.rotation.x;vmG._brz=arm.rotation.z;vmG._wg=wg;
  vmG._muzzleFlash=muzzleFlash;vmG._muzzleLight=muzzleLight;vmG._gun=gun;
}

/* ═══════════════════════════════════════════════════════════════
   GUN ANIMATIONS — recoil-based per form
   ═══════════════════════════════════════════════════════════════ */
function animGun(f,t,arm,bp,brx,brz,atk,ctx){
  const form=ctx.forms[f];
  const gType=form.gunType||'shotgun';

  // Muzzle flash control
  const vmG=arm.parent;
  const mf=vmG._muzzleFlash,ml=vmG._muzzleLight;

  if(gType==='rapid'||gType==='barrage'){
    // Rapid fire: many small recoil pulses
    const hits=form.hits||6;
    const interval=1.0/hits;
    const pulse=t%interval/interval;
    const kick=pulse<0.3?pulse/0.3:1-(pulse-0.3)/0.7;
    arm.position.set(bp.x,bp.y+kick*0.015,bp.z+kick*0.04);
    arm.rotation.x=brx-kick*0.08;arm.rotation.z=brz+kick*0.02;arm.rotation.y=0;
    // Multi-hit
    const hitIdx=Math.floor(t*hits);
    if(!atk._lastHit)atk._lastHit=-1;
    if(hitIdx>atk._lastHit&&hitIdx<hits){atk._lastHit=hitIdx;ctx.checkHits(f,hitIdx);}
    // Flash on each pulse start
    if(mf){mf.material.opacity=kick>0.5?0.8:0;if(ml)ml.intensity=kick>0.5?4:0;}
  }else if(gType==='pistol'){
    // Double tap: two distinct kicks
    const hits=form.hits||2;
    const interval=1.0/hits;
    const pulse=t%interval/interval;
    const kick=pulse<0.2?pulse/0.2:Math.max(0,1-(pulse-0.2)/0.5);
    arm.position.set(bp.x-kick*0.01,bp.y+kick*0.01,bp.z+kick*0.05);
    arm.rotation.x=brx-kick*0.12;arm.rotation.z=brz;arm.rotation.y=kick*0.03;
    const hitIdx=Math.floor(t*hits);
    if(!atk._lastHit)atk._lastHit=-1;
    if(hitIdx>atk._lastHit&&hitIdx<hits){atk._lastHit=hitIdx;ctx.checkHits(f,hitIdx);}
    if(mf){mf.material.opacity=kick>0.6?0.9:0;if(ml)ml.intensity=kick>0.6?5:0;}
  }else if(gType==='slug'||gType==='pierce'){
    // Single heavy shot with big recoil
    if(t<0.15){const e=t/0.15;
      arm.position.set(bp.x,bp.y+e*0.02,bp.z+e*0.08);
      arm.rotation.x=brx-e*0.2;arm.rotation.z=brz+e*0.03;arm.rotation.y=-e*0.04;
      if(mf){mf.material.opacity=0.95;mf.scale.setScalar(1.3);if(ml)ml.intensity=6;}
      if(!atk.hitDone&&e>0.5){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.15)/0.85,e=1-Math.pow(1-r,3);
      arm.position.set(bp.x,bp.y+0.02*(1-e),bp.z+0.08*(1-e));
      arm.rotation.x=brx-0.2*(1-e);arm.rotation.z=brz+0.03*(1-e);arm.rotation.y=-0.04*(1-e);
      if(mf){mf.material.opacity=Math.max(0,0.6-r*2);mf.scale.setScalar(1);if(ml)ml.intensity=Math.max(0,4-r*8);}
    }
  }else if(gType==='spread'){
    // Wide spread shot — gun lifts and kicks
    if(t<0.2){const e=t/0.2;
      arm.position.set(bp.x-e*0.03,bp.y+e*0.03,bp.z+e*0.07);
      arm.rotation.x=brx-e*0.18;arm.rotation.z=brz-e*0.08;arm.rotation.y=e*0.05;
      if(mf){mf.material.opacity=0.95;mf.scale.setScalar(1.8);if(ml)ml.intensity=7;}
      if(!atk.hitDone&&e>0.6){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.2)/0.8,e=r*r*(3-2*r);
      arm.position.set(bp.x-0.03*(1-e),bp.y+0.03*(1-e),bp.z+0.07*(1-e));
      arm.rotation.x=brx-0.18*(1-e);arm.rotation.z=brz-0.08*(1-e);arm.rotation.y=0.05*(1-e);
      if(mf){mf.material.opacity=Math.max(0,0.5-r*1.5);mf.scale.setScalar(1);if(ml)ml.intensity=Math.max(0,3-r*6);}
    }
  }else if(gType==='explosive'){
    // Explosive shell — heavy kick + screen shake
    if(t<0.12){const e=t/0.12;
      arm.position.set(bp.x,bp.y+e*0.04,bp.z+e*0.1);
      arm.rotation.x=brx-e*0.25;arm.rotation.z=brz+e*0.05;arm.rotation.y=0;
      if(mf){mf.material.opacity=1.0;mf.scale.setScalar(2.0);if(ml)ml.intensity=8;}
      if(!atk.hitDone&&e>0.5){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.12)/0.88,e=1-Math.pow(1-r,2);
      arm.position.set(bp.x,bp.y+0.04*(1-e),bp.z+0.1*(1-e));
      arm.rotation.x=brx-0.25*(1-e);arm.rotation.z=brz+0.05*(1-e);arm.rotation.y=0;
      if(mf){mf.material.opacity=Math.max(0,0.8-r*2);mf.scale.setScalar(1);if(ml)ml.intensity=Math.max(0,5-r*10);}
    }
  }else if(gType==='ultimate'){
    // Nichirin Demon Devourer — massive channeled blast
    if(t<0.1){const e=t/0.1; // Charge up
      arm.position.set(bp.x,bp.y-e*0.02,bp.z-e*0.03);
      arm.rotation.x=brx+e*0.05;arm.rotation.z=brz;arm.rotation.y=0;
      if(mf){mf.material.opacity=e*0.5;mf.scale.setScalar(0.5+e);
        mf.material.color.setHex(0xff2200);if(ml){ml.intensity=e*3;ml.color.setHex(0xff4400);}}
    }else if(t<0.25){const e=(t-0.1)/0.15; // Fire
      arm.position.set(bp.x,bp.y-0.02+e*0.06,bp.z-0.03+e*0.15);
      arm.rotation.x=brx+0.05-e*0.35;arm.rotation.z=brz+e*0.06;arm.rotation.y=-e*0.05;
      if(mf){mf.material.opacity=1.0;mf.scale.setScalar(2.5);
        mf.material.color.setHex(0xff4400);if(ml){ml.intensity=10;ml.color.setHex(0xff6600);}}
      if(!atk.hitDone&&e>0.5){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.25)/0.75,e=1-Math.pow(1-r,3); // Recover
      arm.position.set(bp.x,bp.y+0.04*(1-e),bp.z+0.12*(1-e));
      arm.rotation.x=brx-0.30*(1-e);arm.rotation.z=brz+0.06*(1-e);arm.rotation.y=-0.05*(1-e);
      if(mf){mf.material.opacity=Math.max(0,0.9-r*2);mf.scale.setScalar(1);
        mf.material.color.setHex(0xffaa22);if(ml){ml.intensity=Math.max(0,6-r*12);ml.color.setHex(0xff8800);}}
    }
    // Spawn VFX throughout
    if(t>0.1&&Math.random()<0.7){
      const pp=ctx.gp(),dir=ctx.gd();
      ctx.spawnBurst(pp.add(dir.multiplyScalar(2)),3,2,0.3);
    }
  }else if(gType==='ricochet'){
    // Ricochet — single shot that "bounces"
    if(t<0.15){const e=t/0.15;
      arm.position.set(bp.x+e*0.01,bp.y+e*0.015,bp.z+e*0.06);
      arm.rotation.x=brx-e*0.14;arm.rotation.z=brz;arm.rotation.y=e*0.02;
      if(mf){mf.material.opacity=0.9;if(ml)ml.intensity=5;}
      if(!atk.hitDone&&e>0.6){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.15)/0.85,e=r*r*(3-2*r);
      arm.position.set(bp.x+0.01*(1-e),bp.y+0.015*(1-e),bp.z+0.06*(1-e));
      arm.rotation.x=brx-0.14*(1-e);arm.rotation.z=brz;arm.rotation.y=0.02*(1-e);
      if(mf){mf.material.opacity=Math.max(0,0.5-r*1.5);if(ml)ml.intensity=Math.max(0,3-r*6);}
    }
  }else{
    // Default shotgun blast
    if(t<0.15){const e=t/0.15;
      arm.position.set(bp.x,bp.y+e*0.025,bp.z+e*0.07);
      arm.rotation.x=brx-e*0.16;arm.rotation.z=brz+e*0.04;arm.rotation.y=0;
      if(mf){mf.material.opacity=0.95;mf.scale.setScalar(1.5);if(ml)ml.intensity=6;}
      if(!atk.hitDone&&e>0.5){ctx.checkHits(f,0);atk.hitDone=true;}
    }else{const r=(t-0.15)/0.85,e=1-Math.pow(1-r,3);
      arm.position.set(bp.x,bp.y+0.025*(1-e),bp.z+0.07*(1-e));
      arm.rotation.x=brx-0.16*(1-e);arm.rotation.z=brz+0.04*(1-e);arm.rotation.y=0;
      if(mf){mf.material.opacity=Math.max(0,0.6-r*2);mf.scale.setScalar(1);if(ml)ml.intensity=Math.max(0,4-r*8);}
    }
  }
}

/* ── Gun special update — muzzle flash VFX spawning ── */
function specialGun(dt,ctx){
  const atk=ctx.atkAnim;if(!atk.active)return;
  const t=1-atk.time/atk.dur;
  const form=ctx.forms[atk.form];
  // Spawn muzzle fire particles during early frames
  if(t<0.3&&Math.random()<0.4){
    const pp=ctx.gp(),dir=ctx.gd();
    const muzzlePos=pp.add(dir.multiplyScalar(1.2)).add(new THREE.Vector3(0,0.3,0));
    const sparkVel=dir.clone().multiplyScalar(8+Math.random()*6).add(
      new THREE.Vector3((Math.random()-0.5)*3,Math.random()*2,(Math.random()-0.5)*3));
    ctx.spawnVFX(muzzlePos,sparkVel,0.1+Math.random()*0.08,0.015+Math.random()*0.01);
  }
  // Spawn bullet tracer at shot moment
  if(!atk._tracerSpawned&&t>0.08&&t<0.3){
    atk._tracerSpawned=true;
    if(typeof spawnBulletTracer==='function'){
      const pp2=ctx.gp(),dir2=ctx.gd();
      spawnBulletTracer(pp2.add(dir2.multiplyScalar(1)),dir2,form.range||30);
    }
  }
}
