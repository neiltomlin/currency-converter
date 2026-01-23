export const Assumptions = () => {
  return (
    <>
      <h3 className="text-lg font-semibold mt-4">Assumptions</h3>
      <ul className="list-disc mt-2 pl-4 max-w-xl">
        <li className="mt-2">
          The response from currency endpoint won&apos;t change that often -
          NextJS App Router will cache the response and I set a revalidation
          time of 1hr but this could probably be higher
        </li>
      </ul>
    </>
  );
};
