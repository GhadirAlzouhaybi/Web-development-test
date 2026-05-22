const z = require("zod")

const createSchemaP=z.object({
 name:z.string().min(1,"name is required"),
 status:z.enum(["draft","published","archived"]),
 price:z.number().positive("price must be positive")
});

const updateSchema=z.object({
   status:z.enum(["draft","published","archived"]),
});

module.exports={createSchemaP,updateSchema};