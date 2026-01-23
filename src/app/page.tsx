import { PageH2, PageSection, PageTitle, PageWrapper } from "@/app/components";
import Link from "next/link";
import { Decisions } from "./Decisions";
import { Assumptions } from "./Assumptions";
import { Enhancements } from "./Enhancements";

const Home = () => {
  return (
    <PageWrapper>
      <main className="w-full">
        <PageTitle>Currency Converter</PageTitle>
        <PageSection>
          <PageH2 className="mb-4">Overview</PageH2>
          <p className="mb-4">
            Solution developed by Neil Tomlin to demonstrate
            familiarity with React, Typescript and NextJS.
          </p>
          <Decisions />
          <Link
            href="/converter"
            className="mt-6 font-bold inline-block bg-orange-600 text-white py-2 px-4 rounded hover:bg-orange-700 focus:bg-orange-700 transition-colors"
          >
            View currency converter
          </Link>
        </PageSection>
        <PageSection>
          <PageH2 className="mb-4">More Details</PageH2>
          <Assumptions />
          <Enhancements />
        </PageSection>
      </main>
    </PageWrapper>
  );
};

export default Home;
