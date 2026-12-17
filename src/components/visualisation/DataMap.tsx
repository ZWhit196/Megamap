import { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { ThreeEvent } from '@react-three/fiber';
import { PointMap, get_point } from '../data/data';

type DataMapParams = {
  map: PointMap;
  items: string[];
  itemClick?: (id: string | null) => void;
  glowIntensity?: number;
};

export default function DataMap({
  map,
  items,
  itemClick,
  glowIntensity = 0.1,
}: DataMapParams) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  // Geometry with glow colours
  const geometry = useMemo(() => {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const glows = new Float32Array(items.length * 3);

    items.forEach((item, i) => {
      const point = get_point(map, item);
      const colour = new THREE.Color(
        point?.style?.colours?.secondary ?? point?.style?.colours?.primary ?? ''
      );

      glows[i * 3] = colour.r;
      glows[i * 3 + 1] = colour.g;
      glows[i * 3 + 2] = colour.b;
    });

    geo.setAttribute(
      'attrGlowColour',
      new THREE.InstancedBufferAttribute(glows, 3)
    );
    return geo;
  }, [items, map]);

  // Material applying glowness
  const material = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.4,
      metalness: 0.1,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uniformGlowIntensity = {
        value: glowIntensity,
      };
      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `#include <common>
        
        attribute vec3 attrGlowColour;
        varying vec3 vGlowColour;`
      );
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        
        vGlowColour = attrGlowColour;`
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <common>',
        `#include <common>
        
        varying vec3 vGlowColour;
        uniform float uniformGlowIntensity;`
      );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        
        totalEmissiveRadiance += vGlowColour * uniformGlowIntensity;`
      );
    };
    mat.customProgramCacheKey = () => 'instance-glow';
    return mat;
  }, [glowIntensity]);

  useEffect(() => {
    if (!meshRef.current) return;

    const dummy = new THREE.Object3D();

    items.forEach((item: string, index: number) => {
      if (!meshRef.current) return;

      const point = get_point(map, item);
      const x = (index % 20) * 1.2;
      const z = Math.floor(index / 20) * 1.2;

      dummy.position.set(x, 0, z);
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(index, dummy.matrix);

      if (point) {
        const primary = point.style?.colours?.primary ?? '';

        meshRef.current.setColorAt(index, new THREE.Color(primary));
      }
    });

    meshRef.current.instanceMatrix.needsUpdate = true;

    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [items, map]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, items.length]}
      onClick={(event: ThreeEvent<MouseEvent>) => {
        event.stopPropagation();
        const index: number | undefined = event.instanceId;

        if (index != undefined) {
          const item: string = items[index];
          itemClick?.(item);
        } else {
          itemClick?.(null);
        }
      }}
    ></instancedMesh>
  );
}
