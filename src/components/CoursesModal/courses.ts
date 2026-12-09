export const areas = [
    "Backend", "Frontend", "Arquitetura", "DevOps e redes", "Dados", "Qualidade", "Design", "Ferramentas", "Marketing",
] as const;

export const institutions = ["Alura", "FiberSchool", "Descomplica"] as const;
type Area = typeof areas[number];
type Institution = typeof institutions[number];

interface Course {
    name: string;
    institution: Institution;
    area: Area;
}

const catalogs: Record<Institution, [name: string, area: Area][]> = {
    Alura: [
        ["Arquitetura .NET: da codificação ao deploy na nuvem", "Arquitetura"],
        ["Tópicos avançados em .NET", "Backend"],
        ["Microsserviços e RabbitMQ com .NET", "Arquitetura"],
        ["ASP.NET Core: aplicações com C#, .NET, Entity Framework e LINQ", "Backend"],
        ["Boas práticas em C#", "Backend"],
        ["C# com Orientação a Objetos", "Backend"],
        ["C# Coleções, Arquivos e Bibliotecas", "Backend"],
        ["React com JavaScript + TypeScript", "Frontend"],
        ["Começando em DevOps", "DevOps e redes"],
        ["Consultas com MySQL", "Dados"],
        ["Git e GitHub: compartilhando e colaborando em projetos", "Ferramentas"],
        ["APIs com Node.js e Express", "Backend"],
        ["Autenticação, testes e segurança em Node.js", "Qualidade"],
        ["JavaScript com foco no back-end", "Backend"],
        ["Redes de computadores", "DevOps e redes"],
        ["Linux", "DevOps e redes"],
        ["Ferramentas essenciais para Devs", "Ferramentas"],
        ["Aplicações web com HTML, CSS e JavaScript", "Frontend"],
        ["CSS: aprofunde estilos", "Frontend"],
        ["HTML e CSS para projetos web 2", "Frontend"],
        ["HTML e CSS para projetos web 1", "Frontend"],
        ["Figma", "Design"],
        ["Meta ADS", "Marketing"],
        ["Testes em .NET", "Qualidade"],
    ],
    FiberSchool: [
        ["TCP/IP: Intermediário", "DevOps e redes"],
        ["TCP/IP: Básico", "DevOps e redes"],
    ],
    Descomplica: [
        ["User Experience", "Design"],
        ["Programming Basics", "Backend"],
        ["Object-Oriented Developer", "Backend"],
    ],
};

export const courses: Course[] = institutions.flatMap(institution =>
    catalogs[institution].map(([name, area]) => ({ name, institution, area })),
);
