from collections import deque
import heapq
import random

def bfs(grid, start, target):
    rows = len(grid)
    cols = len(grid[0])
    queue = deque([start])
    visited = set()
    visited.add(tuple(start))
    parent_map = {}
    steps = []

    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)] # Up, Down, Left, Right

    found = False
    
    while queue:
        curr = queue.popleft()
        r, c = curr
        
        # Don't mark start as visited visually immediately if we want to keep it distinct, 
        # but for algorithm correctness we track it.
        # Front end usually handles start/end distinctness.
        if curr != start and curr != target:
            steps.append({"r": r, "c": c, "type": "visited"})
        
        if r == target[0] and c == target[1]:
            found = True
            break
        
        for dr, dc in directions:
            nr, nc = r + dr, c + dc
            
            if 0 <= nr < rows and 0 <= nc < cols:
                if (nr, nc) not in visited and grid[nr][nc] != 'wall':
                    visited.add((nr, nc))
                    parent_map[(nr, nc)] = (r, c)
                    queue.append((nr, nc))
    
    if found:
        # Reconstruct path
        path = []
        curr = target
        while curr in parent_map:
            curr = parent_map[curr]
            if curr != start:
                path.append(curr)
        
        for r, c in reversed(path):
            steps.append({"r": r, "c": c, "type": "path"})
            
    return steps

def dfs(grid, start, target):
    rows = len(grid)
    cols = len(grid[0])
    stack = [start]
    visited = set()
    visited.add(tuple(start))
    parent_map = {}
    steps = []

    directions = [(-1, 0), (0, 1), (1, 0), (0, -1)] # Up, Right, Down, Left (Standard DFS order usually)

    found = False
    
    while stack:
        curr = stack.pop()
        r, c = curr
        
        if curr != start and curr != target:
            steps.append({"r": r, "c": c, "type": "visited"})
        
        if r == target[0] and c == target[1]:
            found = True
            break
        
        # Determine neighbors to push to stack
        # To visit Up, Right, Down, Left, we strictly push in reverse order: Left, Down, Right, Up
        # But for 'best' logic, simple iterating is fine, standard DFS is not strictly defined on neighbor order
        for dr, dc in directions:
            nr, nc = r + dr, c + dc
            
            if 0 <= nr < rows and 0 <= nc < cols:
                if (nr, nc) not in visited and grid[nr][nc] != 'wall':
                    visited.add((nr, nc))
                    parent_map[(nr, nc)] = (r, c)
                    stack.append((nr, nc))

    if found:
        path = []
        curr = target
        while curr in parent_map:
            curr = parent_map[curr]
            if curr != start:
                path.append(curr)
        
        for r, c in reversed(path):
            steps.append({"r": r, "c": c, "type": "path"})
            
    return steps

def dijkstra(grid, start, target):
    # Dijkstra acts like BFS on unweighted grid, but using Priority Queue
    rows = len(grid)
    cols = len(grid[0])
    
    pq = [(0, start)] # (distance, (r, c))
    distances = {tuple(start): 0}
    parent_map = {}
    visited = set()
    steps = []
    
    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]

    found = False

    while pq:
        d, curr = heapq.heappop(pq)
        r, c = curr
        
        if curr in visited:
            continue
        visited.add(curr)
        
        if curr != start and curr != target:
            steps.append({"r": r, "c": c, "type": "visited"})

        if r == target[0] and c == target[1]:
            found = True
            break
            
        for dr, dc in directions:
            nr, nc = r + dr, c + dc
            
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != 'wall':
                new_dist = d + 1
                if new_dist < distances.get((nr, nc), float('inf')):
                    distances[(nr, nc)] = new_dist
                    parent_map[(nr, nc)] = (r, c)
                    heapq.heappush(pq, (new_dist, (nr, nc)))
    
    if found:
        path = []
        curr = target
        while curr in parent_map:
            curr = parent_map[curr]
            if curr != start:
                path.append(curr)
        for r, c in reversed(path):
            steps.append({"r": r, "c": c, "type": "path"})
            
    return steps

def astar(grid, start, target):
    rows = len(grid)
    cols = len(grid[0])
    
    count = 0
    start_tuple = tuple(start)
    target_tuple = tuple(target)
    
    # Priority Queue tuple: (f_score, count, node)
    # count is used to break ties (FIFO behavior for ties helps aesthetics sometimes)
    pq = [(0, count, start_tuple)]
    
    g_score = {start_tuple: 0}
    f_score = {start_tuple: heuristic(start_tuple, target_tuple)}
    
    parent_map = {}
    open_set_hash = {start_tuple}
    visited = set()
    steps = []
    
    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]

    found = False

    while pq:
        _, _, curr = heapq.heappop(pq)
        open_set_hash.discard(curr)
        visited.add(curr)
        
        r, c = curr
        
        if curr != start_tuple and curr != target_tuple:
            steps.append({"r": r, "c": c, "type": "visited"})

        if curr == target_tuple:
            found = True
            break
            
        for dr, dc in directions:
            nr, nc = r + dr, c + dc
            neighbor = (nr, nc)
            
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != 'wall':
                temp_g_score = g_score[curr] + 1
                
                if temp_g_score < g_score.get(neighbor, float('inf')):
                    parent_map[neighbor] = curr
                    g_score[neighbor] = temp_g_score
                    f_score[neighbor] = temp_g_score + heuristic(neighbor, target_tuple)
                    
                    if neighbor not in open_set_hash:
                        count += 1
                        heapq.heappush(pq, (f_score[neighbor], count, neighbor))
                        open_set_hash.add(neighbor)
                        
    if found:
        path = []
        curr = target_tuple
        while curr in parent_map:
            curr = parent_map[curr]
            if curr != start_tuple:
                path.append(curr)
        for r, c in reversed(path):
            steps.append({"r": r, "c": c, "type": "path"})
            
    return steps

def heuristic(p1, p2):
    # Manhattan distance
    return abs(p1[0] - p2[0]) + abs(p1[1] - p2[1])

def greedy_best_first_search(grid, start, target):
    rows = len(grid)
    cols = len(grid[0])
    
    pq = [(heuristic(start, target), start)] # (h_score, node)
    visited = set()
    visited.add(tuple(start))
    parent_map = {}
    steps = []
    
    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    found = False
    
    while pq:
        h, curr = heapq.heappop(pq)
        r, c = curr
        
        if curr != start and curr != target:
            steps.append({"r": r, "c": c, "type": "visited"})
        
        if r == target[0] and c == target[1]:
            found = True
            break
            
        for dr, dc in directions:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != 'wall' and (nr, nc) not in visited:
                visited.add((nr, nc))
                parent_map[(nr, nc)] = (r, c)
                heapq.heappush(pq, (heuristic((nr, nc), target), (nr, nc)))
                
    if found:
        path = []
        curr = target
        while curr in parent_map:
            curr = parent_map[curr]
            if curr != start:
                path.append(curr)
        for r, c in reversed(path):
            steps.append({"r": r, "c": c, "type": "path"})
            
    return steps

def bidirectional_bfs(grid, start, target):
    rows = len(grid)
    cols = len(grid[0])
    
    q_start = deque([start])
    q_end = deque([target])
    
    visited_start = {tuple(start): None}
    visited_end = {tuple(target): None}
    
    steps = []
    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    
    intersection = None
    
    while q_start and q_end:
        # Expand Start
        if q_start:
            curr = q_start.popleft()
            r, c = curr
            if curr != start and curr != target:
                steps.append({"r": r, "c": c, "type": "visited_start"}) # Custom type for frontend? or just visited
            
            if curr in visited_end:
                intersection = curr
                break
                
            for dr, dc in directions:
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != 'wall' and (nr, nc) not in visited_start:
                    visited_start[(nr, nc)] = curr
                    q_start.append((nr, nc))

        # Expand End
        if q_end:
            curr = q_end.popleft()
            r, c = curr
            if curr != start and curr != target:
                steps.append({"r": r, "c": c, "type": "visited_end"}) # Distinction helps visualize meeting
            
            if curr in visited_start:
                intersection = curr
                break
                
            for dr, dc in directions:
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != 'wall' and (nr, nc) not in visited_end:
                    visited_end[(nr, nc)] = curr
                    q_end.append((nr, nc))
                    
    if intersection:
        # Reconstruct path from start to intersection
        path = []
        curr = intersection
        while curr != start:
            path.append(curr)
            curr = visited_start[curr]
        path.reverse()
        
        # Path from intersection to end
        curr = visited_end[intersection]
        while curr != target:
            path.append(curr)
            curr = visited_end[curr]
            
        for r, c in path:
            steps.append({"r": r, "c": c, "type": "path"})
            
    return steps

def recursive_division_maze(rows, cols):
    # Start with empty grid (all walls or all empty? Usually walls for prims, empty for recursive division)
    # Let's do recursive division: Start all empty, add walls.
    
    walls = []
    


    # Simple wrapper to match expected walls output
    # Actually recursive division is easier if we just iterate logic.
    # Let's stick to a simpler logic:
    # 1. Outer walls are handled by grid bounds usually, but we can return internal walls.
    
    # Let's use a simpler randomized recursive division
    
    def generate_walls(r1, c1, r2, c2, orientation):
        if r2 - r1 < 2 or c2 - c1 < 2:
            return

        horizontal = orientation == 0
        
        if horizontal:
            # Horizontal Wall
            wall_r = random.randint(r1 + 1, r2 - 1)
            gap_c = random.randint(c1, c2)
            
            for c in range(c1, c2 + 1):
                if c != gap_c:
                    walls.append((wall_r, c))
            
            generate_walls(r1, c1, wall_r - 1, c2, 1) # Top
            generate_walls(wall_r + 1, c1, r2, c2, 1) # Bottom
            
        else:
            # Vertical Wall
            wall_c = random.randint(c1 + 1, c2 - 1)
            gap_r = random.randint(r1, r2)
            
            for r in range(r1, r2 + 1):
                if r != gap_r:
                    walls.append((r, wall_c))
            
            generate_walls(r1, c1, r2, wall_c - 1, 0) # Left
            generate_walls(r1, wall_c + 1, r2, c2, 0) # Right

    generate_walls(0, 0, rows - 1, cols - 1, random.choice([0, 1]))
    return walls

