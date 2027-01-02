import React from "react";
import daniel from "./assets/image-daniel.jpg";
import jean from "./assets/image-jeanette.jpg";
import john from "./assets/image-jonathan.jpg";
import kira from "./assets/image-kira.jpg";
import pat from "./assets/image-patrick.jpg";
import quote from "./assets/bg-pattern-quotation.svg";

const Grid = () => {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12">
    <div className="grid grid-cols-4 gap-6 w-full max-w-[1200px]">
      {/* Daniel Clifford */}
      <div className="bg-[hsl(263,55%,52%)] rounded-lg p-7 text-white space-y-4 shadow-xl relative
        col-span-2 col-start-1">
        <div className="flex items-center gap-3">
          <img
            className="rounded-full ring-2 ring-[hsl(264,82%,80%)] size-7"
            src={daniel}
            alt="Daniel Clifford"
          />

          <div>
            <h2 className="text-[13px] font-medium">
              Daniel Clifford
            </h2>

            <p className="text-[11px] font-medium">
              Verified Graduate
            </p>
          </div>
        </div>

        <div>
          <img
            className="absolute top-0 right-10"
            src={quote}
            alt=""
          />
        </div>

        <p className="text-xl font-semibold relative z-10">
          I received a job offer mid-course, and the subjects I
          learned were current, if not more so, in the company I
          joined. I honestly feel I got every penny’s worth.
        </p>

        <p className="text-[13px] text-[hsl(260,100%,95%)] font-medium">
          “I was an EMT for many years before I joined the bootcamp.
          I’ve been looking to make a transition and have heard some
          people who had an amazing experience here. I signed up for
          the free intro course and found it incredibly fun! I enrolled
          shortly thereafter. The next 12 weeks was the best - and most
          grueling - time of my life. Since completing the course,
          I’ve successfully switched careers, working as a Software
          Engineer at a VR startup.”
        </p>
      </div>

      {/* Jonathan Walters */}
      <div className="bg-[hsl(217,19%,35%)] rounded-lg shadow-2xl p-7 space-y-4
         col-span-1 col-start-3">
        <div className="flex items-center gap-3">
          <img
            className="rounded-full size-7"
            src={john}
            alt="Jonathan Walters"
          />

          <div>
            <h2 className="text-[13px] font-medium text-white">
              Jonathan Walters
            </h2>

            <p className="text-[11px] font-medium text-[hsl(0,0%,81%)]">
              Verified Graduate
            </p>
          </div>
        </div>

        <p className="text-xl font-semibold text-white">
          The team was very supportive and kept me motivated
        </p>

        <p className="text-[13px] font-medium text-[hsl(214,17%,92%)]">
          “I started as a total newbie with virtually no coding
          skills. I now work as a mobile engineer for a big
          company. This was one of the best investments I’ve
          made in myself.”
        </p>
      </div>

      {/* Jeanette Harmon */}
      <div className="bg-white rounded-lg shadow-xl p-7 space-y-4">
        <div className="flex items-center gap-3">
          <img
            className="rounded-full size-7"
            src={jean}
            alt="Jeanette Harmon"
          />

          <div>
            <h2 className="text-[13px] font-medium text-[hsl(217,19%,35%)]">
              Jeanette Harmon
            </h2>

            <p className="text-[11px] font-medium text-[hsl(224,10%,45%)]">
              Verified Graduate
            </p>
          </div>
        </div>

        <p className="text-xl font-semibold text-[hsl(217,19%,35%)]">
          An overall wonderful and rewarding experience
        </p>

        <p className="text-[13px] font-medium text-[hsl(224,10%,45%)]">
          “Thank you for the wonderful experience! I now have a job
          I really enjoy, and make a good living while doing
          something I love.”
        </p>
      </div>

      {/* Patrick Abrams */}
      <div className="bg-[hsl(219,29%,14%)] rounded-lg shadow-xl p-7 space-y-4 col-span-2">
        <div className="flex items-center gap-3">
          <img
            className="rounded-full size-7 ring-2 ring-[hsl(263,55%,52%)]"
            src={pat}
            alt="Patrick Abrams"
          />

          <div>
            <h2 className="text-[13px] font-medium text-white">
              Patrick Abrams
            </h2>

            <p className="text-[11px] font-medium text-[hsl(0,0%,81%)]">
              Verified Graduate
            </p>
          </div>
        </div>

        <p className="text-xl font-semibold text-white">
          Awesome teaching support from TAs who did the bootcamp
          themselves. Getting guidance from them and learning from
          their experiences was easy.
        </p>

        <p className="text-[13px] font-medium text-[hsl(0,0%,81%)]">
          “The staff seem genuinely concerned about my progress which
          I find really refreshing. The program gave me the confidence
          necessary to be able to go out in the world and present myself
          as a capable junior developer. The standard is above the rest.
          You will get the personal attention you need from an incredible
          community of smart and amazing people.”
        </p>
      </div>

      {/* Kira Whittle */}
      <div className="bg-white rounded-lg shadow-xl p-7 space-y-4
              row-span-2 col-start-4 row-start-1">
        <div className="flex items-center gap-3">
          <img
            className="rounded-full size-7"
            src={kira}
            alt="Kira Whittle"
          />

          <div>
            <h2 className="text-[13px] font-medium text-[hsl(217,19%,35%)]">
              Kira Whittle
            </h2>

            <p className="text-[11px] font-medium text-[hsl(224,10%,45%)]">
              Verified Graduate
            </p>
          </div>
        </div>

        <p className="text-xl font-semibold text-[hsl(217,19%,35%)]">
          Such a life-changing experience. Highly recommended!
        </p>

        <p className="text-[13px] font-medium text-[hsl(224,10%,45%)]">
          “Before joining the bootcamp, I’ve never written a line of
          code. I needed some structure from professionals who can help
          me learn programming step by step. I was encouraged to enroll
          by a former student of theirs who can only say wonderful
          things about the program. The entire curriculum and staff
          did not disappoint. They were very hands-on and I never had
          to wait long for assistance. The agile team project, in
          particular, was outstanding. It took my learning to the next
          level in a way that no tutorial could ever have. In fact,
          I’ve often referred to it during interviews as an example
          of my development experience. It certainly helped me land
          a job as a full-stack developer after receiving multiple
          offers. 100% recommend!”
        </p>
      </div>
    </div>

    </main>
  );
};

export default Grid;