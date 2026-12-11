import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { ThreeEvent } from '@react-three/fiber';
import { Point, PointMap, get_point } from '../data/data';

type DataMapParams = {
  map: PointMap;
  items: string[];
  item_click?: (id: string | null) => void;
};

export default function DataMap({ map, items, item_click }: DataMapParams) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = new THREE.Object3D();

  useEffect(() => {
    if (!meshRef.current) return;

    items.forEach((item: string, index: number) => {
      if (!meshRef.current) return;

      const point = get_point(map, item);
      const x = (index % 20) * 1.2;
      const z = Math.floor(index / 20) * 1.2;

      dummy.position.set(x, 0, z);
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(index, dummy.matrix);

      if (point) {
        // TODO
        const colour = new THREE.Color();
        const [r, g, b, ..._] = point.style?.colours?.primary ?? [];

        colour.setRGB(r, g, b);
        meshRef.current.setColorAt(index, colour);
      }
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [items]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, items.length]}
      onClick={(event: ThreeEvent<MouseEvent>) => {
        event.stopPropagation();
        const index: number | undefined = event.instanceId;

        if (index != undefined) {
          const item: string = items[index];
          item_click?.(item);
        } else {
          item_click?.(null);
        }
      }}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="red" />
    </instancedMesh>
  );
}
