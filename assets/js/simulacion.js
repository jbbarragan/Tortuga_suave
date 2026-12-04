(() => {
  const DURATION = [1, 5], TOTAL = 6;
  let startup = true, startupTime = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let running = !reduce, t = 0, last = performance.now(), scene, camera, renderer, controls, shell;
  const fins=[], channels=[], servoArms=[];
  const $=id=>document.getElementById(id);
  $('rows').innerHTML=Array.from({length:4},(_,i)=>`<tr><td>A${i+1} / S${i+1}</td><td class="central"></td><td class="lateral"></td><td>Sin uso</td></tr>`).join('');
  function phase(){return startup ? 2 : (t < DURATION[0] ? 0 : 1);}
  function updateUI(){
    const p=phase(), text=p===2?'Espera / descarga':p===0?'Inflado':'Descarga';
    $('phase').textContent=p===2?'Espera inicial':p===0?'Inflado':'Cierre / descarga';
    $('command').textContent=p===0?'0° · 500 µs · bomba activa':'90° · 1500 µs · bomba activa';
    $('time').textContent=startup ? `Arranque: ${startupTime.toFixed(2)} / 5.00 s` : `${t.toFixed(2)} / ${TOTAL.toFixed(2)} s`;
    $('cursor').style.left=`${t/TOTAL*100}%`;
    document.querySelectorAll('.central,.lateral').forEach(c=>{c.textContent=text;c.style.color=p===0?'#526f30':'#61706a';});
    $('play').textContent=running?'Pausar':'Continuar';
  }
  $('play').onclick=()=>{running=!running;last=performance.now();updateUI();};
  $('step').onclick=()=>{running=false;t=phase()===0?DURATION[0]:0;startup=false;updateUI();};
  $('reset').onclick=()=>{t=0;startup=true;startupTime=0;running=!reduce;last=performance.now();updateUI();};
  $('shell').onchange=e=>{if(shell){shell.material.opacity=e.target.checked?.16:1;shell.material.depthWrite=!e.target.checked;}};
  // A single phase and deformation value is applied to ALL four fins.
  window.turtleState=()=>({time:t,phase:phase(),running,servos:4,pwmChannels:1,valves:8,pumpOn:true,startup,startupTime,servoAngle:phase()===0?0:90,aletas:Array.from({length:4},()=>({phase:phase(),central:true,lateral:true,third:false}))});
  function mesh(geometry,color){return new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:.8}));}
  function tube(points,color,radius=.025){
    const m=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),32,radius,7,false),color);scene.add(m);return m;
  }
  function ellipsoid(x,y,z,sx,sy,sz,color){const o=mesh(new THREE.SphereGeometry(1,40,24),color);o.position.set(x,y,z);o.scale.set(sx,sy,sz);scene.add(o);return o;}
  try {
    scene=new THREE.Scene();scene.background=new THREE.Color('#e4e9dd');
    camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(6,8,9);
    renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputEncoding=THREE.sRGBEncoding;
    $('stage').appendChild(renderer.domElement);
    controls=new THREE.OrbitControls(camera,renderer.domElement);controls.target.set(-.7,0,0);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=5;controls.maxDistance=20;controls.maxPolarAngle=Math.PI*.49;
    scene.add(new THREE.HemisphereLight(0xffffff,0x67745c,1.1));const light=new THREE.DirectionalLight(0xffffff,1.1);light.position.set(2,7,4);scene.add(light);
    shell=ellipsoid(0,.25,0,1.12,.62,1.6,0x486446);shell.material.transparent=true;
    ellipsoid(0,-.12,0,1.12,.21,1.6,0x9caa82);
    ellipsoid(0,.1,-1.82,.35,.25,.46,0x93a47a);
    ellipsoid(-.22,.23,-2.08,.055,.055,.055,0x203729);ellipsoid(.22,.23,-2.08,.055,.055,.055,0x203729);
    ellipsoid(0,-.03,1.64,.13,.12,.3,0x93a47a);
    // Scute-like arcs across the shell, retained when shell becomes transparent.
    for(const z of [-.85,0,.85]){
      const pts=[];for(let i=0;i<=30;i++){const x=-.9+i*.06;const inside=Math.max(0,1-x*x/1.12**2-z*z/1.6**2);pts.push([x,.26+.63*Math.sqrt(inside),z]);}tube(pts,0xa5b18b,.012);
    }
    tube([[0,.56,-1.4],[0,.84,-.6],[0,.89,0],[0,.84,.6],[0,.56,1.4]],0xa5b18b,.012);
    for(let i=0;i<4;i++){
      const side=i%2===0?-1:1, front=i<2, z=front?-.8:.92;
      const pivot=new THREE.Group();pivot.position.set(side*.88,-.07,z);pivot.scale.x=side;scene.add(pivot);
      const shape=new THREE.Shape();shape.moveTo(0,-.23);shape.bezierCurveTo(.6,-.55,1.5,-.2,1.95,.7);shape.bezierCurveTo(1.1,.8,.4,.45,0,.23);shape.closePath();
      const geom=new THREE.ExtrudeGeometry(shape,{depth:.085,bevelEnabled:true,bevelSize:.035,bevelThickness:.03,bevelSegments:3,steps:1});geom.rotateX(-Math.PI/2);
      const fin=mesh(geom,0xb6c39c);pivot.add(fin);fins.push({pivot,side});
      for(let j=0;j<3;j++){
        const points=[[.12,.13,-.13+j*.13],[.65,.15,-.08+j*.13],[1.25,.12,-.28+j*.1],[1.65,.09,-.5+j*.09]].map(p=>new THREE.Vector3(...p));
        const ch=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),20,.027,6,false),j===2?0x7f8b7b:0xc5a25a);pivot.add(ch);if(j<2)channels.push(ch);
      }
      const servo=mesh(new THREE.BoxGeometry(.28,.22,.3),0x364e50);servo.position.set(side*.75,.25,z);scene.add(servo);
      // Two valve bodies per servo: four pairs / eight valves in total.
      for(let v=0;v<2;v++){
        const valve=mesh(new THREE.BoxGeometry(.15,.12,.16),v===0?0x6a8b77:0x867b66);
        valve.position.set(side*(.51+v*.31),.12,z+.30);scene.add(valve);
      }
      const horn=mesh(new THREE.BoxGeometry(.32,.035,.055),0xdfcf9d);horn.position.set(side*.75,.38,z);scene.add(horn);servoArms.push(horn);
      tube([[0,.03,1.25],[0,.02,z],[side*.75,.08,z]],0x768d75,.025);
      tube([[.12,.01,1.25],[.12,.01,z+.12],[side*.75,.13,z+.12]],0xb28c50,.012);
    }
    // The ONLY incoming hose and cable end at the rear of the body.
    const box=mesh(new THREE.BoxGeometry(1,.45,.85),0x506353);box.position.set(-3.8,.03,1.8);scene.add(box);
    const board=mesh(new THREE.BoxGeometry(.48,.04,.4),0xaab78d);board.position.set(-3.8,.28,1.8);scene.add(board);
    tube([[-3.3,.13,1.65],[-2.5,-.2,2.45],[-1.4,-.18,2.2],[0,.03,1.25]],0x738e7a,.045);
    tube([[-3.3,.13,2],[-2.5,-.2,2.75],[-1.2,-.15,2.5],[.12,.01,1.25]],0xb28c50,.025);
    const grid=new THREE.GridHelper(14,28,0xcbd4c2,0xd5dccd);grid.position.y=-.7;scene.add(grid);
    function resize(){const w=$('stage').clientWidth,h=$('stage').clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}
    new ResizeObserver(resize).observe($('stage'));resize();
  }catch(e){$('fallback').hidden=false;console.warn('Vista 3D no disponible:',e.message);}
  function frame(now){
    const dt=Math.min((now-last)/1000,.1);last=now;if(running&&!document.hidden){
      if(startup){startupTime+=dt;if(startupTime>=5){startup=false;t=startupTime-5;}}
      else t=(t+dt)%TOTAL;
    }
    const p=phase();const u=p===0?t/DURATION[0]:(t-DURATION[0])/DURATION[1];const smooth=u*u*(3-2*u);const q=p===2?0:p===0?smooth:1-smooth;
    for(const f of fins)f.pivot.rotation.z=f.side*(-.05-.5*q);
    for(const ch of channels)ch.material.color.setHex(p===0?0xc5a25a:0x7f9d8a);
    servoArms.forEach(h=>h.rotation.y=p===0?0:Math.PI/2);
    updateUI();if(renderer&&scene&&camera){controls.update();renderer.render(scene,camera);}requestAnimationFrame(frame);
  }
  updateUI();requestAnimationFrame(frame);
})();
