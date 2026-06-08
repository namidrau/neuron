import json
import random
from collections import deque
import copy

def get_len(t):
    return 3 if t == "truck" else 2

def board_to_state(vehicles):
    # vehicles is a list of dicts. We convert to a tuple of tuples to be hashable
    # Assumes 'id' is preserved
    state = []
    for v in vehicles:
        state.append((v['id'], v['row'], v['col']))
    return tuple(sorted(state))

def state_to_vehicles(state, templates):
    vehicles = []
    for (vid, r, c) in state:
        v = templates[vid].copy()
        v['row'] = r
        v['col'] = c
        vehicles.append(v)
    return vehicles

def get_grid(vehicles):
    grid = [[None]*6 for _ in range(6)]
    for v in vehicles:
        length = get_len(v['type'])
        for i in range(length):
            r = v['row'] + i if v['orientation'] == 'V' else v['row']
            c = v['col'] + i if v['orientation'] == 'H' else v['col']
            if r < 0 or r >= 6 or c < 0 or c >= 6:
                return None
            if grid[r][c] is not None:
                return None
            grid[r][c] = v['id']
    return grid

def is_solved(vehicles):
    for v in vehicles:
        if v['id'] == 'red_car':
            if v['col'] + get_len(v['type']) - 1 == 5:
                return True
    return False

def get_moves(vehicles):
    moves_states = []
    grid = get_grid(vehicles)
    if grid is None: return [] # Invalid
    
    for idx, v in enumerate(vehicles):
        length = get_len(v['type'])
        if v['orientation'] == 'H':
            # move right
            if v['col'] + length < 6 and grid[v['row']][v['col'] + length] is None:
                new_v = vehicles.copy()
                nv = new_v[idx].copy()
                nv['col'] += 1
                new_v[idx] = nv
                moves_states.append(new_v)
            # move left
            if v['col'] - 1 >= 0 and grid[v['row']][v['col'] - 1] is None:
                new_v = vehicles.copy()
                nv = new_v[idx].copy()
                nv['col'] -= 1
                new_v[idx] = nv
                moves_states.append(new_v)
        else:
            # move down
            if v['row'] + length < 6 and grid[v['row'] + length][v['col']] is None:
                new_v = vehicles.copy()
                nv = new_v[idx].copy()
                nv['row'] += 1
                new_v[idx] = nv
                moves_states.append(new_v)
            # move up
            if v['row'] - 1 >= 0 and grid[v['row'] - 1][v['col']] is None:
                new_v = vehicles.copy()
                nv = new_v[idx].copy()
                nv['row'] -= 1
                new_v[idx] = nv
                moves_states.append(new_v)
    return moves_states

def solve(vehicles, max_depth=40):
    start_state = board_to_state(vehicles)
    templates = {v['id']: v for v in vehicles}
    
    q = deque([(start_state, 0)])
    visited = {start_state}
    
    while q:
        curr_state, depth = q.popleft()
        curr_vehicles = state_to_vehicles(curr_state, templates)
        
        if is_solved(curr_vehicles):
            return depth
            
        if depth >= max_depth:
            continue
            
        for next_v in get_moves(curr_vehicles):
            ns = board_to_state(next_v)
            if ns not in visited:
                visited.add(ns)
                q.append((ns, depth + 1))
    return -1

def generate_board(num_v):
    vehicles = [{"id": "red_car", "type": "car", "orientation": "H", "row": 2, "col": random.randint(0, 3)}]
    attempts = 0
    while len(vehicles) < num_v and attempts < 50:
        attempts += 1
        t = random.choice(["car", "truck"])
        o = random.choice(["H", "V"])
        r = random.randint(0, 5)
        c = random.randint(0, 5)
        if r == 2 and o == "H": continue # dont put on same track as red car for horizontal
        
        # simple heuristic: prevent blocking the exit permanently
        if o == "V" and c > vehicles[0]['col'] and t == "truck" and r == 2:
            continue
            
        v_new = {"id": f"v_{len(vehicles)}", "type": t, "orientation": o, "row": r, "col": c}
        if get_grid(vehicles + [v_new]) is not None:
            vehicles.append(v_new)
            
    # normalize ids
    for i, v in enumerate(vehicles):
        if v['id'] != 'red_car':
            v['id'] = f"{v['type']}_{i}"
            
    return vehicles

print("Generating boards...")
valid_boards = []
for i in range(2000): # generate many boards
    num_v = random.randint(5, 14)
    board = generate_board(num_v)
    sol_len = solve(board, max_depth=35)
    if sol_len > 3:
        valid_boards.append((sol_len, board))

# Sort by solution length to get progressive difficulty
valid_boards.sort(key=lambda x: x[0])

# To ensure diversity, let's keep only unique boards
unique_boards = []
seen = set()
for slen, b in valid_boards:
    h = board_to_state(b)
    if h not in seen:
        seen.add(h)
        unique_boards.append((slen, b))

if len(unique_boards) < 50:
    print(f"Only generated {len(unique_boards)}. Extending...")
    # Just reuse some if really low
    while len(unique_boards) < 50:
        unique_boards.append(unique_boards[-1])

# Pick 50 distributed nicely along the curve
step = len(unique_boards) / 50.0
final_levels = []
for i in range(50):
    idx = min(int(i * step), len(unique_boards) - 1)
    slen, b = unique_boards[idx]
    diff = "very_easy" if i < 10 else "easy" if i < 20 else "medium" if i < 35 else "hard" if i < 45 else "expert"
    final_levels.append({
        "level_id": i + 1,
        "difficulty": diff,
        "min_moves": slen,
        "vehicles": b
    })

with open("lib/rush_hour.json", "w") as f:
    json.dump({"levels": final_levels}, f, indent=2)
print("Saved better levels.")
