# Python STL Cheat Sheet (C++ → Python)

A comprehensive reference for C++ programmers transitioning to Python, especially for DSA, LeetCode, and competitive programming.

Python doesn't have an STL exactly like C++, but its built-in data structures and standard library provide equivalent functionality.

# 1. Basic data structures

## 1.1 Vector → `list`

A dynamic array that can store multiple elements. Similar to `vector<int>` in C++.

python

```python
arr = [10, 20, 30, 40]

arr.append(50)       # Add at end
arr.pop()            # Remove last element
arr.insert(1, 15)    # Insert at index 1
arr.remove(30)       # Remove first occurrence of value 30
arr[0]               # Access element
arr[1:3]             # Slice: [20, 30]

len(arr)             # Size
arr.clear()          # Remove all elements
```

Important operations:

| Operation | Python | Time complexity |
| --- | --- | --- |
| Access | `arr[i]` | O(1) |
| Append | `arr.append(x)` | O(1) amortized |
| Pop last | `arr.pop()` | O(1) |
| Insert | `arr.insert(i,x)` | O(n) |
| Remove | `arr.remove(x)` | O(n) |
| Search | `x in arr` | O(n) |
| Sort | `arr.sort()` | O(n log n) |

## 1.2 Pair → `tuple`

Used to store two or more related values.

python

```python
p = (10, 20)

print(p[0])  # 10
print(p[1])  # 20

x, y = p     # Unpacking
```

Tuples are immutable, meaning their elements cannot be modified after creation.

For sorting pairs:

python

```python
arr = [(2, 5), (1, 9), (2, 3)]

arr.sort()

# [(1, 9), (2, 3), (2, 5)]
```

Python sorts tuples lexicographically: first element, then second element, and so on.

## 1.3 Stack → `list`

Stack follows LIFO (Last In, First Out).

python

```python
st = []

st.append(10)   # Push
st.append(20)
st.append(30)

print(st[-1])   # Top element: 30

st.pop()        # Pop

print(len(st))  # Size
print(not st)   # Check empty
```

| C++ | Python |
| --- | --- |
| `push(x)` | `append(x)` |
| `pop()` | `pop()` |
| `top()` | `st[-1]` |
| `empty()` | `not st` |
| `size()` | `len(st)` |

## 1.4 Queue → `collections.deque`

Queue follows FIFO (First In, First Out).

python

```python
from collections import deque

q = deque()

q.append(10)       # Push back
q.append(20)
q.append(30)

print(q[0])        # Front

q.popleft()        # Pop front

print(len(q))
print(not q)
```

| C++ | Python |
| --- | --- |
| `push(x)` | `append(x)` |
| `pop()` | `popleft()` |
| `front()` | `q[0]` |
| `back()` | `q[-1]` |
| `empty()` | `not q` |

Why deque instead of list?

Removing the first element of a list takes O(n), while `deque.popleft()` takes O(1).

## 1.5 Deque → `collections.deque`

Supports insertion and deletion from both ends.

python

```python
from collections import deque

dq = deque([10, 20, 30])

dq.append(40)       # Add right
dq.appendleft(5)    # Add left

dq.pop()            # Remove right
dq.popleft()        # Remove left

print(dq)
```

| Operation | Python |
| --- | --- |
| Push front | `appendleft(x)` |
| Push back | `append(x)` |
| Pop front | `popleft()` |
| Pop back | `pop()` |
| Front | `dq[0]` |
| Back | `dq[-1]` |

# 2. Associative containers

## 2.1 Map / Unordered Map → `dict`

A dictionary stores key-value pairs.

Similar to `map` and `unordered_map` in C++.

python

```python
mp = {}

mp[1] = 100
mp[2] = 200
mp[3] = 300

print(mp[1])          # 100

mp[1] = 500            # Update

del mp[2]              # Delete

print(3 in mp)         # Check key existence

print(mp.keys())
print(mp.values())
print(mp.items())
```

| C++ | Python |
| --- | --- |
| `mp[key]` | `mp[key]` |
| `mp[key] = value` | `mp[key] = value` |
| `mp.find(key)` | `key in mp` |
| `mp.erase(key)` | `del mp[key]` |
| `mp.size()` | `len(mp)` |
| `mp.empty()` | `not mp` |

Important: Python dictionaries preserve insertion order, but they are not sorted by key.

Average time complexity:

- Insertion: O(1)
- Search: O(1)
- Deletion: O(1)

## 2.2 Default Map → `collections.defaultdict`

Automatically initializes a default value for missing keys.

Very useful in competitive programming.

python

```python
from collections import defaultdict

mp = defaultdict(int)

mp[1] += 1
mp[1] += 1
mp[2] += 1

print(mp[1])  # 2
print(mp[3])  # 0
```

Other examples:

python

```python
# List as default value
graph = defaultdict(list)

graph[1].append(2)
graph[1].append(3)

# Set as default value
mp = defaultdict(set)

mp[1].add(10)
mp[1].add(20)
```

Common default types:

| Python | Default value |
| --- | --- |
| `defaultdict(int)` | `0` |
| `defaultdict(list)` | `[]` |
| `defaultdict(set)` | `set()` |
| `defaultdict(str)` | `""` |

## 2.3 Set / Unordered Set → `set`

Stores unique elements.

python

```python
s = {10, 20, 30}

s.add(40)          # Insert
s.remove(20)       # Remove (raises error if missing)
s.discard(50)      # Remove safely

print(10 in s)     # Membership check

print(len(s))
```

Set operations:

python

```python
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print(a | b)   # Union
print(a & b)   # Intersection
print(a - b)   # Difference
print(a ^ b)   # Symmetric difference
```

| C++ | Python |
| --- | --- |
| `insert(x)` | `add(x)` |
| `erase(x)` | `discard(x)` |
| `find(x)` | `x in s` |
| `size()` | `len(s)` |
| `empty()` | `not s` |

Average insertion, deletion and lookup complexity: O(1).

Note: Python's built-in set is unordered. It does not maintain sorted order like C++ `set`.

## 2.4 Multiset → `collections.Counter`

A multiset stores duplicate elements and tracks their frequencies.

Python's `Counter` is useful for most frequency-counting problems.

python

```python
from collections import Counter

arr = [1, 2, 2, 3, 3, 3]

freq = Counter(arr)

print(freq[1])  # 1
print(freq[2])  # 2
print(freq[3])  # 3

freq[2] += 1
freq[3] -= 1

print(freq.most_common(2))
```

Useful operations:

python

```python
freq = Counter([1, 1, 2, 3, 3, 3])

print(freq.keys())
print(freq.values())
print(freq.items())

print(sum(freq.values()))
```

Note: `Counter` is not a fully equivalent replacement for an ordered C++ multiset. It stores frequencies rather than maintaining sorted elements.

# 3. Priority Queue / Heap

## 3.1 Priority Queue → `heapq`

Python's `heapq` implements a min-heap.

The smallest element always stays at the top.

python

```python
import heapq

pq = []

heapq.heappush(pq, 30)
heapq.heappush(pq, 10)
heapq.heappush(pq, 20)

print(pq[0])                # Top: 10

print(heapq.heappop(pq))    # Remove smallest: 10
```

| C++ | Python |
| --- | --- |
| `push(x)` | `heapq.heappush(pq, x)` |
| `pop()` | `heapq.heappop(pq)` |
| `top()` | `pq[0]` |
| `empty()` | `not pq` |
| `size()` | `len(pq)` |

### Max heap

C++ `priority_queue` is a max-heap by default.

Python's `heapq` is a min-heap, so negate values to simulate a max-heap.

python

```python
import heapq

pq = []

heapq.heappush(pq, -10)
heapq.heappush(pq, -30)
heapq.heappush(pq, -20)

print(-pq[0])                   # 30

print(-heapq.heappop(pq))       # 30
```

### Heapify

Convert an existing list into a heap.

python

```python
import heapq

arr = [40, 10, 30, 20]

heapq.heapify(arr)

print(arr[0])   # 10
```

Time complexity: O(n).

# 4. STL algorithms → Python equivalents

This is one of the most important sections for DSA.

## 4.1 Sorting → `sort()` and `sorted()`

python

```python
arr = [5, 2, 8, 1, 3]

arr.sort()

print(arr)
# [1, 2, 3, 5, 8]
```

Descending order:

python

```python
arr.sort(reverse=True)
```

Using `sorted()`:

python

```python
arr = [5, 2, 8, 1]

new_arr = sorted(arr)

# Original arr remains unchanged
```

Custom sorting:

python

```python
arr = [(1, 5), (2, 3), (3, 1)]

arr.sort(key=lambda x: x[1])

# [(3, 1), (2, 3), (1, 5)]
```

## 4.2 Lower Bound → `bisect_left()`

Returns the first position where an element can be inserted without disturbing sorted order.

Equivalent to C++ `lower_bound()`.

python

```python
from bisect import bisect_left

arr = [10, 20, 30, 40, 50]

idx = bisect_left(arr, 30)

print(idx)  # 2
```

If the element doesn't exist, it returns the insertion position.

python

```python
idx = bisect_left(arr, 35)

print(idx)  # 3
```

## 4.3 Upper Bound → `bisect_right()`

Returns the position immediately after the last occurrence of the element.

Equivalent to C++ `upper_bound()`.

python

```python
from bisect import bisect_right

arr = [10, 20, 20, 20, 30, 40]

idx = bisect_right(arr, 20)

print(idx)  # 4
```

## 4.4 Binary Search

python

```python
from bisect import bisect_left

arr = [10, 20, 30, 40, 50]

x = 30

idx = bisect_left(arr, x)

if idx < len(arr) and arr[idx] == x:
    print("Found")
else:
    print("Not Found")
```

Binary search takes O(log n) time on a sorted list.

## 4.5 Maximum and Minimum

python

```python
arr = [10, 50, 20, 80, 30]

print(max(arr))  # 80
print(min(arr))  # 10
```

Equivalent to `max_element()` and `min_element()`.

## 4.6 Accumulate → `sum()`

python

```python
arr = [1, 2, 3, 4, 5]

total = sum(arr)

print(total)  # 15
```

For a custom accumulation:

python

```python
from functools import reduce

arr = [1, 2, 3, 4]

product = reduce(lambda x, y: x * y, arr)

print(product)  # 24
```

## 4.7 Count

Equivalent to C++ `count()`.

python

```python
arr = [1, 2, 2, 3, 2, 4]

print(arr.count(2))  # 3
```

For multiple frequency queries, use `Counter` instead.

## 4.8 Reverse

python

```python
arr = [1, 2, 3, 4]

arr.reverse()

print(arr)
```

Or create a reversed copy:

python

```python
rev = arr[::-1]
```

## 4.9 Find

python

```python
arr = [10, 20, 30, 40]

if 30 in arr:
    print("Found")
```

Get index:

python

```python
idx = arr.index(30)
```

Remember: `index()` raises `ValueError` if the element doesn't exist.

# 5. Useful Python STL-like modules

These modules are particularly important for DSA.

| Module | Main purpose |
| --- | --- |
| `collections` | Counter, deque, defaultdict |
| `heapq` | Priority queue |
| `bisect` | Binary search |
| `itertools` | Combinations, permutations |
| `functools` | Reduce, caching |
| `math` | GCD, LCM, factorial |
| `operator` | Arithmetic and comparison operators |
| `queue` | Queue and priority queue |

## 5.1 itertools

### Permutations

python

```python
from itertools import permutations

arr = [1, 2, 3]

for p in permutations(arr):
    print(p)
```

### Combinations

python

```python
from itertools import combinations

arr = [1, 2, 3, 4]

for c in combinations(arr, 2):
    print(c)
```

### Cartesian Product

python

```python
from itertools import product

a = [1, 2]
b = [3, 4]

for p in product(a, b):
    print(p)
```

## 5.2 Math module

Equivalent to many C++ functions in `<cmath>` and `<numeric>`.

python

```python
import math

print(math.gcd(12, 18))       # 6
print(math.lcm(12, 18))       # 36
print(math.factorial(5))     # 120
print(math.sqrt(25))         # 5.0
print(math.ceil(4.2))        # 5
print(math.floor(4.8))       # 4
```

## 5.3 Functools – Memoization

Useful for dynamic programming.

python

```python
from functools import lru_cache

@lru_cache(None)
def fib(n):
    if n <= 1:
        return n

    return fib(n - 1) + fib(n - 2)

print(fib(10))  # 55
```

This is similar to memoization using a map in C++.

# 6. C++ STL vs Python quick reference

| C++ STL | Python equivalent |
| --- | --- |
| `vector` | `list` |
| `pair` | `tuple` |
| `stack` | `list` |
| `queue` | `deque` |
| `deque` | `deque` |
| `priority_queue` | `heapq` |
| `map` | `dict` |
| `unordered_map` | `dict` |
| `set` | `set` |
| `unordered_set` | `set` |
| `multiset` | `Counter` (partial equivalent) |
| `multimap` | `defaultdict(list)` (partial equivalent) |
| `sort()` | `list.sort()` |
| `reverse()` | `list.reverse()` |
| `lower_bound()` | `bisect_left()` |
| `upper_bound()` | `bisect_right()` |
| `binary_search()` | `bisect` + equality check |
| `max_element()` | `max()` |
| `min_element()` | `min()` |
| `accumulate()` | `sum()` |
| `count()` | `list.count()` |
| `next_permutation()` | `itertools.permutations()` (generates all permutations) |
| `gcd()` | `math.gcd()` |

# 7. Competitive programming: Python imports to remember

You can keep this as a template for LeetCode and competitive programming.

python

```python
import math
import heapq
import bisect

from collections import (
    Counter,
    defaultdict,
    deque
)

from itertools import (
    permutations,
    combinations,
    product
)

from functools import (
    reduce,
    lru_cache
)
```

## 8. My recommended learning priority

If you already know C++ STL, learn Python in this order:

| Priority | Concept | Importance |
| --- | --- | --- |
| 1 | `list` | Essential |
| 2 | `dict` | Essential |
| 3 | `set` | Essential |
| 4 | `deque` | Essential |
| 5 | `heapq` | Essential |
| 6 | `Counter` | Very high |
| 7 | `defaultdict` | Very high |
| 8 | `bisect` | Very high |
| 9 | `itertools` | High |
| 10 | `functools` | High |

Three important things to remember:

1. Python `list` is a dynamic array, not a linked list.
2. Python `dict` and `set` are hash-based, not sorted containers.
3. Python `heapq` is a min-heap by default, unlike C++ `priority_queue`, which is a max-heap by default.

Recommendation: Save this as your Python DSA reference. If you master the first eight concepts, you'll have most of the Python STL functionality needed for LeetCode and competitive programming.