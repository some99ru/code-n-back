export const problems = [
  // empty: 空のリストか確認する
  { id: "empty-01", code: "len(items) == 0", group: "empty" },
  { id: "empty-02", code: "not items", group: "empty" },
  { id: "empty-03", code: "if len(items) == 0:", group: "empty" },
  { id: "empty-04", code: "if not items:", group: "empty" },
  { id: "empty-05", code: "items == []", group: "empty" },

  // increment: 値を1増やす
  { id: "increment-01", code: "count += 1", group: "increment" },
  { id: "increment-02", code: "count = count + 1", group: "increment" },
  { id: "increment-03", code: "index += 1", group: "increment" },
  { id: "increment-04", code: "index = index + 1", group: "increment" },
  { id: "increment-05", code: "number += 1", group: "increment" },

  // append: リストへ要素を追加する
  { id: "append-01", code: "items.append(x)", group: "append" },
  { id: "append-02", code: "items.append(10)", group: "append" },
  { id: "append-03", code: "names.append(name)", group: "append" },
  { id: "append-04", code: "numbers.append(number)", group: "append" },
  { id: "append-05", code: "results.append(result)", group: "append" },

  // print: 値を画面に表示する
  { id: "print-01", code: "print(name)", group: "print" },
  { id: "print-02", code: 'print("Hello")', group: "print" },
  { id: "print-03", code: "print(count)", group: "print" },
  { id: "print-04", code: "for item in items:\n  print(item)", group: "print" },
  { id: "print-05", code: "print(result)", group: "print" },

  // sum: 合計を計算・加算する
  { id: "sum-01", code: "sum(numbers)", group: "sum" },
  { id: "sum-02", code: "total = sum(items)", group: "sum" },
  { id: "sum-03", code: "sum(scores)", group: "sum" },
  { id: "sum-04", code: "total += number", group: "sum" },
  { id: "sum-05", code: "total = total + value", group: "sum" },
];
