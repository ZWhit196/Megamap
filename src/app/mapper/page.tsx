'use client';
import { useState } from 'react';

import Scene from '@/components/visualisation/Scene';
import DataMap from '@/components/visualisation/DataMap';
import * as DATA from '@/components/data/data';
import { Effects } from '@/components/visualisation/Effects';

export default function Mapper() {
  const [data_map, set_data_map] = useState<DATA.PointMap>(
    DATA.preset_points()
  );

  const ids: string[] = DATA.get_top_level_point_ids(data_map);

  return (
    <>
      <header>
        <h1>My 3D Website</h1>
      </header>
      <main>
        <Scene>
          <DataMap
            map={data_map}
            items={ids}
            itemClick={(id: string | null) => {
              if (id !== null) {
                const item: DATA.Point | null = DATA.get_point(data_map, id);

                if (item !== null) {
                  console.log(`Item is: ${item.name ? item.name : item.id}`);
                }
              } else {
                console.log(`No item.`);
              }
            }}
          />
          <Effects />
        </Scene>

        {/* Menus */}
        <section className="left-menu left-menu-open">
          <h2>Menu</h2>
        </section>

        <section className="left-menu">
          <h2>Data</h2>
        </section>
      </main>
    </>
  );
}
