import { EffectComposer, Bloom } from '@react-three/postprocessing';

type EffectsParams = {
  intensity?: number;
  radius?: number;
  threshold?: number;
};

export function Effects({
  intensity = 1.5,
  radius = 0.7,
  threshold = 0.1,
}: EffectsParams) {
  return (
    <EffectComposer>
      <Bloom
        intensity={intensity}
        radius={radius}
        luminanceThreshold={threshold}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
    </EffectComposer>
  );
}
