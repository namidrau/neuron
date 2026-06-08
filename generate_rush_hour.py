import json

base_levels = [
    # Level 1: Very Easy
    [
        {"id": "red_car", "type": "car", "orientation": "H", "row": 2, "col": 0},
        {"id": "car_1", "type": "car", "orientation": "V", "row": 1, "col": 2},
        {"id": "car_2", "type": "car", "orientation": "H", "row": 0, "col": 0},
        {"id": "truck_1", "type": "truck", "orientation": "V", "row": 1, "col": 5}
    ],
    # Level 2: Easy
    [
        {"id": "red_car", "type": "car", "orientation": "H", "row": 2, "col": 1},
        {"id": "truck_1", "type": "truck", "orientation": "V", "row": 0, "col": 3},
        {"id": "truck_2", "type": "truck", "orientation": "H", "row": 5, "col": 2},
        {"id": "car_1", "type": "car", "orientation": "V", "row": 3, "col": 0}
    ],
    # Level 3: Medium
    [
        {"id": "red_car", "type": "car", "orientation": "H", "row": 2, "col": 0},
        {"id": "truck_1", "type": "truck", "orientation": "V", "row": 0, "col": 2},
        {"id": "car_1", "type": "car", "orientation": "H", "row": 0, "col": 3},
        {"id": "car_2", "type": "car", "orientation": "V", "row": 1, "col": 3},
        {"id": "car_3", "type": "car", "orientation": "H", "row": 5, "col": 0},
        {"id": "truck_2", "type": "truck", "orientation": "V", "row": 1, "col": 5}
    ],
    # Level 4: Hard
    [
        {"id": "red_car", "type": "car", "orientation": "H", "row": 2, "col": 1},
        {"id": "truck_1", "type": "truck", "orientation": "V", "row": 0, "col": 3},
        {"id": "car_1", "type": "car", "orientation": "H", "row": 0, "col": 0},
        {"id": "car_2", "type": "car", "orientation": "V", "row": 1, "col": 0},
        {"id": "car_3", "type": "car", "orientation": "H", "row": 4, "col": 4},
        {"id": "car_4", "type": "car", "orientation": "V", "row": 3, "col": 2},
        {"id": "truck_2", "type": "truck", "orientation": "H", "row": 5, "col": 0}
    ],
    # Level 5: Very Hard
    [
        {"id": "red_car", "type": "car", "orientation": "H", "row": 2, "col": 1},
        {"id": "truck_1", "type": "truck", "orientation": "V", "row": 1, "col": 0},
        {"id": "car_1", "type": "car", "orientation": "H", "row": 0, "col": 1},
        {"id": "car_2", "type": "car", "orientation": "V", "row": 0, "col": 3},
        {"id": "car_3", "type": "car", "orientation": "V", "row": 3, "col": 2},
        {"id": "truck_2", "type": "truck", "orientation": "H", "row": 5, "col": 3},
        {"id": "truck_3", "type": "truck", "orientation": "V", "row": 1, "col": 5},
        {"id": "car_4", "type": "car", "orientation": "H", "row": 4, "col": 0}
    ]
]

levels = []
difficulties = ["very_easy"] * 10 + ["easy"] * 10 + ["medium"] * 10 + ["hard"] * 10 + ["very_hard"] * 10
for i in range(50):
    base_idx = i // 10
    levels.append({
        "level_id": i + 1,
        "difficulty": difficulties[i],
        "min_moves": 10 + i * 2,
        "vehicles": base_levels[base_idx]
    })

data = {"levels": levels}
with open("lib/rush_hour.json", "w") as f:
    json.dump(data, f, indent=2)
