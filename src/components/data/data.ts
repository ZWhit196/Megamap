type PointStyle = {
  shape?: string;
  colours?: {
    primary?: string;
    secondary?: string;
  };
  glow?: boolean;
};

export type Point = {
  id: string;
  top: boolean;
  name?: string;
  style?: PointStyle;
  connections?: string[];
  submap?: string[];
};

export type PointMap = Point[];

export function random_id(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));

  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join(
    ''
  );
}

export function new_point(): Point {
  const point: Point = {
    id: random_id(),
    top: true,
  };
  return point;
}

export function new_point_map(): PointMap {
  return [new_point()];
}

export function get_point(point_map: PointMap, id: string): Point | null {
  return point_map.find((point: Point) => point.id === id) ?? null;
}

export function get_top_level_point_ids(point_map: PointMap): string[] {
  return point_map
    .map((point: Point) => (point.top ? point.id : null))
    .filter((item: string | null) => item !== null);
}

export function preset_points(): PointMap {
  const map: PointMap = [];

  map.push(
    {
      id: 'a',
      top: true,
      name: 'Breakfast',
      connections: ['b', 'c'],
      submap: ['d', 'e'],
      style: {
        colours: {
          primary: '#ff0000',
        },
      },
    },
    {
      id: 'b',
      top: true,
      name: 'Lunch',
      connections: ['a', 'c'],
      submap: ['d', 'e'],
      style: {
        colours: {
          primary: '#00ff00',
        },
      },
    },
    {
      id: 'c',
      top: true,
      name: 'Dinner',
      connections: ['a', 'b'],
      submap: ['d', 'e', 'f'],
      style: {
        colours: {
          primary: '#0000ff',
        },
      },
    },
    {
      id: 'd',
      top: false,
      name: 'Food',
      connections: ['e'],
      submap: [],
      style: {
        colours: {
          primary: '#112233',
        },
      },
    },
    {
      id: 'e',
      top: false,
      name: 'Drink',
      connections: ['d'],
      submap: [],
      style: {
        colours: {
          primary: '#ffddee',
        },
      },
    },
    {
      id: 'f',
      top: false,
      name: 'Extra',
      connections: [],
      submap: ['d', 'e'],
      style: {
        colours: {
          primary: '#eeeeee',
        },
      },
    }
  );

  return map;
}
