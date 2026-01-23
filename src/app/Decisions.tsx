export const Decisions = () => {
  return (
    <table className="border border-foreground border-rounded-md">
      <thead className="border border-foreground">
        <tr>
          <th scope="col">Decision</th>
          <th scope="col">Reasoning</th>
        </tr>
      </thead>
      <tbody>
        <tr className="dark:odd:bg-gray-900 dark:even:bg-gray-800 odd:bg-gray-100">
          <td className="p-1">Use App Router</td>
          <td className="p-1">
            <ul className="list-disc pl-4">
              <li>
                Global currency list is likely fairly static so this suits the
                server side fetching to increase efficiency
              </li>
              <li>Encouraged by Vercel; more modern</li>
              <li>
                Use <span className="font-mono">&quot;use client&quot;</span>{" "}
                for the interactable converter component
              </li>
            </ul>
          </td>
        </tr>
        <tr className="dark:odd:bg-gray-900 dark:even:bg-gray-800 odd:bg-gray-100">
          <td className="p-1">Use Tailwind CSS</td>
          <td className="p-1">
            <ul className="list-disc pl-4">
              <li>
                Utility-first approach promotes consistency and reduces context
                switching.
              </li>
              <li>
                Popular approach following Styled Components entering
                maintenance mode.
              </li>
            </ul>
          </td>
        </tr>
        <tr className="dark:odd:bg-gray-900 dark:even:bg-gray-800 odd:bg-gray-100">
          <td className="p-1">Skip data safety checks</td>
          <td className="p-1">
            <ul className="list-disc pl-4">
              <li>
                Time constraints; I felt it better to focus on core
                functionality.
              </li>
            </ul>
          </td>
        </tr>
        <tr className="dark:odd:bg-gray-900 dark:even:bg-gray-800 odd:bg-gray-100">
          <td className="p-1">Add tests</td>
          <td className="p-1">
            <ul className="list-disc pl-4">
              <li>
                Jest and React Testing Library is fast and well known and widely
                used
              </li>
              <li>Playwright</li>
              <li>
                I consider testing part of implementation of core functionality
              </li>
            </ul>
          </td>
        </tr>
        <tr className="dark:odd:bg-gray-900 dark:even:bg-gray-800 odd:bg-gray-100">
          <td className="p-1">Skipped fetch library</td>
          <td className="p-1">
            <ul className="list-disc pl-4">
              <li>
                Avoided libraries like axios which would be useful at scale but
                I wanted to keep this light and use built-in NextJs
                functionality
              </li>
            </ul>
          </td>
        </tr>
        <tr className="dark:odd:bg-gray-900 dark:even:bg-gray-800 odd:bg-gray-100">
          <td className="p-1">Ignored all currency edge cases</td>
          <td className="p-1">
            <ul className="list-disc pl-4">
              <li>
                Time constraints - the thousand separators, decimal marks and
                sub units etc. can be used to ensure all currencies can be
                converted but kept it simple and assumed base 100 currency like
                sterling
              </li>
            </ul>
          </td>
        </tr>
        <tr className="dark:odd:bg-gray-900 dark:even:bg-gray-800 odd:bg-gray-100">
          <td className="p-1">Ignored cryptos</td>
          <td className="p-1">
            <ul className="list-disc pl-4">
              <li>
                Time constraints - I expect that implementing this wouldn&apos;t
                demonsrate anything additional to fiat currency conversion
              </li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
  );
};
