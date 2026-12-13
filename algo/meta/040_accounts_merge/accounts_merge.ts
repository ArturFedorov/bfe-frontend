/** Merge accounts that share any email; each result is [name, ...sortedUniqueEmails]. */
export function accountsMerge(accounts: string[][]): string[][] {
  const emailsToAccount = new Map<string, string[][]>();

  for (const account of accounts) {
    for (let i = 1; i < account.length; i++) {
      const email = account[i];
      if (!emailsToAccount.has(email)) emailsToAccount.set(email, []);
      emailsToAccount.get(email)!.push(account);
    }
  }

  const visited = new Set<string>();
  const result: string[][] = [];

  for (const startEmail of emailsToAccount.keys()) {
    if (visited.has(startEmail)) continue;

    visited.add(startEmail);
    const queue: string[] = [startEmail];
    const group: string[] = [];

    for (let head = 0; head < queue.length; head++) {
      const email = queue[head];
      group.push(email);

      for (const account of emailsToAccount.get(email)!) {
        for (let i = 1; i < account.length; i++) {
          const next = account[i];
          if (!visited.has(next)) {
            visited.add(next);
            queue.push(next);
          }
        }
      }
    }

    const name = emailsToAccount.get(startEmail)![0][0];
    result.push([name, ...group.sort()]);
  }

  return result;
}
