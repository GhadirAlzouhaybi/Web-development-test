module.exports = {
   apps: [
      {
         name: "productApi",

         script: "./src/server.js",

         env: {
            NODE_ENV: "development",
         },

         error_file: "./logs/error.log",

         out_file: "./logs/out.log",
      },
   ],
};