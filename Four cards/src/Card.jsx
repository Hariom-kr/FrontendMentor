import './index.css'
import house from "./assets/icon-team-builder.svg"
import Calc from "./assets/icon-calculator.svg"
import scope from "./assets/icon-supervisor.svg"
import bulb from "./assets/icon-karma.svg"


const Card = () => {
  return (
    <>
   <div className="pt-20 text-center">
  <h1 className="font-extralight  text-4xl text-[hsl(234,12%,50%)]">
    Reliable, efficient delivery
  </h1>
  <h1 className="font-semibold text-4xl py-1 text-[hsl(234,12%,34%)]">
    Powered by Technology
  </h1>
  <p className="text-[15px] font-normal text-[hsl(234,12%,34%)] py-4 mx-auto max-w-[540px]">
    Our Artificial Intelligence powered tools use millions of project 
    data points to ensure that your project is successful
  </p>
</div>

<div className="flex justify-center items-center gap-8">

  <div className="flex flex-col items-start border-t-4 border-t-[hsl(180,62%,55%)] max-w-[350px] p-8 rounded-lg shadow-lg bg-white">
    <h2 className="text-xl font-semibold text-gray-500">
      Supervisor
    </h2>
    <p className="text-[13px] font-normal text-gray-400">
      Monitors activity to identify project roadblocks
    </p>
    <img className="self-end" src={scope} alt="" />
  </div>

  <div className=" flex flex-col gap-8">

    <div className="flex flex-col items-start border-t-4 border-t-[hsl(0,78%,62%)] max-w-[350px] p-8 rounded-lg shadow-lg bg-white">
      <h2 className="text-xl font-semibold text-gray-500">
        Team Builder
      </h2>
      <p className="text-[13px] font-normal text-gray-400">
        Scans our talent network to create the optimal team for your projects
      </p>
      <img className="self-end" src={house} alt="" />
    </div>

    <div className="flex flex-col items-start border-t-4 border-t-[hsl(34,97%,64%)] max-w-[350px] p-8 rounded-lg shadow-lg bg-white">
      <h2 className="text-xl font-semibold text-gray-500">
        Karma
      </h2>
      <p className="text-[13px] font-normal text-gray-400">
        Regularly evaluates our talent to ensure quality
      </p>
      <img className="self-end" src={bulb} alt="" />
    </div>

  </div>

  <div className="flex flex-col items-start border-t-4 border-t-[hsl(212,86%,64%)] rounded-lg shadow-lg p-8 max-w-[350px]">
    <h2 className="text-xl font-semibold text-gray-500">
      Calculator
    </h2>
    <p className="text-[13px] font-normal text-gray-400">
      Uses data from past projects to provide better delivery estimates
    </p>
    <img className="self-end" src={Calc} alt=" " />
  </div>

</div>

</>

  )
}

export default Card
