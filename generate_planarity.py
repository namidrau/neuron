import json
import random
import math

def ccw(A, B, C):
    return (C[1]-A[1]) * (B[0]-A[0]) > (B[1]-A[1]) * (C[0]-A[0])

def intersect(A, B, C, D):
    return ccw(A, C, D) != ccw(B, C, D) and ccw(A, B, C) != ccw(A, B, D)

def generate_planar_graph(num_nodes):
    # Place nodes randomly in a way they don't overlap too much
    nodes = []
    edges = []
    
    # generate random points
    for _ in range(num_nodes):
        nodes.append({
            "x": random.uniform(0.1, 0.9),
            "y": random.uniform(0.1, 0.9)
        })
        
    # Try to add randomly edges
    possible_edges = []
    for i in range(num_nodes):
        for j in range(i+1, num_nodes):
            d = math.hypot(nodes[i]["x"]-nodes[j]["x"], nodes[i]["y"]-nodes[j]["y"])
            possible_edges.append((d, i, j))
            
    # sort by distance (shorter first)
    possible_edges.sort(key=lambda x: x[0])
    
    for _, u, v in possible_edges:
        A = (nodes[u]["x"], nodes[u]["y"])
        B = (nodes[v]["x"], nodes[v]["y"])
        
        # Check intersection with existing edges
        crosses = False
        for e in edges:
            if u in e or v in e:
                continue
            C = (nodes[e[0]]["x"], nodes[e[0]]["y"])
            D = (nodes[e[1]]["x"], nodes[e[1]]["y"])
            if intersect(A, B, C, D):
                crosses = True
                break
        
        if not crosses:
            edges.append([u, v])
            
    # scramble nodes to entangle them
    for i in range(num_nodes):
        nodes[i]["x"] = random.uniform(0.1, 0.9)
        nodes[i]["y"] = random.uniform(0.1, 0.9)
        
    return nodes, edges

levels = []
for i in range(1, 31):
    num_nodes = 4 + (i // 2)
    nodes, edges = generate_planar_graph(num_nodes)
    levels.append({
        "id": i,
        "nodes": nodes,
        "edges": edges
    })

with open("lib/planarity.json", "w") as f:
    json.dump({"levels": levels}, f, indent=2)

print("done")
