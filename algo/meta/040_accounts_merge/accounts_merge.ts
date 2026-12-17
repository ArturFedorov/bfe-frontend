/** Merge accounts that share any email; each result is [name, ...sortedUniqueEmails]. */
export function accountsMerge(accounts: string[][]): string[][] {
  const emailsToAccounts = new Map<string, number[]>();

  for (let i = 0; i < accounts.length; i++) {
    for (let j = 1; j < accounts[i].length; j++) {
      const email = accounts[i][j];
      if (!emailsToAccounts.has(email)) emailsToAccounts.set(email, []);
      emailsToAccounts.get(email)!.push(i);
    }
  }

  const visited = new Set<string>();
  const result: string[][] = [];

  for (let i = 0; i < accounts.length; i++) {
    const startEmail = accounts[i][1];

    if (visited.has(startEmail)) continue;

    const stack: string[] = [startEmail];
    const walkEmails: string[] = [];

    visited.add(startEmail);

    while (stack.length > 0) {
      const email = stack.pop()!;
      walkEmails.push(email);

      for (const accountIndex of emailsToAccounts.get(email)!) {
        const account = accounts[accountIndex];

        for (let j = 1; j < account.length; j++) {
          const next = account[j];

          if (!visited.has(next)) {
            visited.add(next);
            stack.push(next);
          }
        }
      }
    }

    walkEmails.sort();
    result.push([accounts[i][0], ...walkEmails]);
  }

  return result;
}
