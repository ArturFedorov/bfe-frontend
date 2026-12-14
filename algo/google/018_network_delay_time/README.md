# 018. Network Delay Time (LeetCode 743)

**Difficulty:** Medium
**Topics:** Graph, Shortest Path, Heap (Priority Queue)

---

## Description

A network has `n` nodes labelled `1..n`. You are given directed, weighted
edges `times[i] = [u, v, w]`: a signal sent from `u` reaches `v` after `w`
time units. Weights are non-negative.

A signal is sent from node `k` at time `0` and spreads along every edge.
Return the time at which **every** node has received it — that is, the largest
shortest-path distance from `k` — or `-1` if some node can never receive it.

## Examples

```ts
networkDelayTime([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2); // 2
networkDelayTime([[1, 2, 1]], 2, 1);                       // 1
networkDelayTime([[1, 2, 1]], 2, 2);                       // -1 (1 is unreachable from 2)
```

## Constraints

- `1 <= k <= n <= 100` per LeetCode (tests go up to `2 · 10^4` nodes)
- `1 <= times.length <= 6000` per LeetCode (tests go up to `10^5` edges)
- `times[i].length === 3`, `1 <= u, v <= n`, `u !== v`
- `0 <= w <= 100` per LeetCode (the large test uses larger weights on long edges)
- No repeated `(u, v)` pairs.

## Target

Dijkstra with a binary min-heap: O((V + E) log V) time, O(V + E) space. Push
`(dist, node)` pairs and skip stale entries when popped. The large test is a
`2 · 10^4`-node weighted chain plus `8 · 10^4` non-shortcut edges, listed so
that Bellman-Ford needs ~V passes over all E edges (O(V · E) ≈ 2 · 10^9) and
times out; a heap-based Dijkstra finishes well under a second.

## Interviewer follow-up

- Return the time each node receives the signal, or the path to the slowest node.
- At most `K` hops are allowed (LC 787 Cheapest Flights Within K Stops) — why does plain Dijkstra break?
- All weights are equal / are 0 or 1 (plain BFS / 0-1 BFS with a deque).
