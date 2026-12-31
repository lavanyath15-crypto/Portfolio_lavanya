import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF> => {
    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc",
        "Character3D#@"
      );
      const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));
      const gltf = await loader.loadAsync(blobUrl);
      URL.revokeObjectURL(blobUrl);
      const character: THREE.Object3D = gltf.scene;

      // Decouple materials and add vivid colors to the character
      // (GLTFLoader strips dots from node names: "BODY.SHIRT" -> "BODYSHIRT")
      character.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          mesh.frustumCulled = true;

          if (mesh.material) {
            const mat = (
              mesh.material as THREE.MeshStandardMaterial
            ).clone();

            if (
              child.name === "Plane007" ||
              child.name === "Ear001" ||
              child.name === "Neck" ||
              child.name === "Hand"
            ) {
              // Warm, natural, healthy skin tone
              mat.color = new THREE.Color("#e6b291");
              mat.roughness = 0.52;
              mat.metalness = 0.02;
            } else if (child.name === "BODYSHIRT") {
              // Vibrant modern tech cyan-blue tee
              mat.color = new THREE.Color("#0284c7");
              mat.roughness = 0.6;
              mat.metalness = 0.05;
            } else if (child.name === "Pant") {
              // Stylish deep navy denim pants
              mat.color = new THREE.Color("#1e293b");
              mat.roughness = 0.75;
              mat.metalness = 0.08;
            } else if (child.name === "Shoe") {
              // Charcoal sneakers
              mat.color = new THREE.Color("#0f172a");
              mat.roughness = 0.55;
            } else if (child.name === "Sole") {
              // Crisp white sneaker soles
              mat.color = new THREE.Color("#f8fafc");
              mat.roughness = 0.35;
            } else if (child.name === "hair") {
              // Natural dark hair
              mat.color = new THREE.Color("#181519");
              mat.roughness = 0.35;
              mat.metalness = 0.1;
            } else if (child.name === "Eyebrow") {
              mat.color = new THREE.Color("#181519");
              mat.roughness = 0.4;
            } else if (
              child.name === "Cube002" ||
              child.name === "Keyboard"
            ) {
              // Sleek slate metallic desk accessories
              mat.color = new THREE.Color("#334155");
              mat.roughness = 0.3;
              mat.metalness = 0.7;
            }

            mesh.material = mat;
          }
        }
      });

      await renderer.compileAsync(character, camera, scene);
      setCharTimeline(character, camera);
      setAllTimeline();
      character.getObjectByName("footR")!.position.y = 3.36;
      character.getObjectByName("footL")!.position.y = 3.36;
      dracoLoader.dispose();
      return gltf;
    } catch (error) {
      console.error("Error loading the character:", error);
      throw error;
    }
  };

  return { loadCharacter };
};

export default setCharacter;
