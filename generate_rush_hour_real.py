import json
import random
import copy

def get_len(t):
    return 3 if t == "truck" else 2

def is_valid(vehicles, ignore_id=None):
    grid = [[None]*6 for _ in range(6)]
    for v in vehicles:
        if v['id'] == ignore_id: continue
        length = get_len(v['type'])
        for i in range(length):
            r = v['row'] + i if v['orientation'] == 'V' else v['row']
            c = v['col'] + i if v['orientation'] == 'H' else v['col']
            if r < 0 or r >= 6 or c < 0 or c >= 6:
                return False
            if grid[r][c] is not None:
                return False
            grid[r][c] = v['id']
    return True

def get_moves(vehicles):
    moves = []
    grid = [[None]*6 for _ in range(6)]
    for v in vehicles:
        length = get_len(v['type'])
        for i in range(length):
            r = v['row'] + i if v['orientation'] == 'V' else v['row']
            c = v['col'] + i if v['orientation'] == 'H' else v['col']
            grid[r][c] = v['id']
            
    for v in vehicles:
        length = get_len(v['type'])
        if v['orientation'] == 'H':
            # try move right
            if v['col'] + length < 6 and grid[v['row']][v['col'] + length] is None:
                moves.append((v, 1))
            # try move left
            if v['col'] - 1 >= 0 and grid[v['row']][v['col'] - 1] is None:
                moves.append((v, -1))
        else:
            # try move down
            if v['row'] + length < 6 and grid[v['row'] + length][v['col']] is None:
                moves.append((v, 1))
            # try move up
            if v['row'] - 1 >= 0 and grid[v['row'] - 1][v['col']] is None:
                moves.append((v, -1))
    return moves

def generate_level(num_vehicles, steps_back):
    # Start with red car at exit
    vehicles = [
        {"id": "red_car", "type": "car", "orientation": "H", "row": 2, "col": 4}
    ]
    # Place random vehicles
    attempts = 0
    while len(vehicles) < num_vehicles and attempts < 100:
        attempts += 1
        t = random.choice(["car", "truck"])
        o = random.choice(["H", "V"])
        r = random.randint(0, 5)
        c = random.randint(0, 5)
        if r == 2 and o == "H": continue  # Don't place on red car's row horizontally to avoid blocking exit too easily, or maybe it's fine. We'll skip for simplicity.
        v_new = {"id": f"v_{len(vehicles)}", "type": t, "orientation": o, "row": r, "col": c}
        if is_valid(vehicles + [v_new]):
            vehicles.append(v_new)
            
    # Now shuffle backwards
    last_moved_id = None
    for _ in range(steps_back):
        moves = get_moves(vehicles)
        if not moves: break
        
        # Prefer not moving the same vehicle back and forth
        valid_moves = [m for m in moves if m[0]['id'] != last_moved_id]
        if not valid_moves: valid_moves = moves
        
        v, diff = random.choice(valid_moves)
        
        # apply move
        for vehicle in vehicles:
            if vehicle['id'] == v['id']:
                if vehicle['orientation'] == 'H':
                    vehicle['col'] += diff
                else:
                    vehicle['row'] += diff
                last_moved_id = vehicle['id']
                break
                
    # Normalize IDs
    for i, v in enumerate(vehicles):
        if v['id'] != 'red_car':
            v['id'] = f"{v['type']}_{i}"
            
    return vehicles

levels = []
for i in range(1, 51):
    num_v = min(4 + i // 4, 15)
    steps = 10 + i * 2
    difficulty = "easy" if i < 15 else "medium" if i < 35 else "hard"
    
    vehicles = generate_level(num_v, steps)
    levels.append({
        "level_id": i,
        "difficulty": difficulty,
        "min_moves": steps // 2, # rough estimate
        "vehicles": vehicles
    })

with open("lib/rush_hour.json", "w") as f:
    json.dump({"levels": levels}, f, indent=2)
print("done")
