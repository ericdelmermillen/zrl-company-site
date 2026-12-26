"use client";

import { useState, useEffect } from "react";
import { HERO_SOLUTION_INTERVAL } from "@/constants/settings";
import "./HeroSolution.scss";

const solutions: string[] = ["Automate", "Scale", "Simplify"];

const HeroSolution = () => {
  const [ solutionIdx, setSolutionIdx ] = useState<number>(0);

  // useEffect to setInterval for rotating solutionIdx
  useEffect(() => {
    const interval = setInterval(() => {
      setSolutionIdx(prev => prev === solutions.length - 1 
          ? 0 
          : prev + 1
      );
    }, HERO_SOLUTION_INTERVAL);

    return () => clearInterval(interval);
  }, []);
  
  return (
    <span className="heroSolution">
      {solutions[solutionIdx]}
    </span>
  );
};

export default HeroSolution;