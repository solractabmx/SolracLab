import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { TransformControls } from "three/addons/controls/TransformControls.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const host=document.getElementById("viewport"),status=document.getElementById("status");
const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b1220);
const camera=new THREE.PerspectiveCamera(50,1,.1,1000);camera.position.set(5,4,7);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
const orbit=new OrbitControls(camera,renderer.domElement);orbit.enableDamping=true;
const transform=new TransformControls(camera,renderer.domElement);scene.add(transform.getHelper());
transform.addEventListener("dragging-changed",e=>orbit.enabled=!e.value);
scene.add(new THREE.HemisphereLight(0xffffff,0x33445e,2));
const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(5,8,6);scene.add(key);
const grid=new THREE.GridHelper(20,20,0x39506f,0x26364e);scene.add(grid);
const objects=[];let selected=null;let serial=0;
const materials=()=>new THREE.MeshStandardMaterial({color:0x65a5ff,roughness:.58,metalness:.08});
function resize(){const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/Math.max(h,1);camera.updateProjectionMatrix();renderer.setSize(w,h,false)}
new ResizeObserver(resize).observe(host);resize();
function geometry(type){switch(type){case"sphere":return new THREE.SphereGeometry(.8,40,28);case"cylinder":return new THREE.CylinderGeometry(.65,.65,1.5,40);case"cone":return new THREE.ConeGeometry(.8,1.6,40);case"torus":return new THREE.TorusGeometry(.65,.22,18,64);default:return new THREE.BoxGeometry(1.3,1.3,1.3)}}
function addObject(type="box",name){const mesh=new THREE.Mesh(geometry(type),materials());mesh.name=name||type[0].toUpperCase()+type.slice(1)+" "+(++serial);mesh.position.y=.7;mesh.castShadow=true;mesh.userData.solracPrimitive=type;scene.add(mesh);objects.push(mesh);select(mesh);refreshList();status.textContent="Objeto creado";return mesh}
function select(obj){selected=obj||null;transform.detach();if(selected)transform.attach(selected);refreshList();refreshInspector()}
function refreshList(){const el=document.getElementById("objectList");el.innerHTML=objects.length?objects.map((o,i)=>'<button class="object-item '+(o===selected?"active":"")+'" data-index="'+i+'">'+escapeHtml(o.name)+'</button>').join(""):'<span class="hint">Sin objetos</span>';el.querySelectorAll("button").forEach(b=>b.onclick=()=>select(objects[Number(b.dataset.index)]))}
function escapeHtml(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function refreshInspector(){const el=document.getElementById("inspector");if(!selected){el.innerHTML='<span class="hint">Ningún objeto seleccionado</span>';return}const p=selected.position,r=selected.rotation,s=selected.scale;el.innerHTML='<strong>'+escapeHtml(selected.name)+'</strong>'+["X","Y","Z"].map((axis,i)=>'<label>Posición '+axis+'<input type="number" step=".1" data-pos="'+i+'" value="'+p.getComponent(i).toFixed(2)+'"></label>').join("")+["X","Y","Z"].map((axis,i)=>'<label>Escala '+axis+'<input type="number" step=".1" min=".01" data-scale="'+i+'" value="'+s.getComponent(i).toFixed(2)+'"></label>').join("");el.querySelectorAll("[data-pos]").forEach(input=>input.onchange=()=>{p.setComponent(+input.dataset.pos,Number(input.value)||0)});el.querySelectorAll("[data-scale]").forEach(input=>input.onchange=()=>{s.setComponent(+input.dataset.scale,Math.max(.01,Number(input.value)||1))})}
document.querySelectorAll("[data-shape]").forEach(b=>b.onclick=()=>addObject(b.dataset.shape));
document.getElementById("moveBtn").onclick=()=>setMode("translate");document.getElementById("rotateBtn").onclick=()=>setMode("rotate");document.getElementById("scaleBtn").onclick=()=>setMode("scale");
function setMode(mode){transform.setMode(mode);document.querySelectorAll(".toolbar button").forEach(b=>b.classList.toggle("selected",b.id===({translate:"moveBtn",rotate:"rotateBtn",scale:"scaleBtn"}[mode])))}
document.getElementById("deleteBtn").onclick=()=>{if(!selected)return;scene.remove(selected);objects.splice(objects.indexOf(selected),1);selected=null;select(null);status.textContent="Objeto eliminado"};
document.getElementById("resetBtn").onclick=()=>{camera.position.set(5,4,7);orbit.target.set(0,0,0);orbit.update()};
document.getElementById("applyColor").onclick=()=>{if(!selected)return;selected.material.color.set(document.getElementById("colorInput").value);status.textContent="Material actualizado"};
document.getElementById("generateBtn").onclick=()=>{const prompt=document.getElementById("prompt").value.toLowerCase();let type="box";if(/esfera|bola|pelota/.test(prompt))type="sphere";else if(/cilindro|tubo/.test(prompt))type="cylinder";else if(/cono/.test(prompt))type="cone";else if(/toro|dona|donut/.test(prompt))type="torus";const mesh=addObject(type,"IA local · "+type);const colors={rojo:"#e65b64",azul:"#438cff",verde:"#43c89a",amarillo:"#f3c75b",morado:"#a77bff",negro:"#202632",blanco:"#f1f4fa",naranja:"#f08c45"};for(const [word,color] of Object.entries(colors))if(prompt.includes(word)){mesh.material.color.set(color);document.getElementById("colorInput").value=color;break}status.textContent="Generación procedural local completada"};
document.getElementById("exportBtn").onclick=async()=>{try{status.textContent="Preparando GLB…";const exporter=new GLTFExporter();const exportRoot=new THREE.Group();objects.forEach(object=>exportRoot.add(object.clone(true)));const blob=await new Promise((resolve,reject)=>exporter.parse(exportRoot,result=>resolve(new Blob([result],{type:"model/gltf-binary"})),reject,{binary:true,onlyVisible:true}));const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="solraclab-model.glb";a.click();URL.revokeObjectURL(url);status.textContent="GLB exportado"}catch(e){console.error(e);status.textContent="Error al exportar GLB"}};
document.getElementById("importInput").onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const url=URL.createObjectURL(file);new GLTFLoader().load(url,gltf=>{const root=gltf.scene;root.name=file.name;scene.add(root);objects.push(root);select(root);URL.revokeObjectURL(url);status.textContent="Modelo importado"},undefined,err=>{console.error(err);status.textContent="No se pudo importar"});}catch(err){console.error(err);status.textContent="Error de importación"}e.target.value=""};
renderer.domElement.addEventListener("pointerdown",event=>{const rect=renderer.domElement.getBoundingClientRect(),mouse=new THREE.Vector2((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1),ray=new THREE.Raycaster();ray.setFromCamera(mouse,camera);const hits=ray.intersectObjects(objects,true);if(hits.length){let obj=hits[0].object;while(obj.parent&&!objects.includes(obj))obj=obj.parent;select(obj)}});
function animate(){requestAnimationFrame(animate);orbit.update();renderer.render(scene,camera)}animate();addObject("box","Cubo inicial");
