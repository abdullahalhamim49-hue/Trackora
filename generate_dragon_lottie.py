import json

def create_dragon_lottie():
    # Bounds: 500 x 500, 60 fps, 120 frames (2 seconds loop)
    # Dragon centered at (250, 250)
    
    # Color constants (RGBA [0..1])
    GOLD = [0.96, 0.62, 0.07, 1.0]      # #F59E0B
    LIGHT_GOLD = [0.98, 0.82, 0.35, 1.0]# #FCD34D
    DARK_GOLD = [0.85, 0.48, 0.05, 1.0] # #D97706
    DRAGON_RED = [0.93, 0.27, 0.27, 1.0]# #EF4444
    FIRE_ORANGE = [0.98, 0.45, 0.09, 1.0]# #F97316
    FIRE_YELLOW = [0.98, 0.85, 0.18, 1.0]# #FACC15
    DARK_SLATE = [0.09, 0.11, 0.15, 1.0] # #171717
    EYE_WHITE = [1.0, 1.0, 1.0, 1.0]
    EYE_PUPIL = [0.05, 0.05, 0.05, 1.0]
    WING_MEMBRANE = [0.91, 0.32, 0.15, 0.85] # Crimson translucent

    # Keyframes for breathing (Y position bobbing)
    body_pos_k = [
        {"t": 0, "s": [250, 240, 0], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 60, "s": [250, 225, 0], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 120, "s": [250, 240, 0]}
    ]

    # Wing Left rotation
    wing_l_rot_k = [
        {"t": 0, "s": [0], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 30, "s": [-22], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 60, "s": [0], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 90, "s": [-22], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 120, "s": [0]}
    ]

    # Wing Right rotation
    wing_r_rot_k = [
        {"t": 0, "s": [0], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 30, "s": [22], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 60, "s": [0], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 90, "s": [22], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 120, "s": [0]}
    ]

    # Flame scale keyframes
    flame_scale_k = [
        {"t": 0, "s": [20, 20, 100], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 40, "s": [110, 110, 100], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 80, "s": [60, 60, 100], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 120, "s": [20, 20, 100]}
    ]

    # Flame opacity
    flame_op_k = [
        {"t": 0, "s": [20], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 40, "s": [95], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 80, "s": [70], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
        {"t": 120, "s": [20]}
    ]

    # Helper for path shape
    def make_path(verts, in_tangents=None, out_tangents=None, closed=True):
        if in_tangents is None:
            in_tangents = [[0, 0] for _ in verts]
        if out_tangents is None:
            out_tangents = [[0, 0] for _ in verts]
        return {
            "ty": "sh",
            "ks": {
                "a": 0,
                "k": {
                    "i": in_tangents,
                    "o": out_tangents,
                    "v": verts,
                    "c": closed
                }
            }
        }

    def make_fill(color_rgba):
        return {
            "ty": "fl",
            "c": {"a": 0, "k": color_rgba},
            "o": {"a": 0, "k": 100},
            "r": 1
        }

    def make_stroke(color_rgba, width=3):
        return {
            "ty": "st",
            "c": {"a": 0, "k": color_rgba},
            "o": {"a": 0, "k": 100},
            "w": width,
            "lc": 2,
            "lj": 2
        }

    # Layers list
    layers = []

    # Layer 1: Shadow on ground
    layers.append({
        "ddd": 0, "ind": 1, "ty": 4, "nm": "Shadow", "sr": 1,
        "ks": {
            "o": {"a": 0, "k": 25},
            "r": {"a": 0, "k": 0},
            "p": {"a": 0, "k": [250, 420, 0]},
            "a": {"a": 0, "k": [0, 0, 0]},
            "s": {
                "a": 1,
                "k": [
                    {"t": 0, "s": [100, 100, 100], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
                    {"t": 60, "s": [80, 80, 100], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
                    {"t": 120, "s": [100, 100, 100]}
                ]
            }
        },
        "shapes": [{
            "ty": "gr",
            "it": [
                make_path([[-90, 0], [0, -18], [90, 0], [0, 18]], [[0, -10], [-50, 0], [0, 10], [50, 0]], [[0, 10], [50, 0], [0, -10], [-50, 0]]),
                make_fill([0, 0, 0, 1]),
                {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
            ]
        }]
    })

    # Layer 2: Main Dragon Controller / Body Root
    layers.append({
        "ddd": 0, "ind": 2, "ty": 3, "nm": "DragonRoot", "cl": "Ctrl", "sr": 1,
        "ks": {
            "o": {"a": 0, "k": 100},
            "r": {"a": 0, "k": 0},
            "p": {"a": 1, "k": body_pos_k},
            "a": {"a": 0, "k": [0, 0, 0]},
            "s": {"a": 0, "k": [100, 100, 100]}
        }
    })

    # Layer 3: Left Wing (behind body)
    layers.append({
        "ddd": 0, "ind": 3, "ty": 4, "nm": "LeftWing", "parent": 2, "sr": 1,
        "ks": {
            "o": {"a": 0, "k": 100},
            "r": {"a": 1, "k": wing_l_rot_k},
            "p": {"a": 0, "k": [-45, -30, 0]},
            "a": {"a": 0, "k": [0, 40, 0]},
            "s": {"a": 0, "k": [100, 100, 100]}
        },
        "shapes": [{
            "ty": "gr",
            "it": [
                # Wing Bone & Membrane
                make_path([[0, 40], [-70, -40], [-130, -10], [-110, 40], [-50, 60]], [[0, 0], [20, 20], [30, -20], [20, -10], [10, -20]]),
                make_fill(WING_MEMBRANE),
                make_stroke(DARK_GOLD, width=4),
                {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
            ]
        }]
    })

    # Layer 4: Right Wing (behind body)
    layers.append({
        "ddd": 0, "ind": 4, "ty": 4, "nm": "RightWing", "parent": 2, "sr": 1,
        "ks": {
            "o": {"a": 0, "k": 100},
            "r": {"a": 1, "k": wing_r_rot_k},
            "p": {"a": 0, "k": [45, -30, 0]},
            "a": {"a": 0, "k": [0, 40, 0]},
            "s": {"a": 0, "k": [100, 100, 100]}
        },
        "shapes": [{
            "ty": "gr",
            "it": [
                make_path([[0, 40], [70, -40], [130, -10], [110, 40], [50, 60]], [[0, 0], [-20, 20], [-30, -20], [-20, -10], [-10, -20]]),
                make_fill(WING_MEMBRANE),
                make_stroke(DARK_GOLD, width=4),
                {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
            ]
        }]
    })

    # Layer 5: Tail
    layers.append({
        "ddd": 0, "ind": 5, "ty": 4, "nm": "Tail", "parent": 2, "sr": 1,
        "ks": {
            "o": {"a": 0, "k": 100},
            "r": {
                "a": 1,
                "k": [
                    {"t": 0, "s": [0], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
                    {"t": 60, "s": [-15], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
                    {"t": 120, "s": [0]}
                ]
            },
            "p": {"a": 0, "k": [0, 85, 0]},
            "a": {"a": 0, "k": [0, 0, 0]},
            "s": {"a": 0, "k": [100, 100, 100]}
        },
        "shapes": [{
            "ty": "gr",
            "it": [
                make_path([[0, 0], [-35, 45], [-65, 80], [-80, 75], [-45, 30]], [[0, 0], [10, -15], [15, -15], [0, 0], [10, 10]]),
                make_fill(GOLD),
                make_stroke(DARK_GOLD, width=3),
                {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
            ]
        }]
    })

    # Layer 6: Main Dragon Body Torso & Belly
    layers.append({
        "ddd": 0, "ind": 6, "ty": 4, "nm": "DragonBody", "parent": 2, "sr": 1,
        "ks": {
            "o": {"a": 0, "k": 100},
            "r": {"a": 0, "k": 0},
            "p": {"a": 0, "k": [0, 20, 0]},
            "a": {"a": 0, "k": [0, 0, 0]},
            "s": {"a": 0, "k": [100, 100, 100]}
        },
        "shapes": [
            # Main Body (Gold)
            {
                "ty": "gr",
                "nm": "Torso",
                "it": [
                    make_path([[-55, -40], [55, -40], [65, 40], [0, 85], [-65, 40]], [[-10, -20], [10, -20], [20, 20], [30, 0], [-20, 20]]),
                    make_fill(GOLD),
                    make_stroke(DARK_GOLD, width=4),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            },
            # Chest / Belly Scales (Light Gold)
            {
                "ty": "gr",
                "nm": "Belly",
                "it": [
                    make_path([[-30, -30], [30, -30], [35, 30], [0, 70], [-35, 30]], [[-5, -10], [5, -10], [10, 15], [15, 0], [-10, 15]]),
                    make_fill(LIGHT_GOLD),
                    make_stroke(DARK_GOLD, width=2),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 5]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            }
        ]
    })

    # Layer 7: Feet / Claws
    layers.append({
        "ddd": 0, "ind": 7, "ty": 4, "nm": "Feet", "parent": 2, "sr": 1,
        "ks": {
            "o": {"a": 0, "k": 100},
            "r": {"a": 0, "k": 0},
            "p": {"a": 0, "k": [0, 95, 0]},
            "a": {"a": 0, "k": [0, 0, 0]},
            "s": {"a": 0, "k": [100, 100, 100]}
        },
        "shapes": [
            # Left Foot
            {
                "ty": "gr",
                "it": [
                    make_path([[-45, -10], [-65, 15], [-35, 20]], [[0, 0], [0, -10], [10, 0]]),
                    make_fill(DARK_GOLD),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            },
            # Right Foot
            {
                "ty": "gr",
                "it": [
                    make_path([[45, -10], [65, 15], [35, 20]], [[0, 0], [0, -10], [-10, 0]]),
                    make_fill(DARK_GOLD),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            }
        ]
    })

    # Layer 8: Head & Horns
    layers.append({
        "ddd": 0, "ind": 8, "ty": 4, "nm": "Head", "parent": 2, "sr": 1,
        "ks": {
            "o": {"a": 0, "k": 100},
            "r": {
                "a": 1,
                "k": [
                    {"t": 0, "s": [0], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
                    {"t": 60, "s": [4], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
                    {"t": 120, "s": [0]}
                ]
            },
            "p": {"a": 0, "k": [0, -60, 0]},
            "a": {"a": 0, "k": [0, 0, 0]},
            "s": {"a": 0, "k": [100, 100, 100]}
        },
        "shapes": [
            # Left Horn
            {
                "ty": "gr",
                "nm": "LeftHorn",
                "it": [
                    make_path([[-25, -25], [-55, -75], [-15, -40]], [[0, 0], [10, 15], [5, 5]]),
                    make_fill(LIGHT_GOLD),
                    make_stroke(DARK_GOLD, width=3),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            },
            # Right Horn
            {
                "ty": "gr",
                "nm": "RightHorn",
                "it": [
                    make_path([[25, -25], [55, -75], [15, -40]], [[0, 0], [-10, 15], [-5, 5]]),
                    make_fill(LIGHT_GOLD),
                    make_stroke(DARK_GOLD, width=3),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            },
            # Head Base
            {
                "ty": "gr",
                "nm": "HeadShape",
                "it": [
                    make_path([[-40, -35], [40, -35], [50, 10], [25, 45], [-25, 45], [-50, 10]], [[-10, -10], [10, -10], [10, 10], [10, 10], [-10, 10], [-10, 10]]),
                    make_fill(GOLD),
                    make_stroke(DARK_GOLD, width=4),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            },
            # Snout / Cute Nose
            {
                "ty": "gr",
                "nm": "Snout",
                "it": [
                    make_path([[-20, 15], [20, 15], [15, 38], [-15, 38]]),
                    make_fill(LIGHT_GOLD),
                    make_stroke(DARK_GOLD, width=2),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            },
            # Nostrils
            {
                "ty": "gr",
                "nm": "Nostrils",
                "it": [
                    make_path([[-8, 28], [-4, 28]]),
                    make_stroke(DARK_SLATE, width=3),
                    make_path([[4, 28], [8, 28]]),
                    make_stroke(DARK_SLATE, width=3),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            }
        ]
    })

    # Layer 9: Eyes (With blinking animation)
    layers.append({
        "ddd": 0, "ind": 9, "ty": 4, "nm": "Eyes", "parent": 8, "sr": 1,
        "ks": {
            "o": {"a": 0, "k": 100},
            "r": {"a": 0, "k": 0},
            "p": {"a": 0, "k": [0, -5, 0]},
            "a": {"a": 0, "k": [0, 0, 0]},
            "s": {
                "a": 1,
                "k": [
                    {"t": 0, "s": [100, 100, 100], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
                    {"t": 50, "s": [100, 100, 100], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
                    {"t": 54, "s": [100, 10, 100], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
                    {"t": 58, "s": [100, 100, 100], "i": {"x": 0.4, "y": 1}, "o": {"x": 0.6, "y": 0}},
                    {"t": 120, "s": [100, 100, 100]}
                ]
            }
        },
        "shapes": [
            # Left Eye White
            {
                "ty": "gr",
                "it": [
                    make_path([[-28, -12], [-14, -12], [-14, 8], [-28, 8]], [[0, -5], [0, -5], [0, 5], [0, 5]], [[0, 5], [0, 5], [0, -5], [0, -5]]),
                    make_fill(EYE_WHITE),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            },
            # Left Pupil
            {
                "ty": "gr",
                "it": [
                    make_path([[-22, -8], [-18, -8], [-18, 4], [-22, 4]]),
                    make_fill(EYE_PUPIL),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            },
            # Right Eye White
            {
                "ty": "gr",
                "it": [
                    make_path([[14, -12], [28, -12], [28, 8], [14, 8]], [[0, -5], [0, -5], [0, 5], [0, 5]], [[0, 5], [0, 5], [0, -5], [0, -5]]),
                    make_fill(EYE_WHITE),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            },
            # Right Pupil
            {
                "ty": "gr",
                "it": [
                    make_path([[18, -8], [22, -8], [22, 4], [18, 4]]),
                    make_fill(EYE_PUPIL),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            }
        ]
    })

    # Layer 10: Dragon Breathing Fire Effect
    layers.append({
        "ddd": 0, "ind": 10, "ty": 4, "nm": "DragonFire", "parent": 8, "sr": 1,
        "ks": {
            "o": {"a": 1, "k": flame_op_k},
            "r": {"a": 0, "k": 0},
            "p": {"a": 0, "k": [0, 42, 0]},
            "a": {"a": 0, "k": [0, 0, 0]},
            "s": {"a": 1, "k": flame_scale_k}
        },
        "shapes": [
            # Outer Fire
            {
                "ty": "gr",
                "nm": "OuterFire",
                "it": [
                    make_path([[0, 0], [-25, 35], [-15, 65], [0, 85], [15, 65], [25, 35]], [[0, 0], [-10, -10], [-10, -15], [0, -10], [10, -15], [10, -10]]),
                    make_fill(FIRE_ORANGE),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            },
            # Inner Fire
            {
                "ty": "gr",
                "nm": "InnerFire",
                "it": [
                    make_path([[0, 5], [-12, 25], [-8, 45], [0, 60], [8, 45], [12, 25]], [[0, 0], [-5, -5], [-5, -10], [0, -5], [5, -10], [5, -5]]),
                    make_fill(FIRE_YELLOW),
                    {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}}
                ]
            }
        ]
    })

    lottie_doc = {
        "v": "5.7.4",
        "fr": 60,
        "ip": 0,
        "op": 120,
        "w": 500,
        "h": 500,
        "nm": "TrackoraDragon",
        "ddd": 0,
        "assets": [],
        "layers": layers
    }

    return lottie_doc

if __name__ == "__main__":
    doc = create_dragon_lottie()
    out_path = "src/assets/splash_animation.json"
    with open(out_path, "w") as f:
        json.dump(doc, f, indent=2)
    print(f"Successfully generated {out_path} with {len(doc['layers'])} valid Lottie layers!")
