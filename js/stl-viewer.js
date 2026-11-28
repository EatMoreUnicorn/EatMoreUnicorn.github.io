/* Interactive STL viewer (three.js from the jsDelivr CDN, mapped in index.html).
 * Loaded on demand by main.js when a project with a "model" field is opened.
 * Note: browsers block this on file:// pages, so it only runs on the live
 * site or a local server (python -m http.server). main.js shows the photo instead. */
import * as THREE from "three";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export function showSTL(container, url, color) {
  return new Promise(function (resolve, reject) {
    new STLLoader().load(url, function (geometry) {
      var w = container.clientWidth, h = container.clientHeight;
      var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);

      var scene = new THREE.Scene();
      scene.add(new THREE.HemisphereLight(0xffffff, 0x666677, 1.6));
      var sun = new THREE.DirectionalLight(0xffffff, 1.8);
      sun.position.set(3, 5, 4);
      scene.add(sun);

      geometry.computeVertexNormals();
      geometry.center();
      var mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: color || 0xf2c94c, roughness: 0.6, flatShading: true }));
      // This model is Y-up already. For a Z-up STL, add: mesh.rotation.x = -Math.PI / 2;
      scene.add(mesh);

      var size = new THREE.Box3().setFromObject(mesh).getSize(new THREE.Vector3()).length();
      var camera = new THREE.PerspectiveCamera(40, w / h, size / 100, size * 10);
      camera.position.set(size * 0.65, size * 0.55, size * 0.9);

      var controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.2;
      renderer.domElement.addEventListener("pointerdown", function () { controls.autoRotate = false; });

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      var raf;
      (function loop() {
        raf = requestAnimationFrame(loop);
        controls.update();
        renderer.render(scene, camera);
      })();

      resolve(function dispose() {
        cancelAnimationFrame(raf);
        controls.dispose();
        geometry.dispose();
        renderer.dispose();
      });
    }, undefined, reject);
  });
}
