import type { IconType } from "react-icons";
import { LuCable, LuNetwork, LuScanSearch } from "react-icons/lu";
import csharp from "@/assets/technologies/csharp.svg";
import dotnet from "@/assets/technologies/dotnetcore.svg";
import react from "@/assets/technologies/react.svg";
import azure from "@/assets/technologies/azure.svg";
import python from "@/assets/technologies/python.svg";
import mysql from "@/assets/technologies/mysql.svg";
import docker from "@/assets/technologies/docker.svg";
import git from "@/assets/technologies/git.svg";
import typescript from "@/assets/technologies/typescript.svg";
import javascript from "@/assets/technologies/javascript.svg";
import figma from "@/assets/technologies/figma.svg";
import nginx from "@/assets/technologies/nginx.svg";
import linux from "@/assets/technologies/linux.svg";
import nodejs from "@/assets/technologies/nodejs.svg";
import sequelize from "@/assets/technologies/sequelize.svg";
import jest from "@/assets/technologies/jest.svg";
import html from "@/assets/technologies/html5.svg";
import css from "@/assets/technologies/css3.svg";
import mongodb from "@/assets/technologies/mongodb.svg";
import express from "@/assets/technologies/express.svg";
import selenium from "@/assets/technologies/selenium.svg";
import tailwind from "@/assets/technologies/tailwindcss.svg";
import postman from "@/assets/technologies/postman.svg";
import redis from "@/assets/technologies/redis.svg";

import foundryLogo from "@/assets/technologies/ai-foundry.svg";
import oauth from "@/assets/technologies/oauth.png";
import huawei from "@/assets/technologies/huawei.png";
import xunit from "@/assets/technologies/xunit.png";
import jwt from "@/assets/technologies/jwt.png";
import autoMapper from "@/assets/technologies/automapper.png";
import agentFramework from "@/assets/technologies/microsoft-agent-framework.png";

export interface Technology {
    name: string;
    logo?: string;
    Icon?: IconType;
    area?: string;
}

export const coreStack: Technology[] = [
    { name: "C#", logo: csharp, area: "Backend" },
    { name: ".NET", logo: dotnet, area: "Backend" },
    { name: "React", logo: react, area: "Frontend" },
    { name: "Azure", logo: azure, area: "Cloud" },
    { name: "Microsoft Foundry", logo: foundryLogo, area: "AI Engineering" },
    { name: "Python", logo: python, area: "IA & automação" },
];

export const technologies: Technology[] = [
    { name: "ASP.NET Core" },
    { name: "Entity Framework Core" },
    { name: "MySQL", logo: mysql },
    { name: "Docker", logo: docker },
    { name: "Git", logo: git },
    { name: "TypeScript", logo: typescript },
    { name: "JavaScript", logo: javascript },
    { name: "Figma", logo: figma },
    { name: "Nginx", logo: nginx },
    { name: "Linux", logo: linux },
    { name: "Node.js", logo: nodejs },
    { name: "Sequelize", logo: sequelize },
    { name: "Jest", logo: jest },
    { name: "HTML", logo: html },
    { name: "CSS", logo: css },
    { name: "xUnit", logo: xunit },
    { name: "MongoDB", logo: mongodb },
    { name: "FTTH", Icon: LuCable },
    { name: "OAuth", logo: oauth },
    { name: "JWT", logo: jwt },
    { name: "TCP/IP", Icon: LuNetwork },
    { name: "AutoMapper", logo: autoMapper },
    { name: "OLT Huawei", logo: huawei },
    { name: "Express", logo: express },
    { name: "Selenium", logo: selenium },
    { name: "Tailwind CSS", logo: tailwind },
    { name: "Postman", logo: postman },
    { name: "Redis", logo: redis },
    { name: "Microsoft Agent Framework (MAF)", logo: agentFramework },
    { name: "Reflection", Icon: LuScanSearch },
    ...coreStack,
];
