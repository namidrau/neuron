import json

with open("lib/target_digits.json", "r") as f:
    data = json.load(f)

for level in data["game_levels"]:
    seq = level["solution"]["sequence"]
    nums_in_seq = [int(x) for x in seq if x.isdigit()]
    level["numbers"] = nums_in_seq

with open("lib/target_digits.json", "w") as f:
    json.dump(data, f, indent=2)

print("done")
