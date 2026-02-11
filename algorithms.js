// Algorithm Data for AlgoViz Pro
const algorithms = {
    // SEARCHING ALGORITHMS
    binary: {
        name: "Binary Search",
        category: "searching",
        icon: "🔍",
        description: "Fast searching in sorted arrays by repeatedly dividing the search interval in half.",
        timeComplexity: "O(log n)",
        spaceComplexity: "O(1)",
        explanation: `
            <h3>How Binary Search Works</h3>
            <p>Binary Search is an efficient algorithm for finding an element in a <strong>sorted array</strong>. It works by repeatedly dividing the search interval in half.</p>
            
            <h3>Algorithm Steps</h3>
            <ol>
                <li>Start with the middle element of the sorted array</li>
                <li>If target equals middle element, we found it!</li>
                <li>If target is less than middle, search the left half</li>
                <li>If target is greater than middle, search the right half</li>
                <li>Repeat until element is found or interval is empty</li>
            </ol>
            
            <h3>Key Properties</h3>
            <ul>
                <li><strong>Requirement:</strong> Array must be sorted</li>
                <li><strong>Time Complexity:</strong> O(log n) - extremely efficient</li>
                <li><strong>Space Complexity:</strong> O(1) iterative, O(log n) recursive</li>
            </ul>
            
            <div class="use-case">
                <h4>🎯 Real-World Applications</h4>
                <p>Used in database indexing, dictionary lookup, finding elements in sorted lists, and debugging (git bisect).</p>
            </div>
        `,
        code: `def binary_search(arr, target):
    """
    Binary Search Algorithm
    Time Complexity: O(log n)
    Space Complexity: O(1)
    
    Args:
        arr: Sorted array to search in
        target: Element to find
    
    Returns:
        Index of target if found, -1 otherwise
    """
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = left + (right - left) // 2  # Avoid overflow
        
        if arr[mid] == target:
            return mid  # Element found
        elif arr[mid] < target:
            left = mid + 1  # Search right half
        else:
            right = mid - 1  # Search left half
    
    return -1  # Element not found


# Recursive version
def binary_search_recursive(arr, target, left, right):
    """Recursive implementation of Binary Search"""
    if left > right:
        return -1
    
    mid = left + (right - left) // 2
    
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        return binary_search_recursive(arr, target, mid + 1, right)
    else:
        return binary_search_recursive(arr, target, left, mid - 1)


# Example usage
if __name__ == "__main__":
    arr = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]
    target = 7
    
    result = binary_search(arr, target)
    if result != -1:
        print(f"Element {target} found at index {result}")
    else:
        print(f"Element {target} not found")`
    },

    linear: {
        name: "Linear Search",
        category: "searching",
        icon: "📋",
        description: "Simple search that checks each element sequentially until the target is found.",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        explanation: `
            <h3>How Linear Search Works</h3>
            <p>Linear Search is the simplest searching algorithm. It sequentially checks each element until the target is found or the list ends.</p>
            
            <h3>Algorithm Steps</h3>
            <ol>
                <li>Start from the first element</li>
                <li>Compare current element with target</li>
                <li>If match found, return the index</li>
                <li>If not, move to the next element</li>
                <li>Repeat until found or end of array</li>
            </ol>
            
            <h3>Key Properties</h3>
            <ul>
                <li><strong>Works on:</strong> Both sorted and unsorted arrays</li>
                <li><strong>Best Case:</strong> O(1) - element at first position</li>
                <li><strong>Worst Case:</strong> O(n) - element at last position or not present</li>
            </ul>
            
            <div class="use-case">
                <h4>🎯 Real-World Applications</h4>
                <p>Used for small datasets, unsorted data, or when simplicity is preferred over speed.</p>
            </div>
        `,
        code: `def linear_search(arr, target):
    """
    Linear Search Algorithm
    Time Complexity: O(n)
    Space Complexity: O(1)
    
    Args:
        arr: Array to search in (can be unsorted)
        target: Element to find
    
    Returns:
        Index of target if found, -1 otherwise
    """
    for i in range(len(arr)):
        if arr[i] == target:
            return i  # Element found
    
    return -1  # Element not found


def linear_search_all(arr, target):
    """Find all occurrences of target"""
    indices = []
    for i in range(len(arr)):
        if arr[i] == target:
            indices.append(i)
    return indices


# Example usage
if __name__ == "__main__":
    arr = [64, 34, 25, 12, 22, 11, 90, 22]
    target = 22
    
    result = linear_search(arr, target)
    if result != -1:
        print(f"Element {target} found at index {result}")
    else:
        print(f"Element {target} not found")
    
    # Find all occurrences
    all_indices = linear_search_all(arr, target)
    print(f"All occurrences of {target}: {all_indices}")`
    },

    // SORTING ALGORITHMS
    bubble: {
        name: "Bubble Sort",
        category: "sorting",
        icon: "🫧",
        description: "Beginner-friendly sorting that repeatedly swaps adjacent elements if they're in wrong order.",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
        explanation: `
            <h3>How Bubble Sort Works</h3>
            <p>Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they're in the wrong order. The largest elements "bubble up" to the end.</p>
            
            <h3>Algorithm Steps</h3>
            <ol>
                <li>Compare adjacent elements</li>
                <li>Swap if left > right</li>
                <li>Move to next pair</li>
                <li>Repeat until no swaps needed</li>
            </ol>
            
            <h3>Key Properties</h3>
            <ul>
                <li><strong>Stable:</strong> Equal elements maintain relative order</li>
                <li><strong>In-place:</strong> O(1) extra space</li>
                <li><strong>Best Case:</strong> O(n) when already sorted</li>
            </ul>
            
            <div class="use-case">
                <h4>🎯 When to Use</h4>
                <p>Educational purposes and very small datasets. Not recommended for production use.</p>
            </div>
        `,
        code: `def bubble_sort(arr):
    """
    Bubble Sort Algorithm
    Time Complexity: O(n²)
    Space Complexity: O(1)
    """
    n = len(arr)
    
    for i in range(n):
        swapped = False
        
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        
        # Optimization: if no swaps, array is sorted
        if not swapped:
            break
    
    return arr


# Example usage
if __name__ == "__main__":
    arr = [64, 34, 25, 12, 22, 11, 90]
    print(f"Original: {arr}")
    print(f"Sorted: {bubble_sort(arr.copy())}")`
    },

    selection: {
        name: "Selection Sort",
        category: "sorting",
        icon: "👆",
        description: "Repeatedly finds the minimum element and places it at the beginning.",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
        explanation: `
            <h3>How Selection Sort Works</h3>
            <p>Selection Sort divides the array into sorted and unsorted parts. It repeatedly selects the minimum element from the unsorted part and moves it to the sorted part.</p>
            
            <h3>Algorithm Steps</h3>
            <ol>
                <li>Find minimum in unsorted portion</li>
                <li>Swap with first unsorted element</li>
                <li>Move boundary one element right</li>
                <li>Repeat until fully sorted</li>
            </ol>
            
            <div class="use-case">
                <h4>🎯 When to Use</h4>
                <p>When memory writes are expensive (makes minimum swaps: O(n)).</p>
            </div>
        `,
        code: `def selection_sort(arr):
    """
    Selection Sort Algorithm
    Time Complexity: O(n²)
    Space Complexity: O(1)
    """
    n = len(arr)
    
    for i in range(n):
        min_idx = i
        
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    
    return arr


# Example usage
if __name__ == "__main__":
    arr = [64, 25, 12, 22, 11]
    print(f"Sorted: {selection_sort(arr.copy())}")`
    },

    insertion: {
        name: "Insertion Sort",
        category: "sorting",
        icon: "📥",
        description: "Builds sorted array one element at a time. Efficient for small datasets.",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
        explanation: `
            <h3>How Insertion Sort Works</h3>
            <p>Insertion Sort builds the final sorted array one item at a time. It picks each element and inserts it into its correct position among the previously sorted elements.</p>
            
            <h3>Key Properties</h3>
            <ul>
                <li><strong>Best Case:</strong> O(n) when nearly sorted</li>
                <li><strong>Stable & Adaptive</strong></li>
                <li><strong>Online:</strong> Can sort as data arrives</li>
            </ul>
            
            <div class="use-case">
                <h4>🎯 When to Use</h4>
                <p>Small datasets, nearly sorted arrays, or as part of hybrid algorithms like Timsort.</p>
            </div>
        `,
        code: `def insertion_sort(arr):
    """
    Insertion Sort Algorithm
    Time: O(n²), Best: O(n)
    Space: O(1)
    """
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        
        arr[j + 1] = key
    
    return arr


# Example
arr = [12, 11, 13, 5, 6]
print(f"Sorted: {insertion_sort(arr.copy())}")`
    },

    merge: {
        name: "Merge Sort",
        category: "sorting",
        icon: "🔀",
        description: "Divide and conquer algorithm with guaranteed O(n log n) performance.",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        explanation: `
            <h3>How Merge Sort Works</h3>
            <p>Merge Sort uses <strong>divide and conquer</strong>: divide array into halves, recursively sort each half, then merge the sorted halves.</p>
            
            <h3>Algorithm Steps</h3>
            <ol>
                <li>Divide array into two halves</li>
                <li>Recursively sort each half</li>
                <li>Merge the sorted halves</li>
            </ol>
            
            <div class="use-case">
                <h4>🎯 Real-World Applications</h4>
                <p>External sorting, linked lists, and when stable sorting is required. Used in Python's Timsort.</p>
            </div>
        `,
        code: `def merge_sort(arr):
    """
    Merge Sort Algorithm
    Time: O(n log n)
    Space: O(n)
    """
    if len(arr) <= 1:
        return arr
    
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    
    return merge(left, right)


def merge(left, right):
    """Merge two sorted arrays"""
    result = []
    i = j = 0
    
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    
    result.extend(left[i:])
    result.extend(right[j:])
    return result


# Example
arr = [38, 27, 43, 3, 9, 82, 10]
print(f"Sorted: {merge_sort(arr)}")`
    },

    quick: {
        name: "Quick Sort",
        category: "sorting",
        icon: "⚡",
        description: "Very fast in practice. Used in many standard libraries.",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(log n)",
        explanation: `
            <h3>How Quick Sort Works</h3>
            <p>Quick Sort picks a pivot, partitions array around it (smaller left, larger right), then recursively sorts partitions.</p>
            
            <h3>Key Properties</h3>
            <ul>
                <li><strong>Average:</strong> O(n log n)</li>
                <li><strong>Worst:</strong> O(n²) with bad pivot</li>
                <li><strong>In-place:</strong> Low memory</li>
            </ul>
            
            <div class="use-case">
                <h4>🎯 Real-World Applications</h4>
                <p>Default sort in C, C++, Java. Very cache-efficient.</p>
            </div>
        `,
        code: `def quick_sort(arr, low=0, high=None):
    """
    Quick Sort Algorithm
    Time: O(n log n) avg, O(n²) worst
    Space: O(log n)
    """
    if high is None:
        high = len(arr) - 1
    
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)
    
    return arr


def partition(arr, low, high):
    """Lomuto partition scheme"""
    pivot = arr[high]
    i = low - 1
    
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1


# Example
arr = [10, 7, 8, 9, 1, 5]
print(f"Sorted: {quick_sort(arr.copy())}")`
    },

    heap: {
        name: "Heap Sort",
        category: "sorting",
        icon: "🏔️",
        description: "Uses binary heap data structure for guaranteed O(n log n) sorting.",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(1)",
        explanation: `
            <h3>How Heap Sort Works</h3>
            <p>Heap Sort builds a max heap, then repeatedly extracts the maximum and rebuilds the heap.</p>
            
            <h3>Key Properties</h3>
            <ul>
                <li><strong>Guaranteed:</strong> O(n log n) always</li>
                <li><strong>In-place:</strong> O(1) space</li>
                <li><strong>Not stable</strong></li>
            </ul>
            
            <div class="use-case">
                <h4>🎯 When to Use</h4>
                <p>When guaranteed performance and minimal space is needed.</p>
            </div>
        `,
        code: `def heap_sort(arr):
    """
    Heap Sort Algorithm
    Time: O(n log n)
    Space: O(1)
    """
    n = len(arr)
    
    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    
    # Extract elements
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)
    
    return arr


def heapify(arr, n, i):
    """Maintain heap property"""
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2
    
    if left < n and arr[left] > arr[largest]:
        largest = left
    if right < n and arr[right] > arr[largest]:
        largest = right
    
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)


# Example
arr = [12, 11, 13, 5, 6, 7]
print(f"Sorted: {heap_sort(arr.copy())}")`
    },

    // GRAPH ALGORITHMS
    bfs: {
        name: "Breadth First Search",
        category: "graph",
        icon: "🌊",
        description: "Level-wise graph traversal. Used for shortest path in unweighted graphs.",
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V)",
        explanation: `
            <h3>How BFS Works</h3>
            <p>BFS explores all neighbors at current depth before moving deeper. Uses a queue data structure.</p>
            
            <h3>Key Properties</h3>
            <ul>
                <li>Finds shortest path in unweighted graphs</li>
                <li>Level-order traversal</li>
                <li>Uses Queue (FIFO)</li>
            </ul>
            
            <div class="use-case">
                <h4>🎯 Applications</h4>
                <p>Shortest path, social networks, web crawlers, GPS navigation.</p>
            </div>
        `,
        code: `from collections import deque

def bfs(graph, start):
    """
    Breadth First Search
    Time: O(V + E)
    Space: O(V)
    """
    visited = set([start])
    queue = deque([start])
    order = []
    
    while queue:
        vertex = queue.popleft()
        order.append(vertex)
        
        for neighbor in graph[vertex]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    
    return order


def bfs_shortest_path(graph, start, end):
    """Find shortest path using BFS"""
    queue = deque([(start, [start])])
    visited = set([start])
    
    while queue:
        vertex, path = queue.popleft()
        
        if vertex == end:
            return path
        
        for neighbor in graph[vertex]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, path + [neighbor]))
    
    return None


# Example
graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F'],
    'D': ['B'],
    'E': ['B', 'F'],
    'F': ['C', 'E']
}
print(f"BFS: {bfs(graph, 'A')}")`
    },

    dfs: {
        name: "Depth First Search",
        category: "graph",
        icon: "🔽",
        description: "Explores as far as possible before backtracking. Used in maze solving.",
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V)",
        explanation: `
            <h3>How DFS Works</h3>
            <p>DFS explores as deep as possible along each branch before backtracking. Uses stack or recursion.</p>
            
            <h3>Key Properties</h3>
            <ul>
                <li>Uses Stack (LIFO) or recursion</li>
                <li>Memory efficient for deep graphs</li>
                <li>Good for cycle detection</li>
            </ul>
            
            <div class="use-case">
                <h4>🎯 Applications</h4>
                <p>Topological sort, cycle detection, maze solving, pathfinding.</p>
            </div>
        `,
        code: `def dfs_recursive(graph, start, visited=None):
    """DFS using recursion"""
    if visited is None:
        visited = set()
    
    visited.add(start)
    result = [start]
    
    for neighbor in graph[start]:
        if neighbor not in visited:
            result.extend(dfs_recursive(graph, neighbor, visited))
    
    return result


def dfs_iterative(graph, start):
    """DFS using stack"""
    visited = set()
    stack = [start]
    result = []
    
    while stack:
        vertex = stack.pop()
        if vertex not in visited:
            visited.add(vertex)
            result.append(vertex)
            stack.extend(reversed(graph[vertex]))
    
    return result


# Example
graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F'],
    'D': ['B'],
    'E': ['B', 'F'],
    'F': ['C', 'E']
}
print(f"DFS: {dfs_iterative(graph, 'A')}")`
    },

    dijkstra: {
        name: "Dijkstra's Algorithm",
        category: "graph",
        icon: "🗺️",
        description: "Finds shortest path in weighted graphs. Used in GPS and maps.",
        timeComplexity: "O((V+E) log V)",
        spaceComplexity: "O(V)",
        explanation: `
            <h3>How Dijkstra's Works</h3>
            <p>Dijkstra's algorithm finds the shortest path from a source to all vertices in a weighted graph with non-negative weights.</p>
            
            <h3>Key Properties</h3>
            <ul>
                <li>Only works with non-negative weights</li>
                <li>Uses priority queue for efficiency</li>
                <li>Greedy algorithm</li>
            </ul>
            
            <div class="use-case">
                <h4>🎯 Applications</h4>
                <p>Google Maps, GPS navigation, network routing protocols.</p>
            </div>
        `,
        code: `import heapq

def dijkstra(graph, start):
    """
    Dijkstra's Shortest Path
    Time: O((V+E) log V)
    """
    distances = {v: float('inf') for v in graph}
    distances[start] = 0
    pq = [(0, start)]
    parent = {start: None}
    
    while pq:
        curr_dist, u = heapq.heappop(pq)
        
        if curr_dist > distances[u]:
            continue
        
        for v, weight in graph[u]:
            distance = curr_dist + weight
            if distance < distances[v]:
                distances[v] = distance
                parent[v] = u
                heapq.heappush(pq, (distance, v))
    
    return distances, parent


# Example
graph = {
    'A': [('B', 4), ('C', 2)],
    'B': [('C', 1), ('D', 5)],
    'C': [('D', 8), ('E', 10)],
    'D': [('E', 2)],
    'E': []
}
dist, _ = dijkstra(graph, 'A')
print(f"Distances: {dist}")`
    },

    bellman: {
        name: "Bellman-Ford Algorithm",
        category: "graph",
        icon: "🔄",
        description: "Handles negative edge weights. Detects negative cycles.",
        timeComplexity: "O(V × E)",
        spaceComplexity: "O(V)",
        explanation: `
            <h3>How Bellman-Ford Works</h3>
            <p>Relaxes all edges V-1 times and can detect negative cycles.</p>
            
            <h3>Key Properties</h3>
            <ul>
                <li>Handles negative weights</li>
                <li>Detects negative cycles</li>
                <li>Slower than Dijkstra</li>
            </ul>
            
            <div class="use-case">
                <h4>🎯 Applications</h4>
                <p>Currency arbitrage, network routing (RIP protocol).</p>
            </div>
        `,
        code: `def bellman_ford(vertices, edges, start):
    """
    Bellman-Ford Algorithm
    Time: O(V × E)
    """
    dist = {v: float('inf') for v in vertices}
    dist[start] = 0
    
    # Relax edges V-1 times
    for _ in range(len(vertices) - 1):
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    
    # Check for negative cycles
    for u, v, w in edges:
        if dist[u] + w < dist[v]:
            return None  # Negative cycle
    
    return dist


# Example
vertices = ['A', 'B', 'C', 'D']
edges = [
    ('A', 'B', 4), ('A', 'C', 2),
    ('B', 'C', -1), ('C', 'D', 3)
]
print(f"Distances: {bellman_ford(vertices, edges, 'A')}")`
    },

    kruskal: {
        name: "Kruskal's Algorithm",
        category: "graph",
        icon: "🌲",
        description: "Finds Minimum Spanning Tree using edge sorting and Union-Find.",
        timeComplexity: "O(E log E)",
        spaceComplexity: "O(V)",
        explanation: `
            <h3>How Kruskal's Works</h3>
            <p>Sort edges by weight, add each edge if it doesn't create a cycle (using Union-Find).</p>
            
            <div class="use-case">
                <h4>🎯 Applications</h4>
                <p>Network design, clustering, circuit design.</p>
            </div>
        `,
        code: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
    
    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]
    
    def union(self, x, y):
        px, py = self.find(x), self.find(y)
        if px == py:
            return False
        if self.rank[px] < self.rank[py]:
            px, py = py, px
        self.parent[py] = px
        if self.rank[px] == self.rank[py]:
            self.rank[px] += 1
        return True


def kruskal(n, edges):
    """
    Kruskal's MST Algorithm
    Time: O(E log E)
    """
    edges.sort(key=lambda x: x[2])
    uf = UnionFind(n)
    mst = []
    
    for u, v, w in edges:
        if uf.union(u, v):
            mst.append((u, v, w))
    
    return mst


# Example
edges = [(0,1,10), (0,2,6), (0,3,5), (1,3,15), (2,3,4)]
print(f"MST: {kruskal(4, edges)}")`
    },

    prim: {
        name: "Prim's Algorithm",
        category: "graph",
        icon: "🌳",
        description: "Finds Minimum Spanning Tree. Efficient for dense graphs.",
        timeComplexity: "O(E log V)",
        spaceComplexity: "O(V)",
        explanation: `
            <h3>How Prim's Works</h3>
            <p>Start from any vertex, repeatedly add the minimum edge connecting the tree to a new vertex.</p>
            
            <div class="use-case">
                <h4>🎯 Applications</h4>
                <p>Network design, approximation algorithms, maze generation.</p>
            </div>
        `,
        code: `import heapq

def prim(graph, start=0):
    """
    Prim's MST Algorithm
    Time: O(E log V)
    """
    n = len(graph)
    visited = [False] * n
    mst = []
    pq = [(0, start, -1)]  # (weight, vertex, parent)
    total = 0
    
    while pq and len(mst) < n:
        w, u, parent = heapq.heappop(pq)
        
        if visited[u]:
            continue
        
        visited[u] = True
        total += w
        
        if parent != -1:
            mst.append((parent, u, w))
        
        for v, weight in graph[u]:
            if not visited[v]:
                heapq.heappush(pq, (weight, v, u))
    
    return mst, total


# Example
graph = {
    0: [(1, 4), (2, 3)],
    1: [(0, 4), (2, 1), (3, 2)],
    2: [(0, 3), (1, 1), (3, 4)],
    3: [(1, 2), (2, 4)]
}
mst, cost = prim(graph)
print(f"MST: {mst}, Cost: {cost}")`
    },

    // DYNAMIC PROGRAMMING
    fibonacci: {
        name: "Fibonacci (DP)",
        category: "dp",
        icon: "🔢",
        description: "Classic DP example showing memoization and tabulation techniques.",
        timeComplexity: "O(n)",
        spaceComplexity: "O(n) / O(1)",
        explanation: `
            <h3>Fibonacci with Dynamic Programming</h3>
            <p>The Fibonacci sequence demonstrates how DP transforms O(2^n) to O(n) using memoization or tabulation.</p>
            
            <div class="use-case">
                <h4>🎯 DP Concepts</h4>
                <p>Overlapping subproblems, optimal substructure, memoization vs tabulation.</p>
            </div>
        `,
        code: `# Memoization (Top-Down)
def fib_memo(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib_memo(n-1, memo) + fib_memo(n-2, memo)
    return memo[n]


# Tabulation (Bottom-Up)
def fib_tab(n):
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]


# Space Optimized O(1)
def fib_optimized(n):
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b


print(f"Fib(10): {fib_optimized(10)}")`
    },

    knapsack: {
        name: "0/1 Knapsack",
        category: "dp",
        icon: "🎒",
        description: "Classic optimization problem. Maximize value within weight limit.",
        timeComplexity: "O(n × W)",
        spaceComplexity: "O(n × W)",
        explanation: `
            <h3>0/1 Knapsack Problem</h3>
            <p>Given items with weights and values, find maximum value that fits in a knapsack of capacity W.</p>
            
            <h3>Key Insight</h3>
            <p>For each item, we decide to include or exclude it based on what maximizes value.</p>
            
            <div class="use-case">
                <h4>🎯 Applications</h4>
                <p>Resource allocation, portfolio optimization, cargo loading.</p>
            </div>
        `,
        code: `def knapsack(weights, values, capacity):
    """
    0/1 Knapsack Problem
    Time: O(n × W)
    Space: O(n × W)
    """
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    
    for i in range(1, n + 1):
        for w in range(capacity + 1):
            if weights[i-1] <= w:
                dp[i][w] = max(
                    dp[i-1][w],
                    dp[i-1][w - weights[i-1]] + values[i-1]
                )
            else:
                dp[i][w] = dp[i-1][w]
    
    return dp[n][capacity]


# Space Optimized O(W)
def knapsack_optimized(weights, values, capacity):
    dp = [0] * (capacity + 1)
    
    for i in range(len(weights)):
        for w in range(capacity, weights[i] - 1, -1):
            dp[w] = max(dp[w], dp[w - weights[i]] + values[i])
    
    return dp[capacity]


# Example
weights = [2, 3, 4, 5]
values = [3, 4, 5, 6]
capacity = 5
print(f"Max value: {knapsack(weights, values, capacity)}")`
    },

    lcs: {
        name: "Longest Common Subsequence",
        category: "dp",
        icon: "📝",
        description: "Find longest subsequence common to two sequences.",
        timeComplexity: "O(m × n)",
        spaceComplexity: "O(m × n)",
        explanation: `
            <h3>Longest Common Subsequence</h3>
            <p>Find the longest sequence that appears in both strings in the same relative order (not necessarily contiguous).</p>
            
            <div class="use-case">
                <h4>🎯 Applications</h4>
                <p>Git diff, DNA sequence alignment, file comparison.</p>
            </div>
        `,
        code: `def lcs(s1, s2):
    """
    Longest Common Subsequence
    Time: O(m × n)
    Space: O(m × n)
    """
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    
    # Reconstruct LCS
    lcs_str = []
    i, j = m, n
    while i > 0 and j > 0:
        if s1[i-1] == s2[j-1]:
            lcs_str.append(s1[i-1])
            i -= 1
            j -= 1
        elif dp[i-1][j] > dp[i][j-1]:
            i -= 1
        else:
            j -= 1
    
    return dp[m][n], ''.join(reversed(lcs_str))


# Example
s1, s2 = "ABCDGH", "AEDFHR"
length, seq = lcs(s1, s2)
print(f"LCS: '{seq}', Length: {length}")`
    }
};

// Get algorithms by category
function getAlgorithmsByCategory(category) {
    return Object.entries(algorithms)
        .filter(([_, algo]) => algo.category === category)
        .map(([key, algo]) => ({ key, ...algo }));
}

// Export for use in other modules
window.algorithms = algorithms;
window.getAlgorithmsByCategory = getAlgorithmsByCategory;
