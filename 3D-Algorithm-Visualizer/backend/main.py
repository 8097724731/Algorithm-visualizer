from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Any
import uvicorn
import pathfinding_logic
import sorting_logic

app = FastAPI()

# Allow CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GridRequest(BaseModel):
    grid: List[List[str]]
    start: List[int]
    target: List[int]
    algorithm: str
    allowDiagonal: bool = False

class MazeRequest(BaseModel):
    rows: int
    cols: int
    type: str = "recursive"

class SortRequest(BaseModel):
    array: List[int]
    algorithm: str

@app.get("/")
def read_root():
    return {"message": "Algorithm Visualizer Backend Running"}

@app.post("/solve/pathfinding")
def solve_pathfinding(req: GridRequest):
    print(f"Solving pathfinding... Algo: {req.algorithm}, Start: {req.start}, Target: {req.target}")
    
    if req.algorithm == "bfs":
        steps = pathfinding_logic.bfs(req.grid, tuple(req.start), tuple(req.target))
    elif req.algorithm == "dfs":
        steps = pathfinding_logic.dfs(req.grid, tuple(req.start), tuple(req.target))
    elif req.algorithm == "dijkstra":
        steps = pathfinding_logic.dijkstra(req.grid, tuple(req.start), tuple(req.target))
    elif req.algorithm == "astar":
        steps = pathfinding_logic.astar(req.grid, tuple(req.start), tuple(req.target))
    elif req.algorithm == "greedy":
        steps = pathfinding_logic.greedy_best_first_search(req.grid, tuple(req.start), tuple(req.target))
    elif req.algorithm == "bidirectional":
        steps = pathfinding_logic.bidirectional_bfs(req.grid, tuple(req.start), tuple(req.target))
    else:
        raise HTTPException(status_code=400, detail="Unknown algorithm")
        
    return {"steps": steps}

@app.post("/maze/generate")
def generate_maze(req: MazeRequest):
    print(f"Generating maze... Type: {req.type}")
    if req.type == "recursive":
        walls = pathfinding_logic.recursive_division_maze(req.rows, req.cols)
    else:
        # Fallback or other types (e.g. prims)
        walls = []
        
    return {"walls": walls}

@app.post("/solve/sorting")
def solve_sorting(req: SortRequest):
    print(f"Solving sorting... Algo: {req.algorithm}, Array Len: {len(req.array)}")
    
    # Copy array to avoid mutating input in place if we were caching, 
    # though valid per request usually
    arr_copy = req.array[:]
    
    if req.algorithm == "merge":
        steps = sorting_logic.merge_sort(arr_copy)
    elif req.algorithm == "quick":
        steps = sorting_logic.quick_sort(arr_copy)
    else:
        raise HTTPException(status_code=400, detail="Unknown algorithm")
        
    return {"steps": steps}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
