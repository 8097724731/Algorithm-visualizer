
def merge_sort(array):
    steps = []
    _merge_sort_helper(array, 0, len(array) - 1, steps, list(array))
    steps.append({"type": "done"})
    return steps

def _merge_sort_helper(main_array, start_idx, end_idx, steps, aux_array):
    if start_idx == end_idx:
        return
    
    mid_idx = (start_idx + end_idx) // 2
    
    _merge_sort_helper(aux_array, start_idx, mid_idx, steps, main_array)
    _merge_sort_helper(aux_array, mid_idx + 1, end_idx, steps, main_array)
    
    do_merge(main_array, start_idx, mid_idx, end_idx, aux_array, steps)

def do_merge(main_array, start_idx, mid_idx, end_idx, aux_array, steps):
    k = start_idx
    i = start_idx
    j = mid_idx + 1
    
    while i <= mid_idx and j <= end_idx:
        # Comparison
        steps.append({"type": "compare", "i": i, "j": j})
        
        if aux_array[i] <= aux_array[j]:
            steps.append({"type": "overwrite", "index": k, "value": aux_array[i]})
            main_array[k] = aux_array[i]
            i += 1
        else:
            steps.append({"type": "overwrite", "index": k, "value": aux_array[j]})
            main_array[k] = aux_array[j]
            j += 1
        k += 1

    while i <= mid_idx:
        steps.append({"type": "compare", "i": i, "j": i}) # dummy compare for visual
        steps.append({"type": "overwrite", "index": k, "value": aux_array[i]})
        main_array[k] = aux_array[i]
        i += 1
        k += 1

    while j <= end_idx:
        steps.append({"type": "compare", "i": j, "j": j}) # dummy compare for visual
        steps.append({"type": "overwrite", "index": k, "value": aux_array[j]})
        main_array[k] = aux_array[j]
        j += 1
        k += 1

def quick_sort(array):
    steps = []
    _quick_sort_helper(array, 0, len(array) - 1, steps)
    steps.append({"type": "done"})
    return steps

def _quick_sort_helper(array, low, high, steps):
    if low < high:
        pivot_idx = partition(array, low, high, steps)
        _quick_sort_helper(array, low, pivot_idx - 1, steps)
        _quick_sort_helper(array, pivot_idx + 1, high, steps)

def partition(array, low, high, steps):
    pivot = array[high]
    i = low - 1
    
    for j in range(low, high):
        steps.append({"type": "compare", "i": j, "j": high})
        if array[j] < pivot:
            i += 1
            steps.append({"type": "swap", "i": i, "j": j})
            array[i], array[j] = array[j], array[i]
            
    steps.append({"type": "swap", "i": i + 1, "j": high})
    array[i + 1], array[high] = array[high], array[i + 1]
    return i + 1
