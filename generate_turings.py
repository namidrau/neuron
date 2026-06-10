import json
import random

def generate_level(level_idx):
    # Difficulty curve
    if level_idx <= 5:
        size = 4
        nodes = random.randint(2, 3)
        rules = ["no_same_row_col"]
        diff = "Easy"
    elif level_idx <= 10:
        size = 5
        nodes = 3
        rules = ["no_same_row_col"]
        diff = "Easy"
    elif level_idx <= 15:
        size = random.choice([5, 6])
        nodes = 4
        rules = ["no_same_row_col", "no_adjacent"]
        diff = "Medium"
    elif level_idx <= 25:
        size = random.choice([6, 7])
        nodes = random.randint(5, 7)
        rules = ["no_same_row_col", "no_adjacent", "knight_distance"]
        diff = "Hard"
    elif level_idx <= 35:
        size = random.choice([8, 9])
        nodes = random.randint(8, 10)
        rules = ["no_same_row_col", "no_adjacent", "knight_distance"]
        diff = "Very Hard"
    elif level_idx <= 45:
        size = random.choice([10, 11])
        nodes = random.randint(11, 14)
        rules = ["no_same_row_col", "no_adjacent", "knight_distance"]
        diff = "Expert"
    else:
        size = random.choice([12, 13])
        nodes = random.randint(15, 18)
        rules = ["no_same_row_col", "no_adjacent", "knight_distance"]
        diff = "Master"

    check_adj = "no_adjacent" in rules
    check_knight = "knight_distance" in rules

    while True:
        # 1. Try to place N nodes that satisfy unblockable rules
        placed_nodes = []
        all_pos = [(r, c) for r in range(size) for c in range(size)]
        random.shuffle(all_pos)
        
        for pos in all_pos:
            valid = True
            for n in placed_nodes:
                if check_adj:
                    if abs(pos[0] - n[0]) <= 1 and abs(pos[1] - n[1]) <= 1:
                        valid = False
                        break
                if check_knight:
                    dr = abs(pos[0] - n[0])
                    dc = abs(pos[1] - n[1])
                    if (dr == 2 and dc == 1) or (dr == 1 and dc == 2):
                        valid = False
                        break
            if valid:
                placed_nodes.append(pos)
            if len(placed_nodes) == nodes:
                break
                
        if len(placed_nodes) < nodes:
            continue # Try again

        # 2. Add required blockers for same row/col
        blockers = set()
        impossible = False
        
        for i in range(len(placed_nodes)):
            for j in range(i+1, len(placed_nodes)):
                n1 = placed_nodes[i]
                n2 = placed_nodes[j]
                
                if n1[0] == n2[0]: # Same row
                    min_c = min(n1[1], n2[1])
                    max_c = max(n1[1], n2[1])
                    if max_c - min_c == 1:
                        impossible = True
                        break
                    bc = random.randint(min_c + 1, max_c - 1)
                    blockers.add((n1[0], bc))
                    
                if n1[1] == n2[1]: # Same col
                    min_r = min(n1[0], n2[0])
                    max_r = max(n1[0], n2[0])
                    if max_r - min_r == 1:
                        impossible = True
                        break
                    br = random.randint(min_r + 1, max_r - 1)
                    blockers.add((br, n1[1]))
                    
        if impossible:
            continue
            
        # 3. Add random extra blockers
        # In higher difficulties, we don't want *too* many random blockers because it makes placing nodes easier by blocking lines of sight
        # We want just enough to make it look complex but still require thought.
        if level_idx <= 15: target_blockers = random.randint(1, 3)
        elif level_idx <= 25: target_blockers = random.randint(3, 5)
        elif level_idx <= 35: target_blockers = random.randint(4, 7)
        elif level_idx <= 45: target_blockers = random.randint(5, 10)
        else: target_blockers = random.randint(8, 12)
        
        target_blockers = max(target_blockers, len(blockers))
        
        available_for_blockers = [p for p in all_pos if p not in placed_nodes and p not in blockers]
        random.shuffle(available_for_blockers)
        
        while len(blockers) < target_blockers and available_for_blockers:
            blockers.add(available_for_blockers.pop())

        return {
            "level": level_idx,
            "difficulty": diff,
            "gridSize": size,
            "nodesToPlace": nodes,
            "blockers": [{"r": r, "c": c} for r, c in blockers],
            "rules": rules,
            "hintsAllowed": 3 if diff in ["Very Hard", "Expert", "Master"] else (2 if diff == "Hard" else 1)
        }

if __name__ == "__main__":
    levels = []
    # Seed for reproducibility if desired, but random is fine.
    random.seed(1337)
    for i in range(1, 51):
        levels.append(generate_level(i))

    output = {
        "game": "TuringsGrid",
        "sector": "Logic",
        "levels": levels
    }
    with open('lib/turings_grid_levels.json', 'w') as f:
        json.dump(output, f, indent=2)
    print("Successfully generated 50 harder levels.")