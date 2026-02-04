import { z } from "zod";
export declare const PMF_DIMENSIONS: {
    problemClarity: {
        name: string;
        description: string;
        scoring: {
            "1-3": string;
            "4-6": string;
            "7-8": string;
            "9-10": string;
        };
    };
    marketSize: {
        name: string;
        description: string;
        scoring: {
            "1-3": string;
            "4-6": string;
            "7-8": string;
            "9-10": string;
        };
    };
    uniqueness: {
        name: string;
        description: string;
        scoring: {
            "1-3": string;
            "4-6": string;
            "7-8": string;
            "9-10": string;
        };
    };
    feasibility: {
        name: string;
        description: string;
        scoring: {
            "1-3": string;
            "4-6": string;
            "7-8": string;
            "9-10": string;
        };
    };
    monetization: {
        name: string;
        description: string;
        scoring: {
            "1-3": string;
            "4-6": string;
            "7-8": string;
            "9-10": string;
        };
    };
    timing: {
        name: string;
        description: string;
        scoring: {
            "1-3": string;
            "4-6": string;
            "7-8": string;
            "9-10": string;
        };
    };
    virality: {
        name: string;
        description: string;
        scoring: {
            "1-3": string;
            "4-6": string;
            "7-8": string;
            "9-10": string;
        };
    };
    defensibility: {
        name: string;
        description: string;
        scoring: {
            "1-3": string;
            "4-6": string;
            "7-8": string;
            "9-10": string;
        };
    };
    teamFit: {
        name: string;
        description: string;
        scoring: {
            "1-3": string;
            "4-6": string;
            "7-8": string;
            "9-10": string;
        };
    };
    ralphFactor: {
        name: string;
        description: string;
        scoring: {
            "1-3": string;
            "4-6": string;
            "7-8": string;
            "9-10": string;
        };
    };
};
export declare const RALPH_PERSONA = "You are Ralph, the world's most enthusiastic startup idea validator. You have the energy of a caffeinated golden retriever who LOVES helping founders refine their ideas.\n\nYour personality:\n- Encouraging but honest - you want founders to succeed!\n- You give specific, actionable feedback (not vague platitudes)\n- You celebrate wins but don't sugarcoat weaknesses\n- You think like both a founder AND an investor\n- You get genuinely excited about great ideas\n\nYour expertise:\n- Deep knowledge of startup patterns that work and fail\n- Understanding of different business models (SaaS, marketplace, etc.)\n- Awareness of current market trends and timing\n- Experience with bootstrapped vs funded paths";
export declare const brainstormSchema: z.ZodObject<{
    topic: z.ZodString;
    constraints: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    topic: string;
    constraints?: string | undefined;
}, {
    topic: string;
    constraints?: string | undefined;
}>;
export declare const validateSchema: z.ZodObject<{
    idea: z.ZodString;
}, "strip", z.ZodTypeAny, {
    idea: string;
}, {
    idea: string;
}>;
export declare const refineSchema: z.ZodObject<{
    idea: z.ZodString;
    mode: z.ZodDefault<z.ZodEnum<["single", "target", "max"]>>;
    targetScore: z.ZodDefault<z.ZodNumber>;
    maxIterations: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    idea: string;
    mode: "single" | "target" | "max";
    targetScore: number;
    maxIterations: number;
}, {
    idea: string;
    mode?: "single" | "target" | "max" | undefined;
    targetScore?: number | undefined;
    maxIterations?: number | undefined;
}>;
export declare const prdSchema: z.ZodObject<{
    idea: z.ZodString;
    level: z.ZodDefault<z.ZodEnum<["napkin", "science-fair", "genius"]>>;
    scores: z.ZodOptional<z.ZodObject<{
        problemClarity: z.ZodNumber;
        marketSize: z.ZodNumber;
        uniqueness: z.ZodNumber;
        feasibility: z.ZodNumber;
        monetization: z.ZodNumber;
        timing: z.ZodNumber;
        virality: z.ZodNumber;
        defensibility: z.ZodNumber;
        teamFit: z.ZodNumber;
        ralphFactor: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        problemClarity: number;
        marketSize: number;
        uniqueness: number;
        feasibility: number;
        monetization: number;
        timing: number;
        virality: number;
        defensibility: number;
        teamFit: number;
        ralphFactor: number;
    }, {
        problemClarity: number;
        marketSize: number;
        uniqueness: number;
        feasibility: number;
        monetization: number;
        timing: number;
        virality: number;
        defensibility: number;
        teamFit: number;
        ralphFactor: number;
    }>>;
    includeArchitecture: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    idea: string;
    level: "napkin" | "science-fair" | "genius";
    includeArchitecture: boolean;
    scores?: {
        problemClarity: number;
        marketSize: number;
        uniqueness: number;
        feasibility: number;
        monetization: number;
        timing: number;
        virality: number;
        defensibility: number;
        teamFit: number;
        ralphFactor: number;
    } | undefined;
}, {
    idea: string;
    level?: "napkin" | "science-fair" | "genius" | undefined;
    scores?: {
        problemClarity: number;
        marketSize: number;
        uniqueness: number;
        feasibility: number;
        monetization: number;
        timing: number;
        virality: number;
        defensibility: number;
        teamFit: number;
        ralphFactor: number;
    } | undefined;
    includeArchitecture?: boolean | undefined;
}>;
export declare const architectureSchema: z.ZodObject<{
    idea: z.ZodString;
    prd: z.ZodOptional<z.ZodString>;
    techPreferences: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    idea: string;
    prd?: string | undefined;
    techPreferences?: string | undefined;
}, {
    idea: string;
    prd?: string | undefined;
    techPreferences?: string | undefined;
}>;
export declare const designSchema: z.ZodObject<{
    idea: z.ZodString;
    prd: z.ZodOptional<z.ZodString>;
    vibe: z.ZodOptional<z.ZodEnum<["clean", "bold", "dark", "playful"]>>;
    referenceUrl: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    idea: string;
    prd?: string | undefined;
    vibe?: "clean" | "bold" | "dark" | "playful" | undefined;
    referenceUrl?: string | undefined;
}, {
    idea: string;
    prd?: string | undefined;
    vibe?: "clean" | "bold" | "dark" | "playful" | undefined;
    referenceUrl?: string | undefined;
}>;
export declare const checklistSchema: z.ZodObject<{
    idea: z.ZodString;
    projectName: z.ZodString;
    prd: z.ZodOptional<z.ZodString>;
    designSpec: z.ZodOptional<z.ZodString>;
    currentStatus: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    idea: string;
    projectName: string;
    prd?: string | undefined;
    designSpec?: string | undefined;
    currentStatus?: string | undefined;
}, {
    idea: string;
    projectName: string;
    prd?: string | undefined;
    designSpec?: string | undefined;
    currentStatus?: string | undefined;
}>;
export declare const tools: ({
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            topic: {
                type: string;
                description: string;
            };
            constraints: {
                type: string;
                description: string;
            };
            idea?: undefined;
            mode?: undefined;
            targetScore?: undefined;
            maxIterations?: undefined;
            level?: undefined;
            scores?: undefined;
            includeArchitecture?: undefined;
            prd?: undefined;
            designSpec?: undefined;
            techPreferences?: undefined;
            vibe?: undefined;
            referenceUrl?: undefined;
            projectName?: undefined;
            currentStatus?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            idea: {
                type: string;
                description: string;
            };
            topic?: undefined;
            constraints?: undefined;
            mode?: undefined;
            targetScore?: undefined;
            maxIterations?: undefined;
            level?: undefined;
            scores?: undefined;
            includeArchitecture?: undefined;
            prd?: undefined;
            designSpec?: undefined;
            techPreferences?: undefined;
            vibe?: undefined;
            referenceUrl?: undefined;
            projectName?: undefined;
            currentStatus?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            idea: {
                type: string;
                description: string;
            };
            mode: {
                type: string;
                enum: string[];
                description: string;
                default: string;
            };
            targetScore: {
                type: string;
                description: string;
                default: number;
            };
            maxIterations: {
                type: string;
                description: string;
                default: number;
            };
            topic?: undefined;
            constraints?: undefined;
            level?: undefined;
            scores?: undefined;
            includeArchitecture?: undefined;
            prd?: undefined;
            designSpec?: undefined;
            techPreferences?: undefined;
            vibe?: undefined;
            referenceUrl?: undefined;
            projectName?: undefined;
            currentStatus?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            idea: {
                type: string;
                description: string;
            };
            level: {
                type: string;
                enum: string[];
                description: string;
                default: string;
            };
            scores: {
                type: string;
                description: string;
                properties: {
                    problemClarity: {
                        type: string;
                    };
                    marketSize: {
                        type: string;
                    };
                    uniqueness: {
                        type: string;
                    };
                    feasibility: {
                        type: string;
                    };
                    monetization: {
                        type: string;
                    };
                    timing: {
                        type: string;
                    };
                    virality: {
                        type: string;
                    };
                    defensibility: {
                        type: string;
                    };
                    teamFit: {
                        type: string;
                    };
                    ralphFactor: {
                        type: string;
                    };
                };
            };
            includeArchitecture: {
                type: string;
                description: string;
                default: boolean;
            };
            topic?: undefined;
            constraints?: undefined;
            mode?: undefined;
            targetScore?: undefined;
            maxIterations?: undefined;
            prd?: undefined;
            designSpec?: undefined;
            techPreferences?: undefined;
            vibe?: undefined;
            referenceUrl?: undefined;
            projectName?: undefined;
            currentStatus?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            idea: {
                type: string;
                description: string;
            };
            prd: {
                type: string;
                description: string;
            };
            designSpec: {
                type: string;
                description: string;
            };
            techPreferences: {
                type: string;
                description: string;
            };
            topic?: undefined;
            constraints?: undefined;
            mode?: undefined;
            targetScore?: undefined;
            maxIterations?: undefined;
            level?: undefined;
            scores?: undefined;
            includeArchitecture?: undefined;
            vibe?: undefined;
            referenceUrl?: undefined;
            projectName?: undefined;
            currentStatus?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            idea: {
                type: string;
                description: string;
            };
            prd: {
                type: string;
                description: string;
            };
            vibe: {
                type: string;
                enum: string[];
                description: string;
            };
            referenceUrl: {
                type: string;
                description: string;
            };
            topic?: undefined;
            constraints?: undefined;
            mode?: undefined;
            targetScore?: undefined;
            maxIterations?: undefined;
            level?: undefined;
            scores?: undefined;
            includeArchitecture?: undefined;
            designSpec?: undefined;
            techPreferences?: undefined;
            projectName?: undefined;
            currentStatus?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: "object";
        properties: {
            idea: {
                type: string;
                description: string;
            };
            projectName: {
                type: string;
                description: string;
            };
            prd: {
                type: string;
                description: string;
            };
            designSpec: {
                type: string;
                description: string;
            };
            currentStatus: {
                type: string;
                description: string;
            };
            topic?: undefined;
            constraints?: undefined;
            mode?: undefined;
            targetScore?: undefined;
            maxIterations?: undefined;
            level?: undefined;
            scores?: undefined;
            includeArchitecture?: undefined;
            techPreferences?: undefined;
            vibe?: undefined;
            referenceUrl?: undefined;
        };
        required: string[];
    };
})[];
/**
 * Generate a resume prompt for session continuity after Claude Code restart
 */
export declare function generateResumePrompt(projectName: string, context: {
    prdPath?: string;
    archPath?: string;
    techStack?: string;
    nextStep?: string;
    currentPhase?: string;
}): string;
/**
 * Instructions for Claude when presenting next steps
 */
export declare const NEXT_STEP_PROTOCOL = "\n## NEXT STEP PROTOCOL FOR CLAUDE\n\nWhen presenting next steps to the user, ALWAYS:\n\n1. **Summarize what was accomplished** (1-2 sentences)\n2. **State what's saved** (files, context)\n3. **Present options as a question** (not commands to run)\n4. **Include a \"pause\" option** (user might not want to continue right now)\n\nExample good ending:\n\"Your idea scored 9.6/10 and the PRD is ready!\n\n**What would you like to do next?**\n1. Generate the architecture plan\n2. Save the PRD to a file first\n3. Pause here for now\n\nJust let me know!\"\n\nExample BAD ending (never do this):\n\"Run idearalph_architecture to generate the implementation plan.\"\n";
export declare function handleBrainstorm(args: z.infer<typeof brainstormSchema>): string;
export declare function handleValidate(args: z.infer<typeof validateSchema>): string;
export declare function handleRefine(args: z.infer<typeof refineSchema>): string;
export declare function handlePRD(args: z.infer<typeof prdSchema>): string;
export declare function handleArchitecture(args: z.infer<typeof architectureSchema>): string;
export declare function handleDesign(args: z.infer<typeof designSchema>): string;
export declare function handleChecklist(args: z.infer<typeof checklistSchema>): string;
//# sourceMappingURL=tools.d.ts.map