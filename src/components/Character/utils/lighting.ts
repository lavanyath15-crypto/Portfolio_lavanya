import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

export type LitMesh = THREE.Mesh<
  THREE.BufferGeometry,
  THREE.MeshStandardMaterial
>;

const setLighting = (scene: THREE.Scene) => {
  // Natural daylight directional light instead of purple
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(2, 4, 3);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 1024;
  directionalLight.shadow.mapSize.height = 1024;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  // Soft warm ambient fill light
  const ambientLight = new THREE.AmbientLight(0xfff7ed, 0);
  scene.add(ambientLight);

  // Warm key light on face
  const keyLight = new THREE.DirectionalLight(0xffeedd, 0);
  keyLight.position.set(-1, 3, 5);
  scene.add(keyLight);

  // Vibrant cyan point light accent instead of purple
  const pointLight = new THREE.PointLight(0x00f0ff, 0, 100, 2);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = true;
  scene.add(pointLight);

  new RGBELoader()
    .setPath("/models/")
    .load("char_enviorment.hdr", function (texture) {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentIntensity = 0;
      scene.environmentRotation.set(5.76, 85.85, 1);
    });

  function setPointLight(screenLight: LitMesh | null) {
    if (screenLight && screenLight.material.opacity > 0.9) {
      pointLight.intensity = screenLight.material.emissiveIntensity * 20;
    } else {
      pointLight.intensity = 0;
    }
  }

  const duration = 2;
  const ease = "power2.inOut";
  function turnOnLights() {
    gsap.to(scene, {
      environmentIntensity: 0.8,
      duration: duration,
      ease: ease,
    });
    gsap.to(directionalLight, {
      intensity: 1.3,
      duration: duration,
      ease: ease,
    });
    gsap.to(ambientLight, {
      intensity: 0.65,
      duration: duration,
      ease: ease,
    });
    gsap.to(keyLight, {
      intensity: 1.1,
      duration: duration,
      ease: ease,
    });
    gsap.to(".character-rim", {
      y: "-60%",
      opacity: 1,
      delay: 0.2,
      duration: 2,
    });
  }

  return { setPointLight, turnOnLights };
};

export default setLighting;
