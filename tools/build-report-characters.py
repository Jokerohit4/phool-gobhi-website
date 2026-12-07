"""Build the two original story characters as self-contained, renderer-ready GLBs."""

import json
import math
import struct
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "public/gobhi/extra"


def subtract(a, b):
    return tuple(x - y for x, y in zip(a, b))


def cross(a, b):
    return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])


def unit(v):
    length = math.hypot(*v)
    return tuple(x / length for x in v) if length else (0, 0, 1)


def grid(rows, columns, point, outward):
    vertices = [point(i / rows, j / columns) for i in range(rows + 1) for j in range(columns + 1)]
    triangles = []
    for i in range(rows):
        for j in range(columns):
            a = i * (columns + 1) + j
            b = a + columns + 1
            triangles.extend(((a, b, b + 1), (a, b + 1, a + 1)))
    sample = next(t for t in triangles if math.hypot(*cross(subtract(vertices[t[1]], vertices[t[0]]),
                                                              subtract(vertices[t[2]], vertices[t[0]]))) > 1e-9)
    a, b, c = (vertices[i] for i in sample)
    normal = cross(subtract(b, a), subtract(c, a))
    if sum(x * y for x, y in zip(normal, outward(a))) < 0:
        triangles = [(a, c, b) for a, b, c in triangles]
    return vertices, [unit(outward(v)) for v in vertices], triangles


def ellipsoid(center, size, rows=12, columns=24):
    def point(u, v):
        latitude, angle = math.pi * u, math.tau * v
        d = (math.sin(latitude) * math.cos(angle), math.cos(latitude), math.sin(latitude) * math.sin(angle))
        return tuple(c + r * t for c, r, t in zip(center, size, d))
    return grid(rows, columns, point, lambda v: tuple((p - c) / r**2 for p, c, r in zip(v, center, size)))


def rounded_box(center, size, radius, steps=16):
    vertices, normals, faces = [], [], []
    half = tuple(x / 2 for x in size)
    inner = tuple(x - radius for x in half)
    for axis in range(3):
        a, b = (axis + 1) % 3, (axis + 2) % 3
        for sign in (-1, 1):
            def point(u, v):
                p = [0.0] * 3
                p[axis], p[a], p[b] = half[axis] * sign, (u * 2 - 1) * half[a], (v * 2 - 1) * half[b]
                nearest = tuple(max(-h, min(h, x)) for x, h in zip(p, inner))
                normal = unit(subtract(p, nearest))
                return tuple(c + n + d * radius for c, n, d in zip(center, nearest, normal))

            def outward(p):
                local = subtract(p, center)
                nearest = tuple(max(-h, min(h, x)) for x, h in zip(local, inner))
                return subtract(local, nearest)

            v, n, f = grid(steps, steps, point, outward)
            faces.extend(tuple(len(vertices) + x for x in face) for face in f)
            vertices.extend(v)
            normals.extend(n)
    return vertices, normals, faces


def stroke(points, radius):
    vertices, normals, faces = [], [], []
    for i, p in enumerate(points):
        direction = unit(subtract(points[min(i + 1, len(points) - 1)], points[max(0, i - 1)]))
        right = unit(cross(direction, (0, 0, 1)))
        up = unit(cross(right, direction))
        for j in range(12):
            a = math.tau * j / 12
            n = tuple(r * math.cos(a) + u * math.sin(a) for r, u in zip(right, up))
            vertices.append(tuple(x + radius * d for x, d in zip(p, n)))
            normals.append(n)
            if i:
                here, next_here = i * 12 + j, i * 12 + (j + 1) % 12
                faces.extend(((here - 12, next_here, here), (here - 12, next_here - 12, next_here)))
    return vertices, normals, faces


def chart_body():
    # A soft, asymmetric glucose-chart silhouette with a broad face below the peak.
    outline = [(-.78, .53), (.75, .53), (.87, .68), (.81, 1.30), (.67, 1.57),
               (.43, 1.46), (.19, 2.42), (.08, 2.51), (-.05, 2.43),
               (-.35, 1.62), (-.56, 1.76), (-.82, 1.19), (-.9, .73)]
    rounded = []
    for i, current in enumerate(outline):
        before, after = outline[i - 1], outline[(i + 1) % len(outline)]
        left = tuple(.78 * x + .22 * y for x, y in zip(current, before))
        right = tuple(.78 * x + .22 * y for x, y in zip(current, after))
        for j in range(5):
            t = j / 4
            rounded.append(tuple((1 - t)**2 * a + 2 * (1 - t) * t * b + t*t*c
                                 for a, b, c in zip(left, current, right)))
    profiles = [(.72, -.46), (.89, -.41), (1, -.28), (1, .27), (.94, .43), (.77, .49)]
    vertices, normals, triangles = [], [], []
    length = len(rounded)
    for index, (scale, z) in enumerate(profiles):
        for i, (x, y) in enumerate(rounded):
            tangent = subtract(rounded[(i + 1) % length], rounded[i - 1])
            edge = unit((tangent[1], -tangent[0], 0))
            cap = [-1, -.74, -.22, .25, .63, 1][index]
            normals.append(unit((edge[0] * (1 - abs(cap)), edge[1] * (1 - abs(cap)), cap)))
            vertices.append((x * scale, 1.27 + (y - 1.27) * scale, z))
            if index:
                a, b = (index - 1) * length + i, (index - 1) * length + (i + 1) % length
                triangles.extend(((a, b, b + length), (a, b + length, a + length)))
    for index, front in ((0, False), (len(profiles) - 1, True)):
        center = len(vertices)
        vertices.append((0, 1.27, profiles[index][1]))
        normals.append((0, 0, 1 if front else -1))
        for i in range(length):
            a, b = index * length + i, index * length + (i + 1) % length
            triangles.append((center, a, b) if front else (center, b, a))
    return vertices, normals, triangles


class Character:
    def __init__(self):
        self.groups = {}

    def add(self, name, color, geometry, roughness=.65):
        vertices, normals, triangles = self.groups.setdefault((name, color, roughness), ([], [], []))
        v, n, f = geometry
        triangles.extend(tuple(len(vertices) + x for x in face) for face in f)
        vertices.extend(v)
        normals.extend(n)

    def ball(self, name, color, center, size, roughness=.65):
        self.add(name, color, ellipsoid(center, size), roughness)

    def box(self, name, color, center, size, radius, roughness=.65):
        self.add(name, color, rounded_box(center, size, radius, steps=6 if min(size) < .14 else 16), roughness)

    def line(self, name, color, points, radius):
        self.add(name, color, stroke(points, radius))
        for p in (points[0], points[-1]):
            self.add(name, color, ellipsoid(p, (radius,) * 3, 6, 12))

    def export(self, file):
        document = {"asset": {"version": "2.0", "generator": "Phool Gobhi character builder"},
                    "scene": 0, "scenes": [{"nodes": []}], "nodes": [], "meshes": [],
                    "materials": [], "accessors": [], "bufferViews": [], "buffers": []}
        binary = bytearray()

        def attach(values, fmt, component, shape, count, bounds=None):
            while len(binary) % 4:
                binary.append(0)
            offset = len(binary)
            binary.extend(struct.pack("<" + fmt * len(values), *values))
            document["bufferViews"].append({"buffer": 0, "byteOffset": offset, "byteLength": len(binary)-offset})
            accessor = {"bufferView": len(document["bufferViews"])-1, "componentType": component,
                        "count": count, "type": shape}
            if bounds:
                accessor.update(min=bounds[0], max=bounds[1])
            document["accessors"].append(accessor)
            return len(document["accessors"])-1

        for (name, color, roughness), (vertices, normals, faces) in self.groups.items():
            assert len(vertices) < 65536, name
            bounds = ([min(axis) for axis in zip(*vertices)], [max(axis) for axis in zip(*vertices)])
            position = attach([x for v in vertices for x in v], "f", 5126, "VEC3", len(vertices), bounds)
            normal = attach([x for v in normals for x in v], "f", 5126, "VEC3", len(normals))
            indices = attach([x for f in faces for x in f], "H", 5123, "SCALAR", len(faces)*3)
            rgb = [int(color[i:i+2], 16)/255 for i in (0, 2, 4)]
            index = len(document["nodes"])
            document["materials"].append({"pbrMetallicRoughness": {
                "baseColorFactor": rgb + [1], "roughnessFactor": roughness, "metallicFactor": 0}})
            document["meshes"].append({"primitives": [{"attributes": {"POSITION": position, "NORMAL": normal},
                                                       "indices": indices, "material": index}]})
            document["nodes"].append({"name": name, "mesh": index})
            document["scenes"][0]["nodes"].append(index)

        while len(binary) % 4:
            binary.append(0)
        document["buffers"].append({"byteLength": len(binary)})
        meta = json.dumps(document, separators=(",", ":")).encode()
        meta += b" " * (-len(meta) % 4)
        blob = struct.pack("<4sII", b"glTF", 2, 28 + len(meta) + len(binary))
        blob += struct.pack("<I4s", len(meta), b"JSON") + meta
        blob += struct.pack("<I4s", len(binary), b"BIN\0") + binary
        file.write_bytes(blob)


def face(actor, y, z, cheek, brow, amused):
    for side, x in (("left", -.32), ("right", .32)):
        name = "eye-" + side
        actor.ball(name, "FFF2DB", (x, y, z), (.225, .257, .107))
        actor.ball(name, "3B3035", (x + .04, y - .014, z + .088), (.109, .143, .071), .22)
        actor.ball(name, "FFFDF4", (x + .012, y + .044, z + .147), (.039, .046, .018), .3)
        actor.ball(name, "EDC6AE", (x + .082, y - .055, z + .151), (.016, .02, .014))
        actor.ball("cheeks", cheek, (x * 1.47, y - .26, z - .025), (.112, .054, .04))
        slope = .054 if (x < 0) == amused else -.044
        actor.line("brows", brow, [(x-.175, y+.306+slope, z), (x-.07, y+.358, z+.03),
                                 (x+.05, y+.369, z+.03), (x+.165, y+.318-slope, z)], .042)
    actor.line("mouth", "372831", [(-.21, y-.32, z+.006), (-.118, y-.377, z+.035),
                                  (0, y-.39, z+.045), (.13, y-.351, z+.035), (.21, y-.26, z+.014)], .044)
    actor.ball("nose", cheek, (0, y-.145, z+.04), (.077, .066, .088))


def shoes(actor, leather, sole, sock):
    for x in (-.37, .37):
        actor.ball("socks", sock, (x, .43, .02), (.102, .31, .113))
        actor.ball("soles", sole, (x, .095, .16), (.245, .09, .296))
        actor.ball("shoes", leather, (x, .188, .15), (.236, .14, .29), .35)
        for i in range(2):
            actor.line("laces", sole, [(x-.09, .296, .21+i*.055), (x+.09, .296, .21+i*.055)], .014)


def spike():
    actor = Character()
    actor.add("clay", "EE784C", chart_body(), .48)
    face(actor, 1.33, .49, "F8A077", "6D322D", True)
    shoes(actor, "853E35", "F8E1C6", "BA5843")
    actor.line("chart-mark", "FFDC9B", [(-.45, .775, .494), (-.22, .775, .494),
                                     (-.14, .905, .494), (-.045, .726, .494),
                                     (.061, .88, .494), (.139, .775, .494), (.41, .775, .494)], .026)
    return actor


def sugar():
    actor = Character()
    actor.box("cube", "F5E7CB", (0, 1.245, 0), (1.58, 1.53, 1.05), .31, .58)
    face(actor, 1.43, .52, "E4A895", "4B334A", False)
    shoes(actor, "513A55", "EAD5B5", "86647D")
    actor.ball("brim-edge", "50374E", (0, 2.046, .025), (.99, .105, .65), .5)
    actor.ball("brim", "73526A", (-.055, 2.113, -.025), (.93, .09, .616), .5)
    actor.box("fedora", "66465E", (-.065, 2.293, -.058), (1.29, .55, .84), .236, .57)
    actor.box("hat-band", "BA7766", (-.065, 2.156, -.058), (1.325, .117, .88), .055, .52)
    actor.box("hat-pin", "F6BE75", (.38, 2.16, .385), (.116, .13, .067), .032, .31)
    for i, (x, y, z) in enumerate([(-.63, 1.73, .416), (-.68, 1.63, .411), (.665, 1.66, .428),
                                    (.62, .87, .44), (.55, .79, .445), (-.61, .88, .42),
                                    (-.55, .79, .45), (.70, 1.49, -.26), (.69, 1.36, -.30)]):
        size = .047 if i % 2 else .065
        actor.box("sugar-crystals", "FFF3DB", (x, y, z), (size, size, size), size * .19, .36)
    return actor


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    spike().export(OUT / "spike.glb")
    sugar().export(OUT / "sneaky.glb")
