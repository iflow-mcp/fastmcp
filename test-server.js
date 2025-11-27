#!/usr/bin/env node

import { FastMCP } from "./dist/FastMCP.js";
import { z } from "zod";

const server = new FastMCP({
  name: "Test Server",
  version: "1.0.0",
});

// 添加一个简单的工具
server.addTool({
  name: "add",
  description: "Add two numbers",
  parameters: z.object({
    a: z.number().describe("First number"),
    b: z.number().describe("Second number"),
  }),
  execute: async (args) => {
    return String(args.a + args.b);
  },
});

// 启动stdio服务器
server.start({
  transportType: "stdio",
});

console.error("FastMCP test server started with stdio transport");