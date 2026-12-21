import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9ac8df);
scene.fog = new THREE.Fog(0x9ac8df, 25, 90);

const camera = new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,150);
camera.position.set(0,7,11);

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth,innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff,0x52606a,2));
const sun = new THREE.DirectionalLight(0xffffff,2);
sun.position.set(5,12,5);
scene.add(sun);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({color:0x527b45}));
ground.rotation.x=-Math.PI/2;
scene.add(ground);

const grid = new THREE.GridHelper(100,50,0x263c27,0x78916b);
grid.position.y=.02;
scene.add(grid);

function fighter(color,x,z){
 const group=new THREE.Group();
 const body=new THREE.Mesh(new THREE.CapsuleGeometry(.45,.9,4,8),new THREE.MeshStandardMaterial({color}));
 body.position.y=1.15;
 group.add(body);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.3,12,12),new THREE.MeshStandardMaterial({color:0xe2b58e}));
 head.position.y=2;
 group.add(head);
 group.position.set(x,0,z);
 scene.add(group);
 return group;
}

const player=fighter(0x1976d2,0,3);
const bots=[fighter(0xb72c26,-7,-9),fighter(0xb72c26,7,-12),fighter(0xb72c26,0,-19)];

for(let i=0;i<18;i++){
 const b=new THREE.Mesh(new THREE.BoxGeometry(2,2,2),new THREE.MeshStandardMaterial({color:0x82745a}));
 b.position.set(Math.sin(i*8)*18,1,Math.cos(i*8)*18);
 scene.add(b);
}

let moving={};
['left','right','forward','back'].forEach(k=>{
 const el=document.getElementById(k);
 el.addEventListener('pointerdown',e=>{e.preventDefault();moving[k]=true});
 ['pointerup','pointercancel','pointerleave'].forEach(ev=>el.addEventListener(ev,()=>moving[k]=false));
});

document.getElementById('fire').onclick=()=>{
 bots.forEach(b=>{
  if(player.position.distanceTo(b.position)<12){
   b.position.x+=Math.random()*5-2.5;
   b.position.z-=2;
  }
 });
};

function animate(){
 requestAnimationFrame(animate);
 const speed=.13;
 if(moving.left)player.position.x-=speed;
 if(moving.right)player.position.x+=speed;
 if(moving.forward)player.position.z-=speed;
 if(moving.back)player.position.z+=speed;
 player.position.x=THREE.MathUtils.clamp(player.position.x,-35,35);
 player.position.z=THREE.MathUtils.clamp(player.position.z,-35,35);
 camera.position.lerp(new THREE.Vector3(player.position.x,player.position.y+7,player.position.z+11),.08);
 camera.lookAt(player.position.x,1,player.position.z);
 bots.forEach(b=>{b.rotation.y=Math.atan2(player.position.x-b.position.x,player.position.z-b.position.z)});
 renderer.render(scene,camera);
}
animate();

addEventListener('resize',()=>{
 camera.aspect=innerWidth/innerHeight;
 camera.updateProjectionMatrix();
 renderer.setSize(innerWidth,innerHeight);
});
