export const Enhancements = () => {
  return (
    <>
      <h3 className="text-lg font-semibold mt-4">Enhancements</h3>
      <ul className="list-disc mt-2 pl-4 max-w-xl">
        <li className="mt-2">
          Update alternate from/to selections based on user input - e.g. if user
          has USD selected as the target currency and then selects USD as the
          from currency, we should swap the selections so that a user cannot
          trigger an invalid request
        </li>
        <li className="mt-2">
          Cover currency edge cases; thousands separator, subunits etc
        </li>
        <li className="mt-2">Handle long numbers in conversions</li>
        <li className="mt-2">
          Use the historical api to build a chart tracking the historical
          comparison
        </li>
        <li className="mt-2">
          Use mocks for testing playwright - currencies are dynamic
        </li>
        <li className="mt-2">
          bugfix - When the value is rounded to 0 the converted value is hidden
          e.g. COP to USD
        </li>
        <li className="mt-2">
          bugfix - Ensure the correct number of decimal places are shown e.g
          <span className="font-mono">10.90</span> not{" "}
          <span className="font-mono">10.9</span>
        </li>
        <li className="mt-2">
          Add missing unit tests for context, requests and utilities
        </li>
        <li className="mt-2">
          Improve accessibility on results - aria-live region
        </li>
      </ul>
    </>
  );
};
